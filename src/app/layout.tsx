import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { DashboardProvider } from "@/context/DashboardContext";
import { DashboardShell } from "@/components/Layout/DashboardShell";
import "./globals.css";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Antigravity Tasks - Modern Project Management",
  description: "A premium project management dashboard featuring Kanban boards and real-time SVG analytics.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body>
        <DashboardProvider>
          <DashboardShell>{children}</DashboardShell>
        </DashboardProvider>
      </body>
    </html>
  );
}
