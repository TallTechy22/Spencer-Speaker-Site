import "./globals.css";

export const metadata = {
  title: "Spencer Cline | Speaker and AFTD Ambassador",
  description:
    "Speaker website for Spencer Cline, AFTD Ambassador and advocate for families facing frontotemporal degeneration."
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
