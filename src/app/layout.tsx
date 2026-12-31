import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Neotel",
    template: "%s | Neotel",
  },
  description:
    "Neotel is poised to revolutionize the telecommunications landscape with Nauru's first 5G Plus technology. Connect with Confidence.",
  icons: {
    icon: "/webLogo.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
<<<<<<< HEAD
    <html lang="en">
=======
    <html lang="en" suppressHydrationWarning>
>>>>>>> b2012d2 (Rebuild homepage with NetBand-style professional template)
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@100..900&family=Roboto:wght@300;400;500;700;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen flex flex-col bg-[#F7F7FA] text-gray-900 antialiased">
        {children}
      </body>
    </html>
  );
}
