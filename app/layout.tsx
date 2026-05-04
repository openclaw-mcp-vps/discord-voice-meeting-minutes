import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MeetingBot — Auto-generate Discord Voice Meeting Minutes",
  description: "Records Discord voice channels and generates structured meeting minutes with action items using AI. Connect your Discord server and never miss a decision again."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="76eafebb-6f4e-4371-807f-021e075b09d9"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">
        {children}
      </body>
    </html>
  );
}
