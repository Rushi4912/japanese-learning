import { ToolsHeader } from "@/components/layout/ToolsHeader";

/**
 * Tools route group — full-width, app-like chrome.
 * No AdSlot anywhere in this layout; study UX stays ad-free.
 * (tool-results ads belong on dedicated results routes outside active loops.)
 */
export default function ToolsLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <ToolsHeader />
      <main id="main-content" className="flex-1 w-full">
        {children}
      </main>
    </div>
  );
}
