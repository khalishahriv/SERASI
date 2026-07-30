import { Outlet } from "react-router-dom";
import { useState } from "react";
import { Menu } from "lucide-react";

import Sidebar from "../components/Sidebar";
import Header from "../components/Header";

import "../styles/layout.css";

function MainLayout() {

    const [open, setOpen] = useState(false);

    return (

        <div className="layout">

            <button
                className="hamburger"
                onClick={() => setOpen(true)}
            >
                <Menu size={20}/>
            </button>

            <div
                className={`sidebar-mobile ${open ? "show" : ""}`}
            >
                <button
                    className={`hamburger ${open ? "hide" : ""}`}
                    onClick={() => setOpen(true)}
                >
                    <Menu size={20}/>
                </button>

                <Sidebar/>
            </div>

            <div className="sidebar-desktop">

                <Sidebar/>

            </div>

            <main className="main">

                <Header onMenuClick={() => setOpen(true)} />

                <div className="content">

                    <Outlet/>

                </div>

            </main>

        </div>

    );

}

export default MainLayout;