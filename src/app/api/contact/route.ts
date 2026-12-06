import emailjs from "@emailjs/nodejs";
import { z } from "zod";

/** EmailJS SDK uses `node:https`; keep this route on Node (not Edge). */
export const runtime = "nodejs";

const schema = z.object({
  name: z.string().trim().min(2).max(80),
  email: z.string().trim().email(),
  subject: z.string().trim().min(1).max(120),
  message: z.string().trim().min(10).max(500),
  website: z.string().optional(), // honeypot
});

// Best-effort per-instance abuse protection; a distributed limiter is needed
// for strict enforcement across multiple serverless instances.
const attempts = new Map<string,{count:number;reset:number}>();
function rateLimited(req:Request){
  const now=Date.now();
  for(const [k,v] of attempts) if(v.reset<=now) attempts.delete(k);
  const ip=req.headers.get("x-real-ip") || req.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  const previous=attempts.get(ip);
  if(previous && previous.count>=5) return true;
  if(attempts.size>=10000&&!previous) return true;
  attempts.set(ip,{count:(previous?.count??0)+1,reset:previous?.reset??now+60000});
  return false;
}

function trimEnv(v: string | undefined): string | undefined {
  return v?.trim().replace(/^['"]|['"]$/g, "") || undefined;
}

/** EmailJS rejects with EmailJSResponseStatus { status, text }, not Error. */
function errorMessageFromUnknown(e: unknown): string {
  if (e instanceof Error) return e.message;
  if (typeof e === "object" && e !== null && "text" in e) {
    const raw = String((e as { text: string }).text);
    try {
      const parsed = JSON.parse(raw) as { message?: string };
      if (parsed?.message) return String(parsed.message);
    } catch {
      /* plain text body */
    }
    if (raw) return raw.length > 200 ? `${raw.slice(0, 200)}…` : raw;
  }
  return "Failed to send message. Please try again.";
}

export async function POST(req: Request) {
  try {
    if(rateLimited(req)) return Response.json({success:false,error:"Too many attempts. Please try again in a minute."},{status:429});
    if(Number(req.headers.get("content-length")||0)>8192) return Response.json({success:false,error:"Request too large"},{status:413});
    const body = await req.json().catch(()=>null);
    const parsed = schema.safeParse(body);
    if (!parsed.success) {
      return Response.json(
        { success: false, error: "Invalid form data" },
        { status: 400 }
      );
    }

    // honeypot trip: silently succeed (bot)
    if (parsed.data.website && parsed.data.website.trim().length > 0) {
      return Response.json({ success: true });
    }

    const serviceId = trimEnv(process.env.EMAILJS_SERVICE_ID || process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID);
    const templateId = trimEnv(process.env.EMAILJS_TEMPLATE_ID || process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID);
    const publicKey = trimEnv(process.env.EMAILJS_PUBLIC_KEY || process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || process.env.EMAILJS_USER_ID);
    const privateKey = trimEnv(process.env.EMAILJS_PRIVATE_KEY || process.env.EMAILJS_ACCESS_TOKEN);

    if (!serviceId || !templateId || !publicKey) {
      return Response.json(
        { success: false, error: "Server email is not configured" },
        { status: 500 }
      );
    }

    const { name, email, subject, message } = parsed.data;

    // Aliases so common EmailJS template variable names all resolve.
    const templateParams: Record<string, string> = {
      name,
      email,
      subject,
      message,
      from_name: name,
      from_email: email,
      user_name: name,
      user_email: email,
      reply_to: email,
    };

    await emailjs.send(serviceId, templateId, templateParams, {
      publicKey,
      ...(privateKey ? { privateKey } : {}),
    });

    return Response.json({ success: true });
  } catch (e: unknown) {
    const status =
      typeof e === "object" &&
      e !== null &&
      "status" in e &&
      typeof (e as { status: unknown }).status === "number"
        ? (e as { status: number }).status
        : 500;
    console.error("EmailJS delivery failed:", status, errorMessageFromUnknown(e));
    const msg = "Email delivery failed. Please retry or email Rafay directly.";
    return Response.json({ success: false, error: msg }, { status: status >= 400 && status < 600 ? status : 500 });
  }
}
