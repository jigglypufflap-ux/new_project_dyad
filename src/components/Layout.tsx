import { Outlet } from "react-router-dom";
import Header from "./Header";
import { MadeWithDyad } from "./made-with-dyad";

const Layout = () => {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main className="flex-grow container mx-auto p-4 md:p-8">
        <Outlet />
      </main>
      <footer className="p-4 text-center text-sm text-gray-500">
        <p>Wellness Companion is a supportive tool, not a replacement for professional medical advice.</p>
        <MadeWithDyad />
      </footer>
    </div>
  );
};

export default Layout;