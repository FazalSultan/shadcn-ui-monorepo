"use client";
import React from "react";
import {
  SignedIn,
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
