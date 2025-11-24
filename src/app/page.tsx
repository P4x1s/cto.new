import Link from "next/link";
import { Button } from "@/components/ui";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-white dark:bg-mac-black px-4">
      <div className="max-w-2xl w-full text-center space-y-8">
        <div className="space-y-3">
          <h1 className="text-4xl md:text-5xl font-bold text-mac-black dark:text-mac-light">
            Welcome to cto.new
          </h1>
          <p className="text-lg text-mac-gray-dark dark:text-mac-gray">
            A secure authentication platform built with Next.js, TypeScript, and
            modern auth patterns.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
          <Link href="/auth/login">
            <Button variant="primary" size="lg">
              Login
            </Button>
          </Link>
          <Link href="/auth/register">
            <Button variant="secondary" size="lg">
              Sign Up
            </Button>
          </Link>
        </div>

        <div className="pt-8 border-t border-mac-gray-light dark:border-mac-gray-dark">
          <p className="text-sm text-mac-gray-dark dark:text-mac-gray mb-4">
            Stack includes:
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm text-mac-black dark:text-mac-light">
            <div>Next.js 14</div>
            <div>TypeScript</div>
            <div>TailwindCSS</div>
            <div>NextAuth</div>
            <div>Prisma ORM</div>
            <div>bcrypt</div>
            <div>ESLint</div>
            <div>Prettier</div>
          </div>
        </div>
      </div>
    </div>
  );
}
