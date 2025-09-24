import "./globals.css";
import Link from "next/link";

export const metadata = {
  title: "Great Fire of London Awareness",
  description: "Learn about the Great Fire of London, its causes, effects, and lessons",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header style={{ background: "#8B0000", padding: "15px", color: "white" }}>
          <nav style={{ display: "flex", justifyContent: "center", gap: "20px" }}>
            <Link href="/">Home</Link>
            <Link href="/history">History</Link>
            <Link href="/causes">Causes</Link>
            <Link href="/effects">Effects</Link>
            <Link href="/lessons">Lessons</Link>
          </nav>
        </header>
        <main>{children}</main>
        <footer style={{ background: "#4B0000", color: "white", padding: "15px", textAlign: "center" }}>
          🔥 Great Fire of London Awareness © {new Date().getFullYear()}
        </footer>
      </body>
    </html>
  );
}
