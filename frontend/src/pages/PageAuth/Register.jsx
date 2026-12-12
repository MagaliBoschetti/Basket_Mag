import React, { useContext, useState } from "react";
import { Link, useNavigate } from "react-router";
import { AuthContext } from "../../utils/context/AuthContext";
import { FIELD_REGISTER } from "../../utils/consts/ConfigForm";
import DemoNotice from "../../components/demo/DemoNotice";
import Styles from "../PageAuth/Auth.module.css";

const Register = () => {
  const [user, setUser] = useState({ isSubscribe: false });
  const [errorMessage, setErrorMessage] = useState("");
  // Utilisation de la fonction register du context
  const { register } = useContext(AuthContext);
  const navigate = useNavigate();
  const [popup, setPopup] = useState(false);

  // STATE AFFICHER/MASQUER LES MOTS DE PASSE
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setUser((prevUser) => ({ ...prevUser, [name]: value }));
  };

  // fonction pour fermer et rediriger
  const handleClose = () => {
    setPopup(false);
    navigate("/sign");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setErrorMessage("");
    // Confirmation mot de passe identique
    if (user.password !== user.confirmPassword) {
      setErrorMessage("Les mots de passe ne correspondent pas ! ❌");
      return; // Arrêt de la fonction, pas d'envoi axios exécuté
    }
    try {
      // Nettoyage de 'confirmPassword' avant l'envoi pour éviter d'envoyer une variable inutile au Back-end
      const { confirmPassword: _confirmPassword, ...dataToSend } = user; // le _ devant confirmPassword : non utilisé mais à ignorer
      // Appel de la fonction centralisée du contexte
      await register(dataToSend);
      // Appel réussi
      setPopup(true);
    } catch (error) {
      // Si pseudo ou email déjà pris
      setErrorMessage(
        error.response?.data ||
          "Une erreur est survenue lors de l'inscription !",
      );
    }
  };

  return (
    <div className={Styles.container}>
      <h1>FORMULAIRE D'INSCRIPTION</h1>

      <DemoNotice>
        <p>
          Les e-mails ne sont pas envoyés dans cette démo : un nouveau compte ne
          peut donc pas être activé. Pour tester l'espace membre,{" "}
          <Link to="/sign">connectez-vous avec le compte lecteur</Link>.
        </p>
      </DemoNotice>

      <form onSubmit={handleSubmit} className={Styles.formContainer}>
        {FIELD_REGISTER.map((field) => {
          // Type de l'input (password ou text)
          let inputType = field.type;
          if (field.name === "password") {
            inputType = showPassword ? "text" : "password";
          } else if (field.name === "confirmPassword") {
            inputType = showConfirmPassword ? "text" : "password";
          }
          return (
            <div
              key={field.id}
              className={Styles.formGroupRow}
              style={{ position: "relative" }}
            >
              <label htmlFor={field.id} className={Styles.labelForm}>
                {" "}
                {field.label}
              </label>

              <div style={{ position: "relative", width: "100%" }}>
                <input
                  className={Styles.inputForm}
                  id={field.id}
                  type={inputType} // Utilisation du type dynamique
                  name={field.name}
                  placeholder={field.placeholder}
                  onChange={handleChange}
                  required
                />

                {/* INPUT PASSWORD */}
                {field.name === "password" && (
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    style={{
                      position: "absolute",
                      right: "10px",
                      top: "50%",
                      transform: "translateY(-50%)",
                      background: "none",
                      border: "none",
                      cursor: "pointer",
                      fontSize: "1.2rem",
                    }}
                  >
                    {showPassword ? "👁️" : "🙈"}
                  </button>
                )}

                {/* INPUT CONFIRMPASSWORD */}
                {field.name === "confirmPassword" && (
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className={Styles.togglePasswordBtn}
                    aria-label={
                      showPassword
                        ? "Masquer le mot de passe"
                        : "Afficher le mot de passe"
                    }
                  >
                    {showConfirmPassword ? "👁️" : "🙈"}
                  </button>
                )}
              </div>
            </div>
          );
        })}

        {/* Affichage erreur pseudo/email */}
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

        {/* INSCRIPTION NEWSLETTER */}
        <div className={Styles.checkboxContainer}>
          <label
            htmlFor="isSubscribe"
            className={Styles.customCheckbox}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              cursor: "pointer",
              fontSize: "0.9rem",
              color: "#555",
            }}
          >
            <input
              type="checkbox"
              id="isSubscribe"
              name="isSubscribe"
              checked={user.isSubscribe || false}
              onChange={(e) =>
                setUser((prevUser) => ({
                  ...prevUser,
                  isSubscribe: e.target.checked,
                }))
              }
            />
            <span className={Styles.checkmark}></span>
            Je souhaite m'abonner à la newsletter hebdomadaire pour recevoir les
            derniers articles.
          </label>
        </div>

        {errorMessage && (
          <p style={{ color: "red", fontWeight: "bold", textAlign: "center" }}>
            {errorMessage}
          </p>
        )}

        <div className={Styles.actionsContainer}>
          <p style={{color: "purple", fontWeight: "bolder"}}>En cliquant sur "Inscription", j'accepte que mes données soient traitées pour la création et la gestion de mon compte membre.</p>
          <button className={Styles.buttonForm}>Inscription</button>
          <Link to="/sign">Déjà inscrit ?</Link>
        </div>
      </form>
      {popup && (
        <div className={Styles.popupOverlay} onClick={handleClose}>
          <div
            className={Styles.popupContent}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-reg-title"
          >
            <h2 style={{ color: "purple" }}>Succès</h2>
            <hr />
            <p>
              Votre profil a bien été enregistré ! Les e-mails n'étant pas
              envoyés dans cette démo, utilisez le compte lecteur affiché sur la
              page de connexion.
            </p>
            <button className={Styles.btnClosePopup} onClick={handleClose}>
              Fermer
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Register;
