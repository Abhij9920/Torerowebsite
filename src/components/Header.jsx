import React, { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, Menu, X } from 'lucide-react';

const NavLink = ({ children, to = "/", hasDropdown = false, dropdownItems = [] }) => {
  const [showDropdown, setShowDropdown] = useState(false);
  const timeoutRef = useRef(null);

  const handleMouseEnter = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    setShowDropdown(true);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setShowDropdown(false);
    }, 200); // 200ms delay before closing
  };

  const handleClick = () => {
    setShowDropdown(!showDropdown);
  };

  if (hasDropdown && dropdownItems.length > 0) {
    return (
      <div 
        className="relative group"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        {/* Non-clickable Products button */}
        <button 
          onClick={handleClick}
          className="flex items-center gap-1 text-[#1E3A8A] hover:text-[#FF6B35] transition-colors font-medium cursor-pointer"
        >
          {children}
          <ChevronDown size={16} className={`transition-transform duration-200 ${showDropdown ? 'rotate-180' : ''}`} />
        </button>
        
        {/* Dropdown Menu */}
        {showDropdown && (
          <div 
            className="absolute top-full left-0 mt-2 w-64 bg-white border border-gray-200 rounded-lg shadow-lg z-50 animate-in fade-in-0 zoom-in-95 duration-200"
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
          >
            <div className="py-2">
              {dropdownItems.map((item, index) => (
                <Link
                  key={index}
                  to={item.to}
                  className="block px-4 py-3 text-sm text-[#1E3A8A] hover:bg-orange-50 hover:text-[#FF6B35] transition-colors border-b border-gray-100 last:border-b-0"
                  onClick={() => setShowDropdown(false)} // Close dropdown when item is clicked
                >
                  <div className="font-medium">{item.name}</div>
                  <div className="text-xs text-gray-600 mt-1">{item.description}</div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <Link to={to} className="flex items-center gap-1 text-[#1E3A8A] hover:text-[#FF6B35] transition-colors font-medium">
      {children}
    </Link>
  );
};

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [mobileProductsOpen, setMobileProductsOpen] = useState(false);

  const productDropdownItems = [
    {
      name: "Medica Ultimate ERP",
      description: "Complete healthcare distribution ERP solution",
      to: "/products/medica"
    },
    {
      name: "OnePicker Warehouse",
      description: "Real-time warehouse execution system",
      to: "/products/onepicker"
    },
    {
      name: "OneRetail Portal",
      description: "Retailer ordering and management platform",
      to: "/products/oneretail"
    },
    {
      name: "OneSalesman Mobile",
      description: "Field sales and route management app",
      to: "/products/onesalesman"
    }
  ];

  const navItems = [
    { name: "Home", to: "/" },
    { 
      name: "Products", 
      to: "#", // Changed to # to prevent navigation
      hasDropdown: true, 
      dropdownItems: productDropdownItems 
    },
    { name: "About Us", to: "/about" },
    { name: "Clients", to: "/clients" },
    { name: "Blog", to: "/blog" },
    { name: "Pricing", to: "/pricing" },
    { name: "Contact", to: "/contact" },
  ];

  return (
    <header className="bg-white shadow-lg border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-24">
          <div className="flex-shrink-0">
            <Link to="/" aria-label="Torero Softwares home">
              <img
                className="h-16 w-auto"
                src="/assets/torero-logo.png"
                alt="Torero Softwares Logo"
              />
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            {navItems.map(item => (
              <NavLink 
                key={item.name} 
                to={item.to} 
                hasDropdown={item.hasDropdown}
                dropdownItems={item.dropdownItems || []}
              >
                {item.name}
              </NavLink>
            ))}
          </nav>

          {/* Mobile menu button */}
          <div className="lg:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-[#1E3A8A] hover:text-[#FF6B35] focus:outline-none focus:text-[#FF6B35]"
              aria-label="Toggle menu"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        {isOpen && (
          <div className="lg:hidden animate-in slide-in-from-top-5 duration-200">
            <div className="px-2 pt-2 pb-3 space-y-1 border-t border-gray-200">
              {navItems.map(item => (
                <div key={item.name}>
                  {item.hasDropdown ? (
                    // Non-clickable Products button for mobile
                    <button
                      onClick={() => setMobileProductsOpen(!mobileProductsOpen)}
                      className="flex items-center justify-between w-full px-3 py-2 text-base font-medium text-[#1E3A8A] hover:text-[#FF6B35] hover:bg-orange-50 rounded-md transition-colors"
                    >
                      <span>{item.name}</span>
                      <ChevronDown 
                        size={16} 
                        className={`transition-transform duration-200 ${mobileProductsOpen ? 'rotate-180' : ''}`} 
                      />
                    </button>
                  ) : (
                    <Link
                      to={item.to}
                      className="block px-3 py-2 text-base font-medium text-[#1E3A8A] hover:text-[#FF6B35] hover:bg-orange-50 rounded-md transition-colors"
                      onClick={() => setIsOpen(false)}
                    >
                      {item.name}
                    </Link>
                  )}
                  
                  {/* Mobile Dropdown Items */}
                  {item.hasDropdown && item.dropdownItems && mobileProductsOpen && (
                    <div className="ml-4 space-y-1 mt-2 animate-in slide-in-from-top-2 duration-200">
                      {item.dropdownItems.map((dropdownItem, index) => (
                        <Link
                          key={index}
                          to={dropdownItem.to}
                          className="block px-3 py-2 text-sm text-gray-600 hover:text-[#FF6B35] hover:bg-orange-50 rounded-md transition-colors"
                          onClick={() => {
                            setIsOpen(false);
                            setMobileProductsOpen(false);
                          }}
                        >
                          <div className="font-medium">{dropdownItem.name}</div>
                          <div className="text-xs text-gray-500">{dropdownItem.description}</div>
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
