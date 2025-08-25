// import Link from "next/link";

// export default function Home() {
//   return (
//     <div className="min-h-screen grid place-items-center">
//       <div className="space-y-4 text-center">
//         <h1 className="text-2xl font-semibold">Auth</h1>
//         <div className="flex gap-4 justify-center">
//           <Link className="underline" href="/sign-in">Sign In</Link>
//           <Link className="underline" href="/sign-up">Sign Up</Link>
//         </div>
//       </div>
//     </div>
//   );
// }



"use client";
import React, { useState } from "react";
import Image from "next/image";
import { Input } from "@workspace/ui/components/input";
import { Label } from "@workspace/ui/components/label";
import { Checkbox } from "@workspace/ui/components/checkbox";
import { Button } from "@workspace/ui/components/button";
import { useSignIn } from "@clerk/nextjs";
import { useRouter } from "next/navigation";
import { SignUpButton } from "@clerk/nextjs"; 

const LoginUser = () => {
  const { isLoaded, signIn, setActive } = useSignIn();
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!isLoaded) return;

    try {
      const result = await signIn.create({
        identifier: email,
        password,
      });

      if (result.status === "complete") {
        await setActive({ session: result.createdSessionId });
        router.push("/"); 
      } else {
        console.log("Additional steps required:", result);
      }
    } catch (err: any) {
      console.error("Sign in error:", err);
      setError(err.errors ? err.errors[0].message : "Failed to sign in");
    }
  };

  return (
    <div className="py-15 flex items-center justify-center bg-gradient-to-br from-purple-100 via-gray-100 to-blue-100 p-4 h-screen">
      <div className="w-full max-w-5xl bg-white shadow-2xl rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-2">
        {/* Left Form Section */}
        <div className="px-6 sm:px-10 py-12 flex flex-col justify-center">
          <p className="text-purple-600 font-extrabold text-lg mb-2">Tripper</p>
          <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4 leading-snug">
            Hello,
            <br />
            Welcome Back 👋
          </h3>
          <p className="text-gray-500 mb-8 text-sm sm:text-base font-medium">
            Hey, Please log in to continue. 😊
          </p>

          <form className="flex flex-col" onSubmit={handleSubmit}>
            <Input
              type="email"
              placeholder="john@gmail.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mb-4"
              required
            />
            <Input
              type="password"
              placeholder="Type Password..."
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mb-4"
              required
            />

            {/* Remember Me + Forgot Password */}
            <div className="flex justify-between items-center mb-6 text-sm sm:text-base">
              <div className="flex items-center gap-2">
                <Checkbox
                  id="rememberme"
                  className="data-[state=checked]:bg-purple-600 data-[state=checked]:text-white data-[state=checked]:border-none"
                />
                <Label
                  htmlFor="rememberme"
                  className="text-gray-500 cursor-pointer"
                >
                  Remember Me
                </Label>
              </div>
              <button
                type="button"
                className="text-purple-600 hover:no-underline font-medium cursor-pointer"
              >
                Forgot Password?
              </button>
            </div>

            {/* Error message */}
            {error && (
              <p className="text-red-500 text-sm mb-4">{error}</p>
            )}

            <Button
              type="submit"
              variant="purple"
              className="cursor-pointer w-full py-3 text-base font-semibold mb-8"
            >
              Sign In
            </Button>
          </form>

          {/* Sign Up Trigger */}
          <div className="flex items-center justify-center text-sm sm:text-base font-medium text-gray-600">
            Don&apos;t have an account?
            <SignUpButton mode="modal"> 
              <Button
                className="text-purple-600 px-2 hover:no-underline cursor-pointer"
                variant="link"
              >
                Sign Up
              </Button>
            </SignUpButton>
          </div>
        </div>

        {/* Right Image Section */}
        <div className="hidden lg:block relative">
          <Image
            src="/consdeenergylogin.webp"
            alt="Login illustration"
            fill
            className="object-cover h-full w-full"
            priority
          />
        </div>
      </div>
    </div>
  );
};

export default LoginUser;


