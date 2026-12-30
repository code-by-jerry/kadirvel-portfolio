import type { Metadata } from "next";
import { profile } from "@/content/portfolio";
import "./globals.css";

const title = `${profile.name} — Portfolio`;
const description = `${profile.roles.join(" / ")} based in ${profile.location}.`;

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, type: "website" },
};

const themeInitScript = `(function(){try{var t=localStorage.getItem("theme");if(t==="dark"||t==="light"){document.documentElement.setAttribute("data-theme",t)}else{document.documentElement.setAttribute("data-theme","light")}}catch(e){}})()`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-theme="light"
      suppressHydrationWarning
      className="antialiased"
      data-scroll-behavior="smooth"
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      {/* Browser extensions (e.g. ColorZilla) add attributes to <body> before React loads */}
      <body
        className="font-sans selection:bg-accent-bg selection:text-accent-ink"
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}
