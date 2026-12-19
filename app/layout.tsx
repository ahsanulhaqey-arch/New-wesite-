// The frame around every page: header at the top, footer at the bottom.
import type { Metadata } from "next";
import type { ReactNode } from "react";
import Header from "@/components/Header";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "IAS 1 to IFRS 18: a guide for finance teams in Pakistan",
    template: "%s | IAS 1 to IFRS 18",
  },
  description:
    "A practice site that helps finance teams in Pakistan prepare for the move from IAS 1 to IFRS 18.",
  icons: { icon: "data:," }, // No browser-tab icon
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Header />
        {/* "children" is the page being viewed */}
        <main className="container">{children}</main>
        <footer className="site-footer">
          <div className="container">
            <p>
              This is a practice site and not professional advice. It is not
              connected with the IFRS Foundation.
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
