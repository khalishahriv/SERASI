import { Outlet } from "react-router-dom";

import Sidebar from "../components/Sidebar";
import Header from "../components/Header";

import "../styles/layout.css";

function MainLayout() {

    return (

        <div className="layout">

            <Sidebar />

            <main className="main">

                <Header />

                <div className="content">

                    <Outlet />

                </div>

            </main>

        </div>

    );

}

export default MainLayout;