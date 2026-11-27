import "./globals.css";

export const metadata = {
  title: "NotesHub | Notes Sharing Website",
  description: "Upload, find and share study notes.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}