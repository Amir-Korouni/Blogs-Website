import type { Metadata } from "next";
import "./globals.css";
import "swagger-ui-react/swagger-ui.css";
import { roboto } from "@/font/font";
import ThemeProvider from "@/components/providers/ThemeProvider";
import { Lora } from "next/font/google";
import { cn } from "@/shared/lib/utils";
import Provider from "@/components/providers";
import { Toaster } from "sonner";
// import { Toaster } from "sonner";

const lora = Lora({ subsets: ["latin"], variable: "--font-serif" });

export const metadata: Metadata = {
  title: {
    template: "%s | DEVLOG",
    default: "DEVLOG - Developer Blog",
  },

  description:
    "DEVLOG is a developer blog where you can share experiences, solve problems, and learn about modern technologies.",

  keywords: [
    "Developer Blog",
    "Programming",
    "Frontend",
    "Backend",
    "AI Engineering",
    "Next.js",
    "React",
    "TypeScript",
  ],

  authors: [
    {
      name: "Y Team",
      url: "http://localhost:3001",
    },
  ],

  creator: "Y Team",
  publisher: "Vira",

  metadataBase: new URL("http://localhost:3001"),

  openGraph: {
    title: "DEVLOG - Developer Blog",
    description:
      "Share experiences, solve problems, and learn modern technologies.",
    url: "http://localhost:3001",
    siteName: "DEVLOG",
    locale: "en_US",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "DEVLOG - Developer Blog",
    description: "A place for developers to share knowledge and learn.",
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={cn(
        "h-full",
        "antialiased",
        roboto.className,
        "font-serif",
        lora.variable,
      )}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col bg-background text-foreground)]">
        <ThemeProvider>
          <Provider>{children}</Provider>
          <Toaster
            closeButton
            expand
            richColors
            theme="dark"
            toastOptions={{
              style: {
                background: "#19191e",
                color: "#ffffff",
                border: "1px solid #3F0071",
              },
            }}
          />
        </ThemeProvider>
      </body>
    </html>
  );
}
