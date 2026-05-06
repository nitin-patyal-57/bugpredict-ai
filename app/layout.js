import "./globals.css";

// Using strict relative paths to avoid resolution errors
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";

export const metadata = {
  title: "BugPredict AI | Catch Bugs Before Production",
  description: "AI-powered pull request analysis.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body className="bg-[#0A0A0F] text-white min-h-screen flex flex-col antialiased">
        <Navbar />
        <main className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}