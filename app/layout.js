import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Axiom Research Labs | Peer-Review Standard Academic Research & Writing",
  description:
    "Axiom Research Labs (axiomresearch.io) provides doctoral dissertations, systematic literature reviews (PRISMA 2020), empirical biostatistics, and Q1 journal manuscript drafting powered by verified PhD specialists.",
  keywords: [
    "research writing agency",
    "doctoral dissertation writing",
    "systematic literature review",
    "PRISMA meta-analysis",
    "empirical biostatistics",
    "journal manuscript drafting",
    "Axiom Research Labs",
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body className="bg-[#090D16] text-slate-100 antialiased min-h-screen flex flex-col selection:bg-indigo-500 selection:text-white">
        <Navbar />
        <main className="flex-grow pt-24">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
