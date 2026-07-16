import "./globals.css";
import { Ubuntu } from "next/font/google";

const ubuntu = Ubuntu({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  display: "swap",
  variable: "--font-ubuntu",
});

export const metadata = {
  title: "Thitima Khamgong — IT Solutions Developer",
  description:
    "Portfolio of Thitima Khamgong — IT Solutions Developer (3 years) and Computer Science graduate blending award-winning NLP research (Best Paper, NCCIT 2025) with production-grade full-stack engineering.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={ubuntu.variable}>
      <body>{children}</body>
    </html>
  );
}
