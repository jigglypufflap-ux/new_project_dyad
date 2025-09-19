import { Link, NavLink } from "react-router-dom";
import { BrainCircuit } from "lucide-react";

const Header = () => {
  return (
    <header className="bg-white/80 backdrop-blur-sm sticky top-0 z-50 shadow-sm">
      <div className="container mx-auto flex items-center justify-between p-4">
        <Link to="/" className="flex items-center gap-2 text-xl font-bold text-primary">
          <BrainCircuit className="h-6 w-6" />
          <span>Wellness Companion</span>
        </Link>
        <nav className="hidden md:flex items-center gap-6 text-lg">
          <NavLink to="/" className={({ isActive }) => isActive ? "text-primary font-semibold" : "text-gray-600 hover:text-primary"}>Home</NavLink>
          <NavLink to="/chat" className={({ isActive }) => isActive ? "text-primary font-semibold" : "text-gray-600 hover:text-primary"}>Chat</NavLink>
          <NavLink to="/resources" className={({ isActive }) => isActive ? "text-primary font-semibold" : "text-gray-600 hover:text-primary"}>Resources</NavLink>
          <NavLink to="/about" className={({ isActive }) => isActive ? "text-primary font-semibold" : "text-gray-600 hover:text-primary"}>About</NavLink>
        </nav>
      </div>
    </header>
  );
};

export default Header;