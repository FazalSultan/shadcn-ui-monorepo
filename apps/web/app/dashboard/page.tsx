import { requireUser } from "@workspace/auth";

export default async function DashboardPage() {
  const user = await requireUser();

  return (
    <div className="container mx-auto p-8">
      <h1 className="text-3xl font-bold mb-6">Dashboard</h1>
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-xl font-semibold mb-4">Welcome, {user.firstName}!</h2>
        <p className="text-gray-600 mb-4">
          This is a protected page. You can only see this if you're authenticated.
        </p>
        <div className="space-y-2">
          <p><strong>Email:</strong> {user.emailAddresses[0]?.emailAddress}</p>
          <p><strong>User ID:</strong> {user.id}</p>
          <p><strong>Created:</strong> {new Date(user.createdAt).toLocaleDateString()}</p>
        </div>
      </div>
    </div>
  );
}
