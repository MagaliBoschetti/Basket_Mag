import React, { useContext, useEffect, useMemo, useState } from "react";
import { NavLink, Link } from "react-router";
import { AuthContext } from "../../../utils/context/AuthContext";
// COMPOSANTS
import { HEADER_LINKS } from "./ConfigHeader";
// IMAGES
import Logo from "../../../assets/img/Logo/logo-basket-mag.svg";
import BasketIcons from "../../../assets/icons/BasketMenu.svg";
// CSS MODULE
import Styles from "./Header.module.css";

const Header = () => {
  const { logout, auth } = useContext(AuthContext);

  const visibleLinks = HEADER_LINKS.filter((link) => {
    if (!link.auth) return true; // Si le lien n'a pas de propriété auth (c'est un lien public), il est visible pour tout le monde
    if (!auth) return false; // Si le lien nécessite une autorisation (auth existe), mais si l'user n'est pas connecté, on cache le lien
    if (auth.role === "admin" || auth.role === "superAdmin") return true; // Un admin ou superAdmin a accès à tous les liens
    return link.auth === auth.role; // le lien est visible uniquement si le role correspond à user
  });
  const [open, setOpen] = useState(false);
  const [animating, setAnimating] = useState(false);

  const prefersReducedMotion = useMemo(() => {
    if (typeof window === "undefined") return false;
    return (
      window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches ?? false
    );
  }, []);

  const closeMenu = () => {
    setOpen(false);
    setAnimating(false);
  };

  const handleBurgerClick = () => {
    if (open) {
      closeMenu();
      return;
    }
    if (prefersReducedMotion) {
      setOpen(true);
      return;
    }
    setAnimating(true);
  };

  const handleBurgerAnimationEnd = () => {
    if (!animating) return;
    setAnimating(false);
    setOpen(true);
  };

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  return (
  
    <header className={Styles.header}>
      <div className="container-fluid">
        <div className={Styles.headerContainer}>
          {/* LOGO à gauche */}
          <NavLink
            to="/"
            className={Styles.logoLink}
            aria-label="Retour à l’accueil"
          >
            <img src={Logo} alt="Logo Basket Mag" className={Styles.logo} />
          </NavLink>

          {/* MENU DESKTOP centré */}
          <nav
            className={`d-none d-lg-flex ${Styles.desktopNav}`}
            aria-label="Navigation principale"
          >
            <ul className={Styles.menuDesktop}>
              {visibleLinks.map((link, index) => (
                <li key={index}>
                  <NavLink
                    to={link.path}
                    className={({ isActive }) =>
                      `${Styles.link} ${isActive ? Styles.active : ""}`
                    }
                  >
                    {link.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          {/* Login en mode mobile  */}
          <div className={Styles.authWrapper}>
            {/* Button Connexion/Déconnexion */}
            {auth ? (
              <button className={`${Styles.authLink}`} onClick={logout}>
                Déconnexion
              </button>
            ) : (
              <>
              <NavLink
                to="/sign"
                className={({ isActive }) =>
                  `${Styles.authLink} ${isActive ? Styles.authActive : ""}`
                }
              >
                Connexion
              </NavLink>
              <NavLink
              to="/register"
              className={({ isActive }) =>
                `${Styles.authLink} ${isActive ? Styles.authActive : ""}`
              }
            >
              S'enregistrer
            </NavLink>
            </>
              
            )}
            
          </div>

          {/* BURGER à droite (mobile/tablette) */}
          <button
            type="button"
            className={`d-lg-none ${Styles.burgerBtn} ${
              animating ? Styles.burgerAnimating : ""
            }`}
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={handleBurgerClick}
            disabled={animating}
          >
            <img
              src={BasketIcons}
              alt=""
              className={Styles.burgerIcon}
              onAnimationEnd={handleBurgerAnimationEnd}
            />
          </button>
        </div>
      </div>

      {/* MENU plein écran mobile/tablette */}
      <div
        id="mobile-menu"
        className={`${Styles.overlay} ${open ? Styles.overlayOpen : ""}`}
        aria-hidden={!open}
      >
        <button
          type="button"
          className={Styles.overlayClose}
          aria-label="Fermer le menu"
          onClick={closeMenu}
        >
          <img src={BasketIcons} alt="" className={Styles.closeIcon} />
        </button>
        <nav className={Styles.overlayContent} aria-label="Navigation mobile">
          <ul className={Styles.menuMobile}>
            {visibleLinks.map((link, index) => (
              <li key={index}>
                <NavLink
                  to={link.path}
                  onClick={closeMenu}
                  className={({ isActive }) =>
                    `${Styles.linkMobile} ${isActive ? Styles.active : ""}`
                  }
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;
