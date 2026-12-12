import Styles from "./DemoNotice.module.css";

// Encadré d'information affiché sur les pages de connexion et d'inscription
const DemoNotice = ({ children }) => (
  <aside className={Styles.notice} aria-label="Information sur la version démo">
    <p className={Styles.title}>Version démo</p>
    {children}
  </aside>
);

export default DemoNotice;
