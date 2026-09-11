import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";

export default function AuthLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main id="main-content" className="flex-1">
        <div className="mx-auto w-full max-w-reading px-4 py-10 sm:py-14">
          {children}
        </div>
      </main>
      <Footer />
    </div>
  );
}
