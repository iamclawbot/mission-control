import type { Metadata } from "next";
import "./globals.css";
import { ConvexClientProvider } from "../convexClient";

export const metadata: Metadata = {
  title: "Mission Control",
  description: "OpenClaw Mission Control",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <ConvexClientProvider>{children}</ConvexClientProvider>
      </body>
    </html>
  );
}
