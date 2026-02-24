import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/themes/theme-provider";
import { Toaster } from "@/components/ui/sonner";
import { WebSocketProvider } from "@/lib/websocket-provider";
import { AlertProvider } from "@/lib/alert-provider";

const inter = Inter({ subsets: ["latin", "cyrillic"] });

export const metadata: Metadata = {
  title: "SwitchMap - Network Management System",
  description: "Мониторинг и управление сетевой инфраструктурой",
  keywords: ["network", "management", "monitoring", "SNMP", "switches", "routers"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <WebSocketProvider>
            <AlertProvider maxAlerts={100}>
              {children}
              <Toaster />
            </AlertProvider>
          </WebSocketProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}