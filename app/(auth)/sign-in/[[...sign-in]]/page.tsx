import { SignIn, ClerkLoading, ClerkLoaded } from "@clerk/nextjs";
import Link from "next/link";

export default function Page() {
  return (
    <div className="w-full max-w-md space-y-8">
      <div className="text-center">
        <h2 className="text-3xl font-bold tracking-tight text-neutral-900 dark:text-white lg:text-4xl">
          Sign in with Listo
        </h2>
        <p className="mt-2 text-base text-neutral-600 dark:text-neutral-400">
          Welcome back to your financial dashboard
        </p>
      </div>

      <ClerkLoading>
        <div className="flex justify-center items-center py-12">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-neutral-200 border-t-neutral-900 dark:border-neutral-700 dark:border-t-white"></div>
        </div>
      </ClerkLoading>

      <ClerkLoaded>
        <div className="flex justify-center">
          <SignIn
            appearance={{
              variables: {
                colorPrimary: "#79c58d",
                colorText: "#171717",
                colorBackground: "#ffffff",
              },
              elements: {
                formButtonPrimary:
                  "bg-[#79c58d] hover:bg-[#6ab47d] text-white text-base py-3 normal-case font-semibold",
                card: "shadow-none bg-white dark:bg-neutral-950",
              },
            }}
            {...({
              localization: {
                signIn: {
                  start: {
                    title: "Sign in with Listo",
                    subtitle: "Welcome back to your financial dashboard",
                  },
                },
              },
            } as any)}
          />
        </div>

        <div className="text-center mt-4">
          <p className="text-sm text-neutral-600 dark:text-neutral-400">
            Don't have an account?{" "}
            <Link
              href="/sign-up"
              className="font-semibold text-neutral-900 hover:text-neutral-700 dark:text-white dark:hover:text-neutral-300 transition-colors"
            >
              Sign up
            </Link>
          </p>
        </div>
      </ClerkLoaded>
    </div>
  );
}
