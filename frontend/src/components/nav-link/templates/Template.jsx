import { Outlet } from "react-router";

import Header from "../header/Header";
import Footer from "../footer/Footer";

const Template = () => {
  return (
    
    <div className="layout d-flex flex-column min-vh-100">
      <Header />

      <main className="main flex-grow-1">
        <Outlet />
      </main>

      <Footer />
    </div>
  );
};

export default Template;
