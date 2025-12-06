import React from "react";
import Image from "next/image";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen w-full bg-white dark:bg-neutral-950">
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 bg-white dark:bg-neutral-950 relative z-10">
        <div className="w-full max-w-[480px] flex flex-col items-center justify-center">
          {children}
        </div>
      </div>

      <div className="hidden lg:flex w-1/2 relative bg-gradient-to-br from-[#004342] via-[#349e9b] via-[#79c58d] to-[#a9e7bc] overflow-hidden items-center justify-center">
        <div className="relative z-10 flex flex-col items-center justify-center text-center p-12">
          <div className="relative w-72 h-72 mb-8 animate-float">
            <Image
              src="/auth_assets/listologo.png"
              alt="Listo App"
              fill
              className="object-contain drop-shadow-2xl"
              priority
            />
          </div>

          <h2 className="text-3xl font-bold text-white mb-4 tracking-tight drop-shadow-md">
            Master Your Finances
          </h2>
          <p className="text-white/90 text-lg max-w-md mx-auto leading-relaxed">
            Track expenses, manage budgets, and achieve financial freedom with
            Listo's intelligent insights.
          </p>
        </div>
      </div>
    </div>
  );
}
