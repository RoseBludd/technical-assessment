import "./global.css";

export const metadata = {
  title: "Hi Restore Masters",
  description: "Hire me as Frontend Developer!",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
