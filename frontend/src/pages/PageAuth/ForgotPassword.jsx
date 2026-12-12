import React, { useState } from "react";
import { Link } from "react-router";
import axios from "axios";
import DemoNotice from "../../components/demo/DemoNotice";
import Styles from "./Auth.module.css";
import { BASE_URL } from "../../utils/consts/Urls";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");
    setLoading(true);

    try {
      await axios.post(`${BASE_URL}/users/forgotPassword`, {
        email,
      });

      // Message de succès si l'email existe et que l'envoi Mailtrap réussit
      setMessage(
        "Demande enregistrée. Dans cette démo, l'e-mail n'est pas envoyé.",
      );
      setEmail("");
    } catch (err) {
      setError(
        err.response?.data || "Une erreur est survenue lors de la demande.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={Styles.container}>
      <h1>Mot de passe oublié</h1>

      <DemoNotice>
        <p>
          Les e-mails ne sont pas envoyés dans cette démo. Pour tester l'espace
          membre, <Link to="/sign">connectez-vous avec le compte lecteur</Link>.
        </p>
      </DemoNotice>
      <p
        style={{
          maxWidth: "400px",
          margin: "10px auto 25px auto",
          color: "#595959",
          fontSize: "0.9rem",
        }}
      >
        Entrez votre adresse e-mail. Nous vous enverrons un lien sécurisé pour
        générer un nouveau mot de passe.
      </p>

      <form onSubmit={handleSubmit} className={Styles.formContainer}>
        <div className={Styles.formGroupRow}>
          <label htmlFor="forgot-email" className={Styles.labelForm}>
            Adresse Email
          </label>
          <input
            className={Styles.inputForm}
            id="forgot-email"
            type="email"
            placeholder="votre-email@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        {/* Conteneur alignant le bouton et le lien en colonne grâce au CSS */}
        <div
          className={Styles.actionsContainer}
          style={{ flexDirection: "column", gap: "12px", marginTop: "10px" }}
        >
          <button
            type="submit"
            className={Styles.buttonForm}
            disabled={loading}
          >
            {loading ? "Envoi en cours..." : "Envoyer la demande"}
          </button>

          {/* Lien de retour à la connexion utilisant la classe uniforme .actionLink */}
          <Link to="/sign" className={Styles.actionLink}>
            Retour à la page de connexion
          </Link>
        </div>
      </form>

      {/* Affichage dynamique des retours de l'API */}
      {message && (
        <p style={{ marginTop: "20px", color: "green", fontWeight: "bold" }}>
          {message}
        </p>
      )}
      {error && (
        <p style={{ marginTop: "20px", color: "red", fontWeight: "bold" }}>
          {error}
        </p>
      )}
    </div>
  );
};

export default ForgotPassword;
