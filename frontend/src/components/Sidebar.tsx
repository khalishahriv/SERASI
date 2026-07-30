import { NavLink } from "react-router-dom";
import {
    LayoutDashboard,
    ClipboardList,
    BarChart3,
} from "lucide-react";

const menus = [
    {
        title: "Beranda",
        icon: LayoutDashboard,
        path: "/",
    },
    {
        title: "Penilaian Perawat",
        icon: ClipboardList,
        path: "/penilaian",
    },
    {
        title: "Hasil Rekomendasi",
        icon: BarChart3,
        path: "/hasil",
    },
];

function Sidebar() {
    return (
        <aside className="sidebar">

            <div className="sidebar-top">

                <h1>SERASI</h1>

                <span>
                    Sistem Rekomendasi
                </span>

            </div>

            <nav className="sidebar-menu">

                {menus.map((item) => {

                    const Icon = item.icon;

                    return (

                        <NavLink
                            key={item.path}
                            to={item.path}
                            className={({ isActive }) =>
                                isActive
                                    ? "menu-item active"
                                    : "menu-item"
                            }
                        >

                            <Icon size={20} />

                            <span>

                                {item.title}

                            </span>

                        </NavLink>

                    );

                })}

            </nav>

            <div className="sidebar-footer">

                Versi 1.0

            </div>

        </aside>
    );
}

export default Sidebar;