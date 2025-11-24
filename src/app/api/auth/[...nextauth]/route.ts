import NextAuth from "next-auth";
import { getAuthOptions } from "@/lib/auth";

export const dynamic = "force-dynamic";

let handler: ReturnType<typeof NextAuth>;

async function initHandler() {
  if (!handler) {
    const authOptions = await getAuthOptions();
    handler = NextAuth(authOptions);
  }
  return handler;
}

export async function GET(req: Request, context: unknown) {
  const h = await initHandler();
  return h(req, context);
}

export async function POST(req: Request, context: unknown) {
  const h = await initHandler();
  return h(req, context);
}
