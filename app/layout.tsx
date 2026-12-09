import { ClerkProvider, Show, SignInButton, SignUpButton, UserButton } from "@clerk/nextjs";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Suspense } from "react";
import Link from "next/link";
import { ThemeControl } from "./theme-control";
import { themeScript } from "./theme-preference";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Repogrid",
  description: "Explore a repository as a dependency map.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-theme="system"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-full flex flex-col">
        <ClerkProvider
          signInUrl="/sign-in"
          signUpUrl="/sign-up"
          signInFallbackRedirectUrl="/workspace"
          signUpFallbackRedirectUrl="/workspace"
          appearance={{
            variables: {
              colorBackground: "var(--background)",
              colorForeground: "var(--foreground)",
              colorInput: "var(--background)",
              colorInputForeground: "var(--foreground)",
            },
          }}
        >
          <header className="app-header">
            <div className="app-header-inner">
              <Link className="brand" href="/workspace">
                <span className="brand-mark" aria-hidden="true"><i /><i /><i /></span>
                Repogrid
              </Link>
              <div className="flex items-center gap-4">
                <ThemeControl />
                <Suspense>
                  <Show when="signed-out">
                    <SignInButton forceRedirectUrl="/workspace" />
                    <SignUpButton forceRedirectUrl="/workspace" />
                  </Show>
                  <Show when="signed-in">
                    <UserButton />
                  </Show>
                </Suspense>
              </div>
            </div>
          </header>
          {children}
        </ClerkProvider>
      </body>
    </html>
  );
}
