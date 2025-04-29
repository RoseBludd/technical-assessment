import "@/styles/globals.css";

export const metadata = {
  title: "Robinson Legaspi - Frontend",
  description: "Hi Restore Masters! Hire me :)",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <div className="max-w-7xl mx-auto">{children}</div>
      </body>
    </html>
  );
}
