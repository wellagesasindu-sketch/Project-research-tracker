import React from "react";
import Navbar from "./Navbar";

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="bg-light min-vh-100">
      <Navbar />
      <main className="container py-4">{children}</main>
    </div>
  );
};

export default Layout;
