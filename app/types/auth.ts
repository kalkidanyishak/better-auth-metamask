// app/types/auth.ts
import { InferUser } from "better-auth";

export interface CustomUser extends InferUser<any> {
  walletAddress: string; // Add SIWE-specific field
}