"use client";
import React from "react";
import {
  SignInButton,
  SignUpButton,
  SignedIn,
  SignedOut,
  UserButton,
} from "@clerk/nextjs";

const SignOut = () => {
  return (
    <div>
        <SignedIn>
          <UserButton />
        </SignedIn>
      
    </div>
  );
};

export default SignOut;
