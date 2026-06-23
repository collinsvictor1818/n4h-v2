import React, { useState, useCallback, useEffect } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { navigationItems, utilityBarLinks } from '../data/navigation';
import { LOGO_URL } from '../data/pageAssets';
import { UtilityBar } from './UtilityBar';
import '../styles/components/Header.css';

export const Header: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeMegaMenu, setActiveMegaMenu] = useState<string | null>(null);
  const [expandedMobileSection, setExpandedMobileSection] = useState<string | null>(null);

  const openMenu = useCallback(() => setIsMobileMenuOpen(true), []);
  const closeMenu = useCallback(() => {
    setIsMobileMenuOpen(false);
    setActiveMegaMenu(null);
    setExpandedMobileSection(null);
  }, []);

  const handleMegaMenuEnter = useCallback((label: string) => {
    setActiveMegaMenu(label);
    document.body.classList.add('mega-menu-active');
  }, []);

  const handleMegaMenuLeave = useCallback(() => {
    setActiveMegaMenu(null);
    document.body.classList.remove('mega-menu-active');
  }, []);

  const toggleMobileSection = useCallback((label: string) => {
    setExpandedMobileSection((prev) => (prev === label ? null : label));
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileMenuOpen]);

  return (
    <div className="site-header-wrap">
      <UtilityBar />

      <header className="header" role="banner">
        <div className="container header-container">
          <Link to="/" className="logo-link nav-interactive" onClick={closeMenu} aria-label="Nature4Health – Home">
            <img src={LOGO_URL} alt="Nature4Health (N4H)" className="logo-img" />
          </Link>

          <nav className="nav-menu" role="navigation" aria-label="Main navigation">
            {navigationItems.map((item, idx) => (
              <div
                key={idx}
                className={`nav-item${activeMegaMenu === item.label ? ' nav-item--active' : ''}`}
                onMouseEnter={() => (item.megaMenuColumns || item.dropdownItems) && handleMegaMenuEnter(item.label)}
                onMouseLeave={() => (item.megaMenuColumns || item.dropdownItems) && handleMegaMenuLeave()}
              >
                {item.megaMenuColumns ? (
                  <>
                    <span
                      className={`nav-link nav-interactive${activeMegaMenu === item.label ? ' nav-link--active' : ''}`}
                      role="button"
                      aria-haspopup="true"
                      aria-expanded={activeMegaMenu === item.label}
                      tabIndex={0}
                    >
                      {item.label}
                      <svg className="dropdown-icon" viewBox="0 0 10 6" aria-hidden="true">
                        <path d="M1 1l4 4 4-4" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                    <div
                      className={`mega-menu${activeMegaMenu === item.label ? ' mega-menu--open' : ''}`}
                      role="menu"
                      onMouseEnter={() => handleMegaMenuEnter(item.label)}
                      onMouseLeave={handleMegaMenuLeave}
                    >
                      <div className="container mega-menu__inner">
                        {item.megaMenuIntro && (
                          <div className="mega-menu__intro">
                            <h3 className="mega-menu__intro-title">{item.megaMenuIntro.title}</h3>
                            <p className="mega-menu__intro-text">{item.megaMenuIntro.description}</p>
                            <Link
                              to={item.megaMenuIntro.discoverPath}
                              className="mega-menu__discover nav-interactive btn--arrow"
                              onClick={closeMenu}
                            >
                              {item.megaMenuIntro.discoverLabel}
                            </Link>
                          </div>
                        )}
                        <div className="mega-menu__grid">
                          {item.megaMenuColumns.map((column, colIdx) => (
                            <div key={colIdx} className="mega-menu__column">
                              <h4 className="mega-menu__column-title">{column.title}</h4>
                              <div className="mega-menu__column-items">
                                {column.items.map((colItem, itemIdx) => (
                                  <Link
                                    key={itemIdx}
                                    to={colItem.path}
                                    className="mega-menu__item nav-interactive"
                                    role="menuitem"
                                    onClick={closeMenu}
                                    style={{ animationDelay: `${itemIdx * 40}ms` }}
                                  >
                                    <span className="mega-menu__item-label">{colItem.label}</span>
                                    {colItem.description && (
                                      <span className="mega-menu__item-description">{colItem.description}</span>
                                    )}
                                  </Link>
                                ))}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </>
                ) : item.dropdownItems ? (
                  <>
                    <span
                      className={`nav-link nav-interactive${activeMegaMenu === item.label ? ' nav-link--active' : ''}`}
                      role="button"
                      aria-haspopup="true"
                      aria-expanded={activeMegaMenu === item.label}
                      tabIndex={0}
                    >
                      {item.label}
                      <svg className="dropdown-icon" viewBox="0 0 10 6" aria-hidden="true">
                        <path d="M1 1l4 4 4-4" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                    <div className={`dropdown-menu${activeMegaMenu === item.label ? ' dropdown-menu--open' : ''}`} role="menu">
                      {item.dropdownItems.map((dropItem, dropIdx) => (
                        <Link
                          key={dropIdx}
                          to={dropItem.path}
                          className="dropdown-link nav-interactive"
                          role="menuitem"
                          onClick={closeMenu}
                          style={{ animationDelay: `${dropIdx * 50}ms` }}
                        >
                          {dropItem.label}
                        </Link>
                      ))}
                    </div>
                  </>
                ) : (
                  <NavLink
                    to={item.path}
                    className={({ isActive }) =>
                      `nav-link nav-interactive${isActive ? ' nav-link--active' : ''}`
                    }
                  >
                    {item.label}
                  </NavLink>
                )}
              </div>
            ))}

            <Link to="/join-us" className="header-cta btn btn-white btn--arrow nav-interactive">
              Partner with us
            </Link>
          </nav>

          <button
            className={`menu-toggle nav-interactive${isMobileMenuOpen ? ' menu-toggle--open' : ''}`}
            onClick={isMobileMenuOpen ? closeMenu : openMenu}
            aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-menu"
          >
            <span className="menu-toggle__bar" />
            <span className="menu-toggle__bar" />
            <span className="menu-toggle__bar" />
          </button>
        </div>
      </header>

      <div
        className={`mobile-overlay${isMobileMenuOpen ? ' open' : ''}`}
        aria-hidden="true"
        onClick={closeMenu}
      />

      <div
        id="mobile-menu"
        className={`mobile-menu${isMobileMenuOpen ? ' open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
      >
        <div className="mobile-menu-header">
          <img src={LOGO_URL} alt="N4H Logo" className="mobile-menu-logo" />
          <button className="mobile-close-btn nav-interactive" onClick={closeMenu} aria-label="Close menu">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        <nav className="mobile-nav-body" role="navigation" aria-label="Mobile navigation">
          <div className="mobile-utility-links">
            {utilityBarLinks.map((link) => (
              <Link
                key={link.label}
                to={link.path}
                className="mobile-utility-links__item nav-interactive"
                onClick={closeMenu}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {navigationItems.map((item, idx) => {
            const hasChildren = item.megaMenuColumns || item.dropdownItems;
            const isExpanded = expandedMobileSection === item.label;
            const childItems = item.megaMenuColumns
              ? item.megaMenuColumns.flatMap((col) =>
                  col.items.map((child) => ({ ...child, group: col.title }))
                )
              : item.dropdownItems?.map((child) => ({ ...child, group: undefined })) ?? [];

            return (
              <div key={idx} className="mobile-nav-item">
                {hasChildren ? (
                  <>
                    <button
                      type="button"
                      className={`mobile-nav-link nav-interactive${isExpanded ? ' mobile-nav-link--expanded' : ''}`}
                      onClick={() => toggleMobileSection(item.label)}
                      aria-expanded={isExpanded}
                    >
                      <span>{item.label}</span>
                      <svg className="mobile-nav-chevron" viewBox="0 0 10 6" aria-hidden="true">
                        <path d="M1 1l4 4 4-4" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </button>
                    <div className={`mobile-dropdown-items${isExpanded ? ' mobile-dropdown-items--open' : ''}`}>
                      {childItems.map((dropItem, dropIdx) => (
                        <Link
                          key={dropIdx}
                          to={dropItem.path}
                          className="mobile-dropdown-link nav-interactive"
                          onClick={closeMenu}
                        >
                          {'group' in dropItem && dropItem.group && (
                            <span className="mobile-dropdown-link__group">{dropItem.group}</span>
                          )}
                          {dropItem.label}
                        </Link>
                      ))}
                    </div>
                  </>
                ) : (
                  <Link to={item.path} className="mobile-nav-link nav-interactive" onClick={closeMenu}>
                    {item.label}
                  </Link>
                )}
              </div>
            );
          })}
        </nav>

        <div className="mobile-footer">
          <Link to="/join-us" className="btn btn-primary btn--arrow nav-interactive" style={{ width: '100%' }} onClick={closeMenu}>
            Partner with us
          </Link>
        </div>
      </div>
    </div>
  );
};
