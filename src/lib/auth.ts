import { type NextAuthOptions, type Session } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import GoogleProvider from "next-auth/providers/google";
import EmailProvider from "next-auth/providers/email";
import bcrypt from "bcrypt";

declare module "next-auth" {
  interface Session {
    user: {
      id?: string;
      name?: string | null;
      email?: string | null;
      image?: string | null;
    };
  }
}

export async function getAuthOptions(): Promise<NextAuthOptions> {
  const { PrismaAdapter } = await import("@next-auth/prisma-adapter");
  const { prisma } = await import("@/lib/prisma");

  return {
    adapter: PrismaAdapter(prisma),
    providers: [
      CredentialsProvider({
        name: "Credentials",
        credentials: {
          email: { label: "Email", type: "email" },
          password: { label: "Password", type: "password" },
        },
        async authorize(credentials) {
          if (!credentials?.email || !credentials?.password) {
            return null;
          }

          try {
            const user = await prisma.user.findUnique({
              where: { email: credentials.email },
            });

            if (!user || !user.password) {
              return null;
            }

            const passwordMatch = await bcrypt.compare(
              credentials.password,
              user.password
            );

            if (!passwordMatch) {
              return null;
            }

            return {
              id: user.id,
              email: user.email,
              name: user.name,
              image: user.image,
            };
          } catch (error) {
            console.error("Auth error:", error);
            return null;
          }
        },
      }),
      GoogleProvider({
        clientId: process.env.GOOGLE_CLIENT_ID || "",
        clientSecret: process.env.GOOGLE_CLIENT_SECRET || "",
      }),
      EmailProvider({
        server: {
          host: process.env.EMAIL_SERVER_HOST,
          port: parseInt(process.env.EMAIL_SERVER_PORT || "587"),
          auth: {
            user: process.env.EMAIL_SERVER_USER,
            pass: process.env.EMAIL_SERVER_PASSWORD,
          },
        },
        from: process.env.EMAIL_FROM,
      }),
    ],
    pages: {
      signIn: "/auth/login",
      newUser: "/auth/register",
    },
    callbacks: {
      async session({
        session,
        user,
      }: {
        session: Session;
        user: { id?: string; name?: string | null; email?: string | null; image?: string | null };
      }) {
        if (session.user) {
          session.user.id = user.id;
        }
        return session;
      },
    },
    session: {
      strategy: "database",
    },
    secret: process.env.NEXTAUTH_SECRET,
  };
}
