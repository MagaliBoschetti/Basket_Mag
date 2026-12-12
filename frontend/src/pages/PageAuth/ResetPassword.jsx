import React, { useState } from "react";
import { useParams, useNavigate } from "react-router";
import axios from "axios";
import Styles from "../PageAuth/Auth.module.css";
import { BASE_URL } from "../../utils/consts/Urls";

const ResetPassword = () => {
  const { token } = useParams(); // Récupère le token directement depuis l'URL active
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  // État pour afficher/masquer
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // POP-UP UNIQUE POUR TOUTES LES NOTIFICATIONS (SUCCÈS OU ERREUR)
  const [notification, setNotification] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setNotification(""); // Réinitialise la notification à la soumission

    // Validation de la longueur minimale
    if (password.length < 12) {
      setNotification(
        "Le mot de passe doit faire au moins 12 caractères et contenir au moins un caractère spécial. ❌",
      );
      return;
    }

    // Validation locale de la correspondance des mots de passe
    if (password !== confirmPassword) {
      setNotification("Les mots de passe ne correspondent pas.");
      return;
    }

    try {
      await axios.post(`${BASE_URL}/users/resetpassword`, {
        token,
        password,
      });
      setNotification(
        "Mot de passe réinitialisé avec succès ! Redirection...🎉",
      );
      setTimeout(() => navigate("/sign"), 3000);
    } catch (error) {
      setNotification(
        error.response?.data || "Erreur lors de la réinitialisation.",
      );
    }
  };

  return (
    <div className={Styles.container}>
      <h1>Réinitialisation du mot de passe</h1>
      {notification && (
        <div className={Styles.popupNotification}>{notification}</div>
      )}
      <form onSubmit={handleSubmit} className={Styles.formContainer}>
        <div className={Styles.formGroupRow}>
          <label htmlFor="new-password" className={Styles.labelForm}>
            Nouveau mot de passe
          </label>
          <div className={Styles.passwordInputWrapper}>
            <input
              className={Styles.inputForm}
              id="new-password"
              type={showPassword ? "text" : "password"}
              placeholder="Entrez votre nouveau mot de passe (12 car. min + 1 caractére spécial)"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className={Styles.togglePasswordBtn}
              aria-label={
                showPassword
                  ? "Masquer le mot de passe"
                  : "Afficher le mot de passe"
              }
            >
              {showPassword ? "👁️" : "🙈"}
            </button>
          </div>
        </div>

        {/* CHAMP : CONFIRMATION */}
        <div className={Styles.formGroupRow}>
          <label htmlFor="confirm-password" className={Styles.labelForm}>
            Confirmez le mot de passe
          </label>
          <div className={Styles.passwordInputWrapper}>
            <input
              className={Styles.inputForm}
              id="confirm-password"
              type={showConfirmPassword ? "text" : "password"}
              placeholder="Confirmez votre nouveau mot de passe"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
            />
            <button
              type="button"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              className={Styles.togglePasswordBtn}
              aria-label={
                showConfirmPassword
                  ? "Masquer la confirmation du mot de passe"
                  : "Afficher la confirmation du mot de passe"
              }
            >
              {showConfirmPassword ? "👁️" : "🙈"}
            </button>
          </div>
        </div>

        <button type="submit" className={Styles.buttonForm}>
          Mettre à jour
        </button>
      </form>
    </div>
  );
};

export default ResetPassword;
