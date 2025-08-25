"use client";

import {
  ClerkProvider

} from "@clerk/nextjs";
import { ReactNode } from "react";

export function AuthProvider({ children }: { children: ReactNode }) {
  const publishableKey = process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY;
  if (!publishableKey) {
    return (
      <>
        {process.env.NODE_ENV !== "production" && (
          <div className="bg-yellow-100 border border-yellow-400 text-yellow-800 px-4 py-2 text-sm">
            Missing NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY. Auth UI will be disabled.
          </div>
        )}
        {children}
      </>
    );
  }

  return <ClerkProvider>{children}</ClerkProvider>;
}
