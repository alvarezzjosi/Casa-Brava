
import { useState, useEffect, useRef } from 'react';
import { Link, useNavigate, useLocation } from 'react-router';
import {
  Search,
  Heart,
  ShoppingBag,
  Menu,
  X,
} from 'lucide-react';

import styles from './Navbar.module.css';
import logo from '../../assets/casa-brava-header.svg';
import CartDrawer from '../CartDrawer/CartDrawer';
import { useCart } from '../../context/CartContext';

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const headerRef = useRef(null);
  const menuRef = useRef(null);
  const menuButtonRef = useRef(null);

  const location = useLocation();

  const [scrolled, setScrolled] = useState(false);

  const {
    cart,
    isCartOpen,
    openCart,
    closeCart,
  } = useCart();

  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const isHome = location.pathname === '/';

  useEffect(() => {
    function handleScroll() {
      setScrolled(window.scrollY > 40);
    }

    handleScroll();

    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [location.pathname]);


  useEffect(() => {
    if (!searchOpen) return;

    function handleOutsideClick(event) {
      if (
        headerRef.current &&
        !headerRef.current.contains(event.target)
      ) {
        setSearchOpen(false);
      }
    }

    document.addEventListener('pointerdown', handleOutsideClick);

    return () => {
      document.removeEventListener('pointerdown', handleOutsideClick);
    };
  }, [searchOpen]);

  useEffect(() => {
    if (!menuOpen) return;

    function handleOutsideClick(event) {
      const clickedInsideMenu =
        menuRef.current?.contains(event.target);

      const clickedMenuButton =
        menuButtonRef.current?.contains(event.target);

      if (!clickedInsideMenu && !clickedMenuButton) {
        setMenuOpen(false);
      }
    }

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    }

    document.addEventListener('pointerdown', handleOutsideClick);
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('pointerdown', handleOutsideClick);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [menuOpen]);


  const navigate = useNavigate();

  function handleSearch(event) {
    event.preventDefault();

    const query = searchTerm.trim();

    if (query) {
      navigate(`/tienda?q=${encodeURIComponent(query)}`);
      setSearchOpen(false);
      setSearchTerm('');
    }
  }

  function closeMenu() {
    setMenuOpen(false);
  }

  function toggleMenu() {
    setMenuOpen((prev) => !prev);
    setSearchOpen(false);
  }

  function toggleSearch() {
    setSearchOpen((prev) => !prev);
    setMenuOpen(false);
  }

  return (
    <>
      <header
        ref={headerRef}
        className={`${styles.header} ${isHome && !scrolled && !searchOpen && !menuOpen
          ? styles.headerTransparent
          : ''
          }`}
      >
        <nav className={styles.navbar}>

          {/* Lado izquierdo */}
          <div className={styles.left}>
            <button
              ref={menuButtonRef}
              className={styles.menuButton}
              onClick={toggleMenu}
              aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X /> : <Menu />}
            </button>

            <div className={styles.links}>
              <Link to="/">Inicio</Link>
              <Link to="/tienda">Tienda</Link>
              <Link to="/nosotros">Nosotros</Link>
            </div>
          </div>

          {/* Logo centrado */}
          <Link
            to="/"
            className={styles.logo}
            aria-label="Casa Brava - Inicio"
          >
            <img src={logo} alt="Casa Brava" />
          </Link>

          {/* Acciones */}
          <div className={styles.actions}>
            <button
              aria-label="Buscar productos"
              onClick={toggleSearch}
              aria-expanded={searchOpen}
            >
              <Search />
            </button>

            <Link
              to="/favoritos"
              className={styles.favoriteAction}
              aria-label="Favoritos"
            >
              <Heart />
            </Link>

            <button
              type="button"
              className={styles.cartAction}
              onClick={() => {
                openCart();
                setSearchOpen(false);
                setMenuOpen(false);
              }}
              aria-label={`Abrir carrito. ${cartCount} productos`}
              aria-expanded={isCartOpen}
            >
              <ShoppingBag />

              {cartCount > 0 && (
                <span className={styles.cartCount}>
                  {cartCount > 99 ? '99+' : cartCount}
                </span>
              )}
            </button>
          </div>
        </nav>

        {/* Buscador desplegable */}
        <div
          className={`${styles.searchBar} ${searchOpen ? styles.searchBarOpen : ''
            }`}
          aria-hidden={!searchOpen}
        >
          <form onSubmit={handleSearch}>
            <Search />

            <input
              type="search"
              placeholder="¿Qué estás buscando?"
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              tabIndex={searchOpen ? 0 : -1}
            />

            <button type="submit" aria-label="Buscar">
              Buscar
            </button>
          </form>
        </div>

        {/* Menú móvil */}
        <div
          ref={menuRef}
          className={`${styles.mobileMenu} ${menuOpen ? styles.mobileMenuOpen : ''
            }`}
          aria-hidden={!menuOpen}
          inert={!menuOpen}
        >
          <Link to="/" onClick={closeMenu}>Inicio</Link>
          <Link to="/tienda" onClick={closeMenu}>Tienda</Link>
          <Link to="/nosotros" onClick={closeMenu}>Nosotros</Link>
          <Link to="/favoritos" onClick={closeMenu}>Favoritos</Link>
        </div>
      </header>
      <CartDrawer
        isOpen={isCartOpen}
        onClose={closeCart}
      />
    </>
  );
}

export default Navbar;
