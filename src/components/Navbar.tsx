import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Calendar, Users, Trophy, BookOpen, Image, Phone, Bell } from "lucide-react";
import { Button } from "@/components/ui/button";
import logo from "@/assets/logo.png";
import RegistrationDialog from "./RegistrationDialog";

const navItems = [
  { name: "Home", path: "/", icon: null },
  { name: "About", path: "/about", icon: null },
  { name: "Events", path: "/events", icon: Trophy },
  { name: "Team", path: "/team", icon: Users },
  { name: "Contact", path: "/contact", icon: Phone },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isRegistrationOpen, setIsRegistrationOpen] = useState(false);
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="fixed top-0 w-full z-50 bg-gray-900/95 backdrop-blur-lg border-b border-gray-700 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo - Left aligned */}
          <Link to="/" className="flex items-center hover:opacity-80 transition-smooth">
            <img 
              src={logo} 
              alt="AIDRIOT - Brains Meet Riot" 
              className="h-12 w-auto"
            />
          </Link>
          <div className="flex-1"></div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6 ml-8">
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                className={`text-sm font-medium transition-smooth hover:text-blue-400 ${
                  isActive(item.path) ? "text-blue-400" : "text-gray-300"
                }`}
              >
                {item.name}
              </Link>
            ))}
            <Button 
              onClick={() => setIsRegistrationOpen(true)}
              className="bg-gradient-to-r from-primary to-accent hover:opacity-90 transition-smooth"
            >
              Register Now
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-gray-800 transition-smooth text-gray-300"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden py-4 space-y-2 bg-gray-900/95 backdrop-blur-lg">
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                onClick={() => setIsOpen(false)}
                className={`flex items-center px-4 py-3 rounded-lg text-sm font-medium transition-smooth ${
                  isActive(item.path)
                    ? "bg-blue-500/20 text-blue-400 border-l-4 border-blue-400"
                    : "hover:bg-gray-800 text-gray-300 hover:text-white"
                }`}
              >
                {item.icon && <item.icon className="w-4 h-4 mr-3" />}
                {item.name}
              </Link>
            ))}
            <div className="block px-4 py-2">
              <Button 
                onClick={() => {
                  setIsOpen(false);
                  setIsRegistrationOpen(true);
                }}
                className="w-full bg-gradient-to-r from-primary to-accent hover:opacity-90 transition-smooth"
              >
                Register Now
              </Button>
            </div>
          </div>
        )}
      </div>
      
      <RegistrationDialog 
        isOpen={isRegistrationOpen} 
        onClose={() => setIsRegistrationOpen(false)} 
      />
    </nav>
  );
}