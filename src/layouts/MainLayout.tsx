import { Outlet } from "react-router-dom";
import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";

export default function MainLayout() {
  return (
    <div dir="rtl" className="min-h-screen overflow-hidden bg-brand-gray">
      <Navbar />
      <main>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}