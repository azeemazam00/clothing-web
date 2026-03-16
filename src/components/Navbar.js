import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Navbar = ({ setIsLoggedIn }) => {
  const [showNavbar, setShowNavbar] = useState(true);
  const [lastScrollTop, setLastScrollTop] = useState(0);
  const navigate = useNavigate();

  const handleLogout = () => {
    setIsLoggedIn(false);
    navigate('/login'); // Redirect to login page after logout
  };

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollTop = window.pageYOffset || document.documentElement.scrollTop;
      if (currentScrollTop > lastScrollTop) {
        // Scrolling down
        setShowNavbar(false);
      } else {
        // Scrolling up
        setShowNavbar(true);
      }
      setLastScrollTop(currentScrollTop <= 0 ? 0 : currentScrollTop);
    };

    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [lastScrollTop]);

  return (
    <nav className={`bg-transparent p-4 w-full fixed top-0 left-0 shadow-md z-10 border-b border-gray-200 transition-transform duration-300 ${showNavbar ? 'translate-y-0' : '-translate-y-full'}`}>
      <div className="container mx-auto flex items-center">
        {/* Logo on the left */}
        <div className="flex-1">
          <Link to="/">
            <span className="text-[#224F34] text-xl font-bold">Logo</span>
          </Link>
        </div>
        
        {/* Navigation items and logout button aligned to the right */}
        <div className="flex items-center space-x-4">
          <ul className="flex space-x-4">
            <li>
              <Link to="/" className="text-[#224F34] font-bold hover:underline hover:text-green-1000">
                Home
              </Link>
            </li>
            <li>
              <Link to="/shop" className="text-[#224F34] font-bold hover:underline hover:text-green-1000">
                Shop
              </Link>
            </li>
            <li>
              <Link to="/features" className="text-[#224F34] font-bold hover:underline hover:text-green-1000">
                Features
              </Link>
            </li>
            <li>
              <Link to="/contact" className="text-[#224F34] font-bold hover:underline hover:text-green-1000">
                Contact
              </Link>
            </li>
            <li>
              <Link to="/about" className="text-[#224F34] font-bold hover:underline hover:text-green-1000">
                About Us
              </Link>
            </li>
          </ul>
          <button
            onClick={handleLogout}
            className="bg-white text-[#224F34] font-bold py-2 px-4 rounded shadow-md hover:bg-green-100"
          >
            Login
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
