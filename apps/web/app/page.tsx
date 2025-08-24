import Link from "next/link";
import { getAuth } from "@workspace/auth";

export default async function HomePage() {
  let userId: string | null = null;
  
  try {
    const auth = await getAuth();
    userId = auth.userId;
  } catch (error) {
    console.log("Auth error (likely missing environment variables):", error);
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-8">
            Welcome to Your App
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            This is a monorepo with Clerk authentication set up as a package.
          </p>
          
          {!process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY && (
            <div className="bg-yellow-100 border border-yellow-400 text-yellow-700 px-4 py-3 rounded mb-8">
              <strong>Setup Required:</strong> Please add your Clerk environment variables to <code>.env.local</code>
            </div>
          )}
          
          <div className="space-x-4">
            {userId ? (
              <>
                <Link
                  href="/dashboard"
                  className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Go to Dashboard
                </Link>
                <p className="mt-4 text-sm text-gray-500">
                  You are signed in! (User ID: {userId})
                </p>
              </>
            ) : (
              <>
                <Link
                  href="/sign-in"
                  className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Sign In
                </Link>
                <Link
                  href="/sign-up"
                  className="inline-block bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition-colors"
                >
                  Sign Up
                </Link>
                <p className="mt-4 text-sm text-gray-500">
                  Please sign in to access the dashboard
                </p>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
