# @workspace/auth

A Clerk authentication package for the monorepo.

## Installation

This package is automatically available in the monorepo. To use it in your app:

```bash
# The package is already added to your app's package.json
pnpm install
```

## Setup

### 1. Environment Variables

Add the following environment variables to your app's `.env.local`:

```env
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=your_publishable_key
CLERK_SECRET_KEY=your_secret_key
NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up
NEXT_PUBLIC_CLERK_AFTER_SIGN_IN_URL=/
NEXT_PUBLIC_CLERK_AFTER_SIGN_UP_URL=/
```

### 2. Add AuthProvider to your layout

```tsx
import { AuthProvider } from "@workspace/auth";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <AuthProvider>
          {children}
        </AuthProvider>
      </body>
    </html>
  );
}
```

### 3. Add middleware

Create a `middleware.ts` file in your app root:

```tsx
import { authMiddleware } from "@workspace/auth";

export default authMiddleware;

export const config = {
  matcher: [
    '/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)',
    '/(api|trpc)(.*)',
  ],
};
```

## Usage

### Server Components

```tsx
import { getAuth, getCurrentUser, requireAuth, requireUser } from "@workspace/auth";

// Get user ID
const { userId } = await getAuth();

// Get current user
const user = await getCurrentUser();

// Require authentication (redirects to sign-in if not authenticated)
const { userId } = await requireAuth();

// Require user (redirects to sign-in if not authenticated)
const user = await requireUser();
```

### Client Components

```tsx
"use client";

import { useAuth, useUser } from "@clerk/nextjs";

export function MyComponent() {
  const { isSignedIn, userId } = useAuth();
  const { user } = useUser();

  if (!isSignedIn) {
    return <div>Please sign in</div>;
  }

  return <div>Welcome, {user?.firstName}!</div>;
}
```

## Components

- `AuthProvider`: Wraps your app with Clerk authentication
- `authMiddleware`: Middleware for protecting routes

## Utilities

- `getAuth()`: Get user ID from server component
- `getCurrentUser()`: Get current user from server component
- `requireAuth()`: Require authentication, redirects to sign-in if not authenticated
- `requireUser()`: Require user, redirects to sign-in if not authenticated
