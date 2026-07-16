import "./globals.css";

export const metadata = {
  title: "Thitima Khamgong — IT Solutions Developer",
  description:
    "Portfolio of Thitima Khamgong — IT Solutions Developer (3 years) and Computer Science graduate blending award-winning NLP research (Best Paper, NCCIT 2025) with production-grade full-stack engineering.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
