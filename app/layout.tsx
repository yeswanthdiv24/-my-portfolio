import type { Metadata } from "next";
import "./globals.css";
import RouteProvider from "./components/RouteProvider";

export const metadata: Metadata = {
  title: "Yeswanth Portfolio",
  description: "AI Developer | Data Science",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-black text-white">
        <RouteProvider>{children}</RouteProvider>
      </body>
    </html>
  );
}