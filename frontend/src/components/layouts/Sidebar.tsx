import Icon from "../../assets/icon.png";
import {Link, NavLink} from "react-router-dom";

export default function Sidebar() {
    const navigation = [
        {
            icon: (
                <svg
                    className="w-5 h-5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                >
                    <rect x="3" y="3" width="7" height="7" rx="1.5"/>
                    <rect x="14" y="3" width="7" height="7" rx="1.5"/>
                    <rect x="3" y="14" width="7" height="7" rx="1.5"/>
                    <rect x="14" y="14" width="7" height="7" rx="1.5"/>
                </svg>
            ),

            name: "Dashboard",
            path: "/"
        }
    ];


    return (
        <aside className="sidebar flex flex-col w-full h-full px-3 py-10">
            <div className="sidebar-top px-4 flex flex-row items-center gap-3">
                <Link to="/" className="inline-block w-fit"><img className="sidebar-logo" src={Icon}/></Link>
            </div>
            <div className="sidebar-navigation flex flex-col gap-4">
                <span className="text-muted font-secondary sidebar-overview-title px-4">Visão geral</span>
                <div className="navigation">
                    {navigation.map((navItem) => (
                        <NavLink key={navItem.path} to={navItem.path}
                                 className={({isActive}) => `
                            
                            p-0 rounded-xl transition-all
                            flex items-center gap-3 nav-item

                            ${isActive
                                     ? "active"
                                     : ""
                                 }
                        `}
                        >
                            <div className="nav-icon">
                                {navItem.icon}
                            </div>

                            {navItem.name}

                        </NavLink>
                    ))}
                </div>
            </div>
            <div className="sidebar-bottom">

            </div>
        </aside>
    );
}