import { Link, useLocation } from "react-router-dom";

function Navbar({ meraName }) {

    const location = useLocation();

    const navItems = [
        { name: "Home", path: "/" },
        { name: "About", path: "/about" },
        { name: "Contact", path: "/contact" },
    ];

    return (
        <nav className="navbar">
            <Link to="/" className="logo">
                {meraName} <span>AI-Powered</span>
            </Link>
            <div className="navItems">
                {navItems.map((item) => (
                    <Link
                        key={item.name}
                        to={item.path}
                        className={location.pathname === item.path ? "active" : ""}
                    >
                        {item.name}
                    </Link>
                ))}
            </div>
        </nav>
    )
}

export default Navbar