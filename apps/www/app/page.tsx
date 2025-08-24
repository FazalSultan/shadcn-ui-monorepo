import { getAuth} from "@workspace/auth";
import LoginUser from "./components/LoginUser";
import { redirect } from "next/navigation";

export default async function HomePage() {
  let userId: string | null = null;

  try {
    const auth = await getAuth(); 
    userId = auth.userId;
  } catch (error) {
    console.log("Auth error (likely missing environment variables):", error);
  }

 
  return (
    <div >
      {!process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY && (
        <div className="bg-yellow-100 border border-yellow-400 text-yellow-700 px-4 py-3 rounded mb-8">
          <strong>Setup Required:</strong> Please add your Clerk environment
          variables to <code>.env.local</code>
        </div>
      )}
      {/* SignIn Form */}
      <LoginUser />
      {userId && redirect('/maindashboard')}
    </div>
  );
}
