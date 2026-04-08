import { Toaster } from "@/components/ui/sonner";
import { Outlet } from "@tanstack/react-router";
import { Header } from "./Header";
import { BottomNav, Sidebar } from "./Sidebar";

export function Layout() {
  return (
    <div
      className="min-h-screen flex flex-col bg-background dark"
      data-ocid="app-layout"
    >
      <Header />
      <div className="flex flex-1 min-h-0">
        <Sidebar />
        <main
          className="flex-1 min-w-0 overflow-auto pb-16 lg:pb-0"
          data-ocid="main-content"
        >
          <Outlet />
        </main>
      </div>
      <BottomNav />
      <Toaster richColors closeButton position="top-right" />
    </div>
  );
}
