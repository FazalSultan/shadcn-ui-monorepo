# Monorepo with Clerk Authentication

This is a monorepo setup with Next.js apps and shared packages, including a Clerk authentication package.

## Project Structure

```
my-app/
├── apps/
│   ├── web/          # Main web application
│   └── www/          # Secondary web application
├── packages/
│   ├── auth/         # Clerk authentication package
│   ├── ui/           # Shared UI components (shadcn/ui)
│   ├── eslint-config/    # Shared ESLint configuration
│   └── typescript-config/ # Shared TypeScript configuration
```

## Features

- ✅ Monorepo with pnpm workspaces
- ✅ Shared Clerk authentication package
- ✅ Shared UI components (shadcn/ui)
- ✅ TypeScript configuration
- ✅ ESLint configuration
- ✅ Protected routes with middleware
- ✅ Server and client-side authentication utilities

## Quick Start

### 1. Install Dependencies

```bash
pnpm install
```

### 2. Set up Clerk Authentication

1. Create a Clerk account at [clerk.com](https://clerk.com)
2. Create a new application
3. Get your API keys from the Clerk dashboard

### 3. Environment Variables

Create `.env.local` files in both apps:

**For `apps/web/.env.local`:**
```env
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_your_publishable_key_here
CLERK_SECRET_KEY=sk_test_your_secret_key_here
NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up
NEXT_PUBLIC_CLERK_AFTER_SIGN_IN_URL=/
NEXT_PUBLIC_CLERK_AFTER_SIGN_UP_URL=/
```

**For `apps/www/.env.local`:**
```env
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_your_publishable_key_here
CLERK_SECRET_KEY=sk_test_your_secret_key_here
NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up
NEXT_PUBLIC_CLERK_AFTER_SIGN_IN_URL=/
NEXT_PUBLIC_CLERK_AFTER_SIGN_UP_URL=/
```

### 4. Run Development Servers

```bash
# Run both apps
pnpm dev

# Or run individual apps
pnpm --filter web dev
pnpm --filter www dev
```

## Testing the Authentication

### 1. Visit the Apps

- **Web App**: http://localhost:3000
- **WWW App**: http://localhost:3001

### 2. Test Authentication Flow

1. **Home Page**: Both apps show authentication status
2. **Sign Up**: Click "Sign Up" to create a new account
3. **Sign In**: Click "Sign In" to authenticate
4. **Dashboard**: After authentication, visit `/dashboard` to see protected content
5. **Middleware**: Try accessing `/dashboard` without authentication - you'll be redirected to sign-in

### 3. Test Protected Routes

- `/dashboard` - Requires authentication
- `/sign-in` - Clerk sign-in page
- `/sign-up` - Clerk sign-up page

## Package Usage

### Auth Package (`@workspace/auth`)

```tsx
// Server Components
import { getAuth, getCurrentUser, requireAuth, requireUser } from "@workspace/auth";

// Get user ID
const { userId } = await getAuth();

// Get current user
const user = await getCurrentUser();

// Require authentication (redirects if not authenticated)
const { userId } = await requireAuth();

// Require user (redirects if not authenticated)
const user = await requireUser();
```

```tsx
// Client Components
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

### UI Package (`@workspace/ui`)

```tsx
import { Button } from "@workspace/ui/components/button";

export function MyComponent() {
  return <Button>Click me</Button>;
}
```

## Available Scripts

```bash
# Development
pnpm dev              # Run all apps in development
pnpm --filter web dev # Run only web app
pnpm --filter www dev # Run only www app

# Build
pnpm build            # Build all apps
pnpm --filter web build # Build only web app
pnpm --filter www build # Build only www app

# Linting
pnpm lint             # Lint all apps
pnpm lint:fix         # Fix linting issues

# Type checking
pnpm typecheck        # Type check all apps
```

## Troubleshooting

### TypeScript Errors

If you encounter TypeScript errors:

1. Make sure all dependencies are installed: `pnpm install`
2. Check that environment variables are set correctly
3. Restart your development server

### Authentication Issues

1. Verify your Clerk API keys are correct
2. Check that the environment variables are properly set
3. Ensure the Clerk application is configured for your domain (localhost for development)

### Package Import Issues

1. Make sure the package is listed in your app's `package.json`
2. Check that the package exports are correct
3. Verify the TypeScript path mappings in `tsconfig.json`

## Contributing

1. Make changes to the shared packages in `packages/`
2. Update the consuming apps to use the new functionality
3. Test both apps to ensure everything works correctly
4. Run `pnpm lint` and `pnpm typecheck` before committing

## License

This project is private and proprietary.
