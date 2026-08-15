import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import AnimatedBackground from "../components/AnimatedBackground";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "DevNix Sadib",
  description:
    "Portfolio of Mohammed Ullah Sadib — a passionate web developer & student focused on creating modern, useful, and interactive digital experiences.",
  icons: {
    icon: "/Images/dp-round.png",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <AnimatedBackground />
        <Navbar />
        <main className="mx-auto w-full max-w-5xl flex-1 px-6">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
