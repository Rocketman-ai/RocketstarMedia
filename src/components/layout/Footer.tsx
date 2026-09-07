import { Link } from "react-router-dom";
import { Mail, Github, Twitter, Linkedin } from "lucide-react";
import logo from "@/assets/rocketstar-logo-header.png";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-neon-blue/20 bg-card mt-20">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <Link to="/" className="inline-flex flex-col items-center mb-4 group">
              <img
                src={logo}
                alt="RocketStar Media"
                className="h-16 sm:h-20 w-auto max-w-[240px] hover:brightness-110 transition-all duration-300 object-contain"
              />
              <span className="text-[9px] font-bold tracking-[0.22em] bg-gradient-to-r from-[#00e5ff] via-[#c084fc] to-[#00e5ff] bg-clip-text text-transparent uppercase -mt-1" style={{textShadow: '0 0 8px rgba(0,229,255,0.5)'}}>
                DREAM BIGGER - ENTERTAIN THE WORLD.
              </span>
            </Link>
            <p className="text-sm text-muted-foreground max-w-md mb-4">
              Pioneering the future of app development with innovative solutions
              for brain health, fitness, dating, and crypto technology.
            </p>
            <div className="flex space-x-4">
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-neon-cyan transition-colors"
                aria-label="Twitter"
              >
                <Twitter className="h-5 w-5" />
              </a>
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-neon-cyan transition-colors"
                aria-label="GitHub"
              >
                <Github className="h-5 w-5" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-neon-cyan transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-4 text-foreground">Products</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  to="/mobile-apps"
                  className="text-muted-foreground hover:text-neon-cyan transition-colors"
                >
                  Mobile Apps
                </Link>
              </li>
              <li>
                <Link
                  to="/web-apps"
                  className="text-muted-foreground hover:text-neon-cyan transition-colors"
                >
                  Web Apps
                </Link>
              </li>
              <li>
                <Link
                  to="/sales"
                  className="text-muted-foreground hover:text-neon-cyan transition-colors"
                >
                  Sales Services
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold mb-4 text-foreground">Company</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  to="/contact"
                  className="text-muted-foreground hover:text-neon-cyan transition-colors"
                >
                  Contact Us
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="text-muted-foreground hover:text-neon-cyan transition-colors inline-flex items-center"
                >
                  <Mail className="h-4 w-4 mr-2" />
                  Email Support
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-8 pt-8 border-t border-neon-blue/20">
          <div className="flex flex-col md:flex-row justify-between items-center text-sm text-muted-foreground">
            <p>© {currentYear} RocketStar Media. All rights reserved.</p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#" className="hover:text-neon-cyan transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-neon-cyan transition-colors">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
