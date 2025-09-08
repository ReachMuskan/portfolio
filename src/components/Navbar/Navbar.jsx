import React, { useState, useEffect } from "react";
import { FiMenu, FiX } from "react-icons/fi";
import { FaGithub, FaLinkedin } from "react-icons/fa";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);

      const sections = ["about", "skills", "experience", "work", "education"];
      for (const sectionId of sections) {
        const section = document.getElementById(sectionId);
        if (section) {
          const rect = section.getBoundingClientRect();
          if (rect.top <= 100 && rect.bottom >= 100) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleMenuItemClick = (sectionId) => {
    setActiveSection(sectionId);
    setIsOpen(false);
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  const menuItems = [
    { id: "about", label: "About" },
    { id: "skills", label: "Skills" },
    { id: "experience", label: "Experience" },
    { id: "work", label: "Projects" },
    { id: "education", label: "Education" },
  ];

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-colors duration-300 ${
        isScrolled ? "bg-[#050414CC] backdrop-blur-md shadow-md" : "bg-transparent"
      }`}
      style={{ height: "64px" }} // consistent height
      role="navigation"
      aria-label="Main Navigation"
    >
      <div className="max-w-[1200px] mx-auto flex justify-between items-center h-full px-6 md:px-10">
        {/* Logo */}
        <div
          className="text-lg font-semibold cursor-pointer select-none flex items-center space-x-1 leading-none"
          onClick={() => handleMenuItemClick("about")}
          tabIndex={0}
          role="button"
          aria-label="Go to About section"
          onKeyDown={(e) => e.key === "Enter" && handleMenuItemClick("about")}
        >
          <span className="text-[#8245ec]">&lt;</span>
          <span className="text-white">Muskan</span>
          <span className="text-[#8245ec]">/</span>
          <span className="text-white">Gusain</span>
          <span className="text-[#8245ec]">&gt;</span>
        </div>

        {/* Desktop Menu */}
        <ul className="hidden md:flex space-x-12 text-gray-300 text-sm">
          {menuItems.map((item) => (
            <li key={item.id}>
              <button
                onClick={() => handleMenuItemClick(item.id)}
                className={`transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-[#8245ec] focus:ring-offset-2 rounded ${
                  activeSection === item.id
                    ? "text-[#8245ec] font-semibold"
                    : "hover:text-[#8245ec]"
                }`}
                aria-current={activeSection === item.id ? "page" : undefined}
              >
                {item.label}
              </button>
            </li>
          ))}
        </ul>

        {/* Social Icons */}
        <div className="hidden md:flex space-x-8 text-gray-300">
          <a
            href="https://github.com/ReachMuskan"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="hover:text-[#8245ec] transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-[#8245ec] focus:ring-offset-2 rounded"
          >
            <FaGithub size={22} />
          </a>
          <a
            href="https://www.linkedin.com/in/muskan-gusain-b30933289"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
            className="hover:text-[#8245ec] transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-[#8245ec] focus:ring-offset-2 rounded"
          >
            <FaLinkedin size={22} />
          </a>
        </div>

        {/* Mobile Menu Icon */}
        <button
          className="md:hidden text-[#8245ec] text-3xl focus:outline-none focus:ring-2 focus:ring-[#8245ec] focus:ring-offset-2 rounded"
          onClick={() => setIsOpen(!isOpen)}
          aria-expanded={isOpen}
          aria-label="Toggle menu"
        >
          {isOpen ? <FiX /> : <FiMenu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-[#050414CC] backdrop-blur-md shadow-lg rounded-b-lg py-5 px-6 absolute top-full left-0 w-full z-40">
          <ul className="flex flex-col space-y-4 text-gray-300 text-center">
            {menuItems.map((item) => (
              <li key={item.id}>
                <button
                  onClick={() => handleMenuItemClick(item.id)}
                  className={`w-full block py-2 text-base transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-[#8245ec] focus:ring-offset-2 rounded ${
                    activeSection === item.id
                      ? "text-[#8245ec] font-semibold"
                      : "hover:text-white"
                  }`}
                  aria-current={activeSection === item.id ? "page" : undefined}
                >
                  {item.label}
                </button>
              </li>
            ))}
            <li className="flex justify-center space-x-6 mt-4">
              <a
                href="https://github.com/ReachMuskan"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="hover:text-white transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 rounded"
              >
                <FaGithub size={24} />
              </a>
              <a
                href="https://www.linkedin.com/in/muskan-gusain-b30933289"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="hover:text-white transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 rounded"
              >
                <FaLinkedin size={24} />
              </a>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
