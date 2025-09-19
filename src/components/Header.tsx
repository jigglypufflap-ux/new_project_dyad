import { NavLink } from "react-router-dom";
import { MessageSquareHeart } from "lucide-react";

const Header = () => {
  const navLinkClasses = ({ isActive }: { isActive: boolean }) =>
    `text-lg font-medium transition-colors hover:text-primary ${
      isActive ? "text-primary" : "text-muted-foreground"
    }`;

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center">
        <NavLink to="/" className="mr-6 flex items-center space-x-2">
          <MessageSquareHeart className="h-6 w-6 text-primary" />
          <span className="font-bold text-lg">Wellness Companion</span>
        </NavLink>
        <nav className="flex items-center space-x-6 text-sm font-medium">
          <NavLink to="/" className={navLinkClasses}>
            Home
          </NavLink>
          <NavLink to="/chat" className={navLinkClasses}>
            Chat
          </NavLink>
          <NavLink to="/resources" className={navLinkClasses}>
            Resources
          </NavLink>
          <NavLink to="/about" className={navLinkClasses}>
            About Us
          </NavLink>
        </nav>
      </div>
    </header>
  );
};

export default Header;