import { useEffect, useRef, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

const navItems = [
  { id: 'HOME', label: 'HOME', path: '/', hasDropdown: false },
  { id: 'ABOUT US', label: 'ABOUT US', path: '/about', hasDropdown: false },
  { id: 'SERVICES', label: 'SERVICES', hasDropdown: true },
  {
    id: 'PENTAKUHL',
    label: 'PentaKuhl',
    path: '/pentakuhl',
    hasDropdown: true,
    isImage: true,
    imageSrc: '/images/pentakuhl.png',
  },
  { id: 'INDUSTRIES', label: 'INDUSTRIES', path: '/industries', hasDropdown: false },
  { id: 'CAREERS', label: 'CAREERS', hasDropdown: false },
  { id: 'CONTACT', label: 'CONTACT', hasDropdown: false },
];

const getActiveItem = (pathname) => {
  if (pathname === '/industries') return 'INDUSTRIES';
  if (pathname === '/pentakuhl') return 'PENTAKUHL';
  if (pathname === '/about' || pathname === '/about-us') return 'ABOUT US';
  if (pathname === '/') return 'HOME';
  return '';
};

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isNavbarVisible, setIsNavbarVisible] = useState(true);
  const lastScrollYRef = useRef(0);
  const activeItem = getActiveItem(location.pathname);

  useEffect(() => {
    let frameId = 0;

    const updateNavbarVisibility = () => {
      const currentScrollY = window.scrollY;
      const scrollingDown = currentScrollY > lastScrollYRef.current;

      setIsNavbarVisible(!scrollingDown || currentScrollY < 80 || isMobileMenuOpen);
      lastScrollYRef.current = currentScrollY;
    };

    const handleScroll = () => {
      if (frameId) return;

      frameId = window.requestAnimationFrame(() => {
        frameId = 0;
        updateNavbarVisibility();
      });
    };

    lastScrollYRef.current = window.scrollY;
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);

      if (frameId) {
        window.cancelAnimationFrame(frameId);
      }
    };
  }, [isMobileMenuOpen]);

  const handleNavClick = (item) => {
    if (item.path) {
      navigate(item.path);
      return;
    }

    setIsMobileMenuOpen(false);
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen((isOpen) => !isOpen);
  };

  return (
    <nav
      className={`fixed left-0 right-0 top-0 z-50 border-b border-gray-100 bg-white shadow-sm transition-transform duration-300 ease-out ${
        isNavbarVisible ? 'translate-y-0' : '-translate-y-full'
      }`}
    >
      <div className="flex h-[64px] items-center justify-between px-4 sm:px-6 lg:h-[52px] lg:justify-center">
        <div className="lg:hidden">
          <button
            onClick={() => handleNavClick({ id: 'CONTACT' })}
            className="rounded-lg bg-[#F47920] px-4 py-2 text-sm font-bold text-white sm:px-6 sm:text-base"
          >
            Contact
          </button>
        </div>

        <button
          className="p-2 text-black focus:outline-none lg:hidden"
          onClick={toggleMobileMenu}
          aria-label="Toggle navigation menu"
          aria-expanded={isMobileMenuOpen}
        >
          <svg className="h-7 w-7 sm:h-8 sm:w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {isMobileMenuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>

        <ul className="hidden items-center gap-6 lg:flex xl:gap-8">
          {navItems.map((item) => (
            <li key={item.id}>
              <button
                onClick={() => handleNavClick(item)}
                className={`flex items-center text-[12.5px] font-bold tracking-wide transition-colors duration-200 ${
                  activeItem === item.id
                    ? 'text-[#F47920]'
                    : 'text-black hover:text-[#F47920]'
                }`}
                style={{ fontFamily: 'Roboto, Arial, sans-serif', letterSpacing: '0.04em' }}
              >
                {item.isImage ? (
                  <img src={item.imageSrc} alt={item.label} className="h-[14px] object-contain" />
                ) : (
                  item.label
                )}
                {item.hasDropdown && (
                  <svg className="ml-1 h-3 w-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
                  </svg>
                )}
              </button>
            </li>
          ))}
        </ul>
      </div>

      {isMobileMenuOpen && (
        <div className="border-t border-gray-100 bg-white shadow-md lg:hidden">
          <ul className="flex flex-col py-2">
            {navItems.map((item) => (
              <li key={item.id}>
                <button
                  onClick={() => {
                    handleNavClick(item);
                    setIsMobileMenuOpen(false);
                  }}
                  className={`flex w-full items-center px-6 py-3 text-left text-sm font-bold tracking-wide transition-colors ${
                    activeItem === item.id
                      ? 'text-[#F47920] bg-gray-50'
                      : 'text-black hover:text-[#F47920] hover:bg-gray-50'
                  }`}
                  style={{ fontFamily: 'Roboto, Arial, sans-serif' }}
                >
                  {item.isImage ? (
                    <img src={item.imageSrc} alt={item.label} className="h-[14px] object-contain inline-block" />
                  ) : (
                    item.label
                  )}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
