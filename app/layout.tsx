import "../styles/globals.css";

import Sidebar from "../components/layout/Sidebar";
import Header from "../components/layout/Header";
import PageTransition from "../components/layout/PageTransition";
import { SidebarProvider } from "../components/layout/SidebarContext";

export const metadata = {
  title: "Admin Gereja",
  description: "Dashboard Admin Gereja",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <body className="bg-gray-100">
        <SidebarProvider>
          <div className="flex min-h-screen">
            {/* Sidebar */}
            <Sidebar />

            {/* Main Area */}
            <div className="flex-1 flex flex-col">
              {/* Header */}
              <Header />

              {/* Page Content with Transition */}
              <main className="flex-1 p-6 overflow-hidden">
                <PageTransition>
                  {children}
                </PageTransition>
              </main>
            </div>
          </div>
        </SidebarProvider>
      </body>
    </html>
  );
}
