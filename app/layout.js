import "./globals.css";

export const metadata = {
  title: "ISO Manager",
  description: "ISO 27001 and ISO 27701 management system"
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
