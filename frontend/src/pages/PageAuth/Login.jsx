// useContext (pour accèder au context d'authentification)
import React, { useContext, useState } from "react";
import { Link, useNavigate } from "react-router";

//Import du context d'authentification
import { AuthContext } from "../../utils/context/AuthContext";

import { FIELD_SIGN } from "../../utils/consts/ConfigForm";
import { DEMO_USER } from "../../utils/consts/Demo";
import DemoNotice from "../../components/demo/DemoNotice";
import Styles from "./Auth.module.css";

const Login = () => {
  const [user, setUser] = useState({});
  const [errorMessage, setErrorMessage] = useState("");

  const { sign, auth } = useContext(AuthContext);
  const navigate = useNavigate();
  const [popup, setPopup] = useState(false);

  // STATE AFFICHER/MASQUER LE MOT DE PASSE
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setUser((prevUser) => ({ ...prevUser, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setErrorMessage("");
    try {
      await sign(user);
      setPopup(true);
    } catch (error) {
      setErrorMessage(
        error.response?.data || error.message || "Erreur de connexion",
      );
    }
  };

  // fonction pour fermer et rediriger
  const handleClose = () => {
    setPopup(false);
    // Redirection vers le dashboard si admin, sinon vers l'accueil
    if (auth?.role === "admin") {
      navigate("/dashboard");
    } else {
      navigate("/");
    }
  };

  return (
    <div className={Styles.container}>
      <h1>connexion</h1>

      <DemoNotice>
        <p>Pour tester l'espace membre, utilisez le compte lecteur :</p>
        <p>
          <strong>Email :</strong> {DEMO_USER.email}
        </p>
        <p>
          <strong>Mot de passe :</strong> {DEMO_USER.password}
        </p>
      </DemoNotice>

      <form onSubmit={handleSubmit} className={Styles.formContainer}>
        {FIELD_SIGN.map((field) => {
          // Si c'est le champ password
          const inputType =
            field.name === "password"
              ? showPassword
                ? "text"
                : "password"
              : field.type;
          return (
            <div key={field.id} className={Styles.formGroupRow}>
              <label htmlFor={field.id} className={Styles.labelForm}>
                {field.label}
              </label>

              <div style={{ position: "relative", width: "100%" }}>
                <input
                  className={Styles.inputForm}
                  id={field.id}
                  type={inputType} // Type dynamique
                  name={field.name}
                  placeholder={field.placeholder}
                  onChange={handleChange}
                  required
                />

                {/* Ajout du bouton oeil uniquement sur le champ password */}
                {field.name === "password" && (
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className={Styles.togglePasswordBtn}
              aria-label={showPassword ? "Masquer le mot de passe" : "Afficher le mot de passe"}
            
                  >
                    {showPassword ? "👁️" : "🙈"}
                  </button>
                )}
              </div>
            </div>
          );
        })}

        {/* Affichage erreur authentification */}
        {errorMessage && (
          <p
            style={{
              color: "red",
              fontWeight: "bold",
              textAlign: "center",
              marginTop: "10px",
            }}
          >
            {errorMessage}
          </p>
        )}

        {/* Zone des boutons et des liens d'action (Prend en compte votre CSS existant) */}
        <div className={Styles.actionsContainer}>
          {/* BUTTON CONNEXION */}
          <button className={Styles.buttonForm}>Connexion</button>

          {/* REINITIALISTAION MOT DE PASSE */}
          <Link to="/forgot-password" className={Styles.actionLink}>
            Mot de passe oublié ?
          </Link>

          {/* LIEN INSCRIPTION */}
          <Link
            to="/register"
            style={{
              color: "black",
              fontWeight: "bold",
              fontSize: "0.95rem",
              textDecoration: "underline",
            }}
          >
            Vous n'êtes pas inscrit ?
          </Link>
        </div>
      </form>

      {/* POP-UP CONNEXION REUSSI */}
      {popup && (
        <div className={Styles.popupOverlay} onClick={handleClose}>
          <div
            className={Styles.popupContent}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
          >
            <h2 style={{ color: "purple" }}>Connexion</h2>
            <hr />
            <p>Bonjour {auth?.pseudo} ! Ravi de vous revoir.</p>
            <button className={Styles.btnClosePopup} onClick={handleClose}>
              Fermer
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Login;
