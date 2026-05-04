import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DevWellness – Track Coding Screen Time for Developer Health",
  description: "Monitor IDE usage, get break reminders, eye strain alerts, and weekly wellness reports. Built for developers who care about their health."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="e6a3097a-80a4-4aa9-9466-0d8a14566c20"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
