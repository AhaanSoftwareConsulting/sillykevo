import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";
import FooterWithCta from "./FooterWithCta";

export default function MainLayout() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return (
    <>
      <Navbar />
      <main>
        <Outlet />
      </main>
      {/* the Contact design has no footer */}
      {pathname !== "/contact" && <FooterWithCta />}
    </>
  );
}
