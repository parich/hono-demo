"use client";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React from "react";

interface Props {
  children: React.ReactNode;
}

function AuthLayout({ children }: Props) {
  const pathname = usePathname();
  const isSignIn = pathname === "/sign-in";
  return (
    <div className="bg-neutral-100 min-h-screen">
      <div className="mx-auto max-w-screen p-4">
        {/* ส่วนหัวของหน้า semantic HTML */}
        <header>
          <nav
            className="flex justify-between items-center"
            aria-label="Main navigation"
          >
            <Link href="/" className="flex items-center gap-2">
              <Image
                src="/logo.svg"
                height={50}
                width={50}
                alt="Logo"
                className="w-10"
              />
              <span className="sr-only">Homepage</span>
            </Link>
            <div className="flex items-center gap-2">
              <Button variant="secondary">
                <Link href={isSignIn ? "/sign-up" : "/sign-in"}>
                  {isSignIn ? "Sign Up" : "Login"}
                </Link>
              </Button>
            </div>
          </nav>
        </header>

        {/* เนื้อหาหลักของหน้า */}
        <main className="flex flex-col items-center justify-center pt-4 md:pt-14">
          {children}
        </main>
      </div>
    </div>
  );
}

export default AuthLayout;
