import { Link, useLocation } from "react-router-dom";

const Navbar = () => {
  const location = useLocation();
  const currentPath = location.pathname;

  const isActive = (path) => currentPath === path ? "font-bold border-b-2 border-yellow-400" : "";

  return (
    <nav className="flex justify-between items-center bg-gradient-to-r from-indigo-900 via-purple-900 to-indigo-900 p-4 text-white shadow-lg">
      <Link to="/" className="flex items-center gap-2">
        <img src="/logo.png" alt="Project Logo" className="w-12 h-12 object-contain rounded-lg border-2 border-yellow-400" />
        <span className="text-xl font-bold tracking-wide text-yellow-300">Smart Draw & Play</span>
      </Link>
      <ul className="flex gap-6 list-none p-0 m-0">
        <li><Link to="/" className={`hover:text-yellow-300 transition-colors ${isActive("/")}`}>Home</Link></li>
        <li><Link to="/screen" className={`hover:text-yellow-300 transition-colors ${isActive("/screen")}`}>Screen Mode</Link></li>
        <li><Link to="/camera" className={`hover:text-yellow-300 transition-colors ${isActive("/camera")}`}>Paper Mode</Link></li>
        <li><Link to="/dashboard" className={`hover:text-yellow-300 transition-colors ${isActive("/dashboard")}`}>Dashboard</Link></li>
        <li><Link to="/login" className="hover:text-yellow-300 transition-colors">Logout</Link></li>
      </ul>
    </nav>
  );
};

export default Navbar;
