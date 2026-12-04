import { Outlet } from "react-router-dom";
import AuthNav from "../../features/auth/ui/AuthNav";
import Header from "./Header";

function MainLayout() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <Header />

      <main className="container mx-auto px-4 py-8">
        <AuthNav />
        <Outlet />
      </main>
    </div>
  );
}

export default MainLayout;