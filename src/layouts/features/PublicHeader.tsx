import React, { memo, useState, useCallback } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Menu, X, ChevronRight } from "@/assets/icons";
import { DashboardLogo } from "@/assets/images";
import { cn } from "@/utils/cn";
import { ArrowRight } from "lucide-react";

const PublicHeader: React.FC = memo(() => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState("");
  const navigate = useNavigate();

  const toggleMobileMenu = useCallback(() => {
    setIsMobileMenuOpen((prev) => !prev);
  }, []);

  const closeMobileMenu = useCallback(() => {
    setIsMobileMenuOpen(false);
  }, []);

  const navLinks = [
    { label: "Features", to: "#features" },
    { label: "Solutions", to: "#solutions" },
    { label: "Testimonials", to: "#testimonials" },
    { label: "Pricing", to: "#pricing" },
  ];
  const handleHashLinkClick = (hash: string, e: React.MouseEvent) => {
    e.preventDefault();
    setActiveLink(hash);
    setIsMobileMenuOpen(false);
    if (
      window.location.pathname === "/" ||
      window.location.pathname === "/landing"
    ) {
      const element = document.getElementById(hash.substring(1));
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    } else {
      navigate(`/${hash}`);

      setTimeout(() => {
        const element = document.getElementById(hash.substring(1));
        if (element) {
          element.scrollIntoView({ behavior: "smooth" });
        }
      }, 100);
    }
  };
  return (
    <header className="w-full bg-white sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 lg:h-24">
          <Link
            to="/"
            className="flex items-center gap-2 sm:gap-3 flex-shrink-0"
            onClick={closeMobileMenu}
          >
            <img
              src={DashboardLogo}
              alt="Spectrm Logo"
              className="lg:w-[180px] lg:h-[56px] md:w-[180px] md:h-[56px] w-[160px] h-[45px]"
              onClick={(e) => handleHashLinkClick("#home", e)}
            />
          </Link>

          <nav className="hidden md:flex items-center gap-6 lg:gap-8 xl:gap-10">
            {navLinks.map((link) => (
              <a
                key={link.to}
                href={link.to}
                onClick={(e) => handleHashLinkClick(link?.to, e)}
                className={`text-md ${
                  link?.to === activeLink ? "text-black" : "text-[#4A5565]"
                }  hover:text-gray-900 font-medium transition-colors duration-200`}
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="hidden md:flex items-center">
            <Link
              to="/login"
              className="group px-[16px] py-[10px] rounded-full text-white text-sm lg:text-md font-medium bg-gradient-to-r from-[#8D11A0] to-[#DE1567] transition-all duration-300 shadow-md hover:shadow-lg transform hover:scale-105 flex items-center gap-2"
            >
              <span className="group-hover:translate-x-1 transition-transform duration-300 ease-in-out">
                Get Started
              </span>
              <ArrowRight
                size={18}
                className="w-0 opacity-0 group-hover:w-5 group-hover:opacity-100 transition-all duration-300 ease-in-out"
              />
            </Link>
          </div>
          <button
            type="button"
            onClick={toggleMobileMenu}
            className="md:hidden p-2 rounded-md text-gray-800 hover:text-gray-900 focus:outline-none"
            aria-label="Toggle mobile menu"
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? (
              <X size={24} className="text-gray-800" />
            ) : (
              <Menu size={24} className="text-gray-800" />
            )}
          </button>
        </div>
      </div>
      <div
        className={cn(
          "md:hidden overflow-hidden z-50 absolute w-full transition-all duration-300 ease-in-out",
          isMobileMenuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        )}
      >
        <div className="px-4 pt-2 pb-4 space-y-3 bg-white border-t border-gray-200">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              onClick={(e) => handleHashLinkClick(link?.to, e)}
              className={`block px-4 py-3 text-base ${
                link?.to === activeLink ? "text-black" : "text-[#4A5565]"
              } hover:text-gray-900 hover:bg-gray-50 rounded-lg font-medium transition-colors duration-200`}
            >
              {link.label}
            </Link>
          ))}
          <Link
            to="/login"
            onClick={closeMobileMenu}
            className="group block px-[16px] w-[156px] h-[44px] py-[10px] rounded-full text-white text-base font-semibold bg-gradient-to-r from-[#8D11A0] to-[#DE1567] hover:from-purple-700 hover:to-pink-600 transition-all duration-300 text-center shadow-md flex items-center justify-center gap-2"
          >
            <ChevronRight
              size={18}
              className="w-0 opacity-0 group-hover:w-5 group-hover:opacity-100 transition-all duration-300 ease-in-out"
            />
            <span className="group-hover:translate-x-1 transition-transform duration-300 ease-in-out">
              Get Started
            </span>
          </Link>
        </div>
      </div>
    </header>
  );
});

PublicHeader.displayName = "PublicHeader";

export default PublicHeader;
