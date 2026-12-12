import React from "react";
import { NavLink } from "react-router";

// CONFIG
import { FOOTER_LINKS } from "./ConfigFooter";

// ASSETS
import Logo from "../../../assets/img/Logo/logo-basket-mag-blanc.svg";

// CSS MODULE
import Styles from "./Footer.module.css";

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className={Styles.footer}>
      <div className="container">
        <div className={Styles.footerContainer}>
          {/* LOGO À GAUCHE */}
          <div className={Styles.logoContainer}>
            <img
              src={Logo}
              alt="Logo Basket Mag"
              className={Styles.logo}
            />
          </div>

          {/* CONTENU À DROITE */}
          <div className={Styles.content}>
            {/* LIENS AU DESSUS DE LA LIGNE */}
            <nav className={Styles.topLinks} aria-label="Liens pied de page">
              <ul>
                {FOOTER_LINKS.map((link, index) => (
                  <li key={index}>
                    <NavLink to={link.path}>{link.label}</NavLink>
                  </li>
                ))}
              </ul>
            </nav>

            {/* LIGNE BLANCHE */}
            <div className={Styles.divider} />

            {/* COPYRIGHT EN DESSOUS */}
            <div className={Styles.bottomText}>
              © {year} Basket Mag. Projet de démonstration.
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
