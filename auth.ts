import { betterAuth } from "better-auth";
import { siwe } from "better-auth/plugins";
import { verifyMessage } from "viem";
import { Pool } from "pg";

function generateAlphanumericNonce(length: number = 32): string {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
  let result = "";
  for (let i = 0; i < length; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}

const domain = process.env.NODE_ENV === "development" ? "localhost" : "myapp.com";

export const auth = betterAuth({
  database: new Pool({
    connectionString: process.env.DATABASE_URL,
  }),
  plugins: [
    siwe({
      domain,
      emailDomainName: "myapp.com",  // Optional; only used if anonymous: false
      anonymous: true,  // Enables no-email logins; user tied to walletAddress only
      getNonce: async () => {
        return generateAlphanumericNonce(32);
      },
      verifyMessage: async ({ message, signature, address }) => {
        try {
          return await verifyMessage({
            address: address as `0x${string}`,
            message,
            signature: signature as `0x${string}`,
          });
        } catch (error) {
          console.error("SIWE verification failed:", error);
          return false;
        }
      },
    }),
  ],
});