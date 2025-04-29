import { ThemeProvider } from "@/components/ThemeProvider";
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
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <div className="max-w-7xl mx-auto">{children}</div>
        </ThemeProvider>
      </body>
    </html>
  );
}
