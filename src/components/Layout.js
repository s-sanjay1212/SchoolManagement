import React from "react";
import { Outlet } from "react-router-dom";
import MenuButton from "./MenuButton"; // ✅ Import MenuButton
import "./Layout.css";

const Layout = ({ profileName, profileImage }) => {
  return (
    <div className="layout-container">
      {/* ✅ Topbar with MenuButton on left and title on right */}
      <header className="topbar">
        <MenuButton profileName={profileName} profileImage={profileImage} />
        <h1 className="topbar-title">SCHOOLAPP</h1>
      </header>

      {/* ✅ Main content area */}
      <main className="main-content">
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;
