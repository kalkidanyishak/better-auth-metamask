"use client";

import { createSiweMessage } from "viem/siwe";
import { authClient } from "../auth-client";
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";

export default function SignInPage() {
  const [error, setError] = useState<string | null>(null);

  // ✅ Properly unwrap session data
  const { data: session, isLoading } = useQuery({
    queryKey: ["session"],
    queryFn: async () => {
      const result = await authClient.getSession();
      if (result.error) throw result.error;
      return result.data; // ✅ return only data
    },
  });

  // ✅ Logout function
  async function handleLogout() {
    try {
      await authClient.signOut();
      window.location.reload();
    } catch (err: any) {
      setError("Logout failed: " + err.message);
    }
  }

  // ✅ Sign-in function
  async function handleSignIn() {
    try {
      if (!window.ethereum) {
        setError("MetaMask not detected. Please install it.");
        return;
      }

      const [address] = await window.ethereum.request({ method: "eth_requestAccounts" });

      const { data: nonceData, error: nonceError } = await authClient.siwe.nonce({
        walletAddress: address,
        chainId: 1,
      });

      if (nonceError || !nonceData) {
        setError("Failed to fetch nonce: " + nonceError);
        return;
      }

      const message = createSiweMessage({
        address,
        chainId: 1,
        nonce: nonceData.nonce,
        domain: "myapp.com",
        uri: "https://myapp.com/signin",
        version: "1",
      });

      const signature = await window.ethereum.request({
        method: "personal_sign",
        params: [message, address],
      });

      const { data, error: verifyError } = await authClient.siwe.verify({
        message,
        signature: signature as `0x${string}`,
        walletAddress: address,
        chainId: 1,
      });

      if (data) {
        console.log("Signed in:", data.user);
        window.location.reload();
      } else {
        setError("Verification failed: " + verifyError);
      }
    } catch (err: any) {
      setError("Error: " + err.message);
    }
  }

  if (isLoading) return <div>Loading...</div>;

  return (
    <div>
      {session?.user ? (
        <div>
          <p>Signed in with Wallet: {session.user.name}</p>
          <button onClick={handleLogout}>Logout</button>
        </div>
      ) : (
        <button onClick={handleSignIn}>Sign In with Ethereum</button>
      )}

      {error && <p style={{ color: "red" }}>{error}</p>}
    </div>
  );
}
