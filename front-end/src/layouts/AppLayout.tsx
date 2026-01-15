import { Outlet } from "react-router-dom";
import { NavBar } from "@/components/NavBar";

export function AppLayout() {
  return (
    <div className="min-h-screen bg-background text-ink">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-10">
        <NavBar />
        <Outlet />
      </div>
    </div>
  );
}
