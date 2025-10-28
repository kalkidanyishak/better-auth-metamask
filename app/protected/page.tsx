import { auth } from "@/auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

export default async function ProtectedPage() {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) {
    redirect("/signin"); // Redirect to sign-in if no session
  }
  
  console.log("Protected page session:", session);

  return (
    <div>
      <h1>Protected Page</h1>
      <p>Welcome, {session.user.email}!</p>
      <p>Wallet: {JSON.stringify(session)}</p>
    </div>
  );
}