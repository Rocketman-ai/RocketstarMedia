import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import logo from "@/assets/rocketstar-logo-header.png";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const links = [
  { href: "/", label: "Home" },
  { href: "/web-apps", label: "Web Apps" },
  { href: "/mobile-apps", label: "Mobile Apps" },
  { href: "/sales", label: "Sales" },
  { href: "/contact", label: "Contact" }];


  const isActive = (href: string) => location.pathname === href;

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-neon-blue/20 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4">
        <div className="flex min-h-[100px] py-2 items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex flex-col items-center group">
            <img
              src={logo}
              alt="RocketStar Media"
              className="h-16 sm:h-20 md:h-24 w-auto max-w-[260px] transition-all duration-300 group-hover:brightness-110 object-contain" />
            
            <span className="text-[9px] font-bold tracking-[0.22em] bg-gradient-to-r from-[#00e5ff] via-[#c084fc] to-[#00e5ff] bg-clip-text text-transparent uppercase mt-1" style={{ textShadow: '0 0 8px rgba(0,229,255,0.5)' }}>
              DREAM BIGGER - ENTERTAIN THE WORLD.
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            {links.map((link) =>
            <Link
              key={link.href}
              to={link.href}
              className={cn(
                "px-4 py-2 text-sm font-medium transition-all duration-200 rounded-md relative group",
                isActive(link.href) ?
                "text-neon-cyan" :
                "text-muted-foreground hover:text-foreground"
              )}>
              
                {link.label}
                {isActive(link.href) &&
              <span className="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-neon-blue to-neon-cyan" />
              }
                <span className="absolute inset-0 rounded-md border border-transparent group-hover:border-neon-blue/30 transition-colors" />
              </Link>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 text-foreground hover:text-neon-cyan transition-colors"
            aria-label="Toggle menu">
            
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen &&
        <div className="md:hidden py-4 space-y-2 border-t border-neon-blue/20">
            {links.map((link) =>
          <Link
            key={link.href}
            to={link.href}
            onClick={() => setIsOpen(false)}
            className={cn(
              "block px-4 py-2 text-sm font-medium rounded-md transition-all",
              isActive(link.href) ?
              "text-neon-cyan bg-neon-blue/10 border-l-2 border-neon-cyan" :
              "text-muted-foreground hover:text-foreground hover:bg-muted"
            )}>
            
                {link.label}
              </Link>
          )}
          </div>
        }
      </div>
    </nav>);

}