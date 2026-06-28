import type { Metadata } from "next";
import "./globals.css";
import { DataProvider } from "@/lib/DataContext";

export const metadata: Metadata = {
  title: "Md Fahad Ali | Plant Scientist",
  description: "Official research portfolio of Md Fahad Ali",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <DataProvider>
          {children}
        </DataProvider>
      </body>
    </html>
  );
}
