import type { Metadata } from "next";
import ProvidersComp from "./providers";

export const metadata: Metadata = {
  title: "My App",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <ProvidersComp>

          {children}
        </ProvidersComp>
      </body>
    </html>
  );
}