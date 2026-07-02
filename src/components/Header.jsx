import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import PropTypes from 'prop-types';
import { isAdminAuthenticated, logoutAdmin } from '../utils/sessionStorageUtils';

function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
  };

  const handleLogout = () => {
    logoutAdmin();
    closeMobileMenu();
    navigate('/admin');
  };

  const toggleMobileMenu = () => {
    setMobileMenuOpen((prev) => !prev);
  };

  return (
    <div className="header">
      <div className="container">
        <Link to="/" className="header-logo" onClick={closeMobileMenu}>
          HireHub
        </Link>

        <button
          className="hamburger"
          type="button"
          aria-label="Toggle navigation"
          onClick={toggleMobileMenu}
        >
          <span className="hamburger-line" />
          <span className="hamburger-line" />
          <span className="hamburger-line" />
        </button>

        <nav className={`header-nav${mobileMenuOpen ? ' nav-open' : ''}`}>
          <NavLink to="/" className="header-link" onClick={closeMobileMenu}>
            Home
          </NavLink>
          <NavLink to="/apply" className="header-link" onClick={closeMobileMenu}>
            Apply
          </NavLink>
          <NavLink to="/admin" className="header-link" onClick={closeMobileMenu}>
            Admin
          </NavLink>

          {isAdminAuthenticated() ? (
            <button
              type="button"
              className="header-link"
              onClick={handleLogout}
            >
              Logout
            </button>
          ) : (
            <Link
              to="/admin"
              className="header-link"
              onClick={closeMobileMenu}
            >
              Login
            </Link>
          )}
        </nav>
      </div>
    </div>
  );
}

Header.propTypes = {};

export default Header;
