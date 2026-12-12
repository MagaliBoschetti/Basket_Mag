import React, { useState, useContext } from "react";
import axios from "axios";
import { AuthContext } from "../../utils/context/AuthContext";
import URL from "../../utils/consts/Urls";
import Styles from "./DetailsArticle.module.css";

const CommentForm = ({ id_article, onCommentPosted }) => {
  // État pour stocker le texte du commentaire
  const [content, setContent] = useState("");
  // POP-UP CONFIRMATION
  const [Popup, setPopup] = useState(false);

  // Récupération des infos de l'utilisateur connecté via le context
  const { auth } = useContext(AuthContext);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const newComment = {
      content: content,
      fkUser: auth?._id, // ID de l'utilisateur stocké dans auth
      fkArticle: id_article, // ID de l'article passé en props
    };

    try {
      // Récupération du token stocké dans le localStorage
      const token = localStorage.getItem("access_token");

      // Configuration des headers pour inclure le token Bearer
      const config = {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      };
      // Envoi de la requête POST vers l'API
      const response = await axios.post(URL.POST_COMMENT, newComment, config);

      if (response.status === 201) {
        setPopup(true);
        // VIDAGE CHAMPS APRES ENVOI
        setContent("");
        // RAFRAICHI LISTE COMMENTAIRES
        if (onCommentPosted) onCommentPosted();
      }
    } catch (error) {
      console.error("Erreur lors de l'envoi du commentaire :", error.message);
      alert("Une erreur est survenue lors de la publication.");
    }
  };

  return (
    <div>
      <form onSubmit={handleSubmit} className="mb-4">
        <div className="form-group mb-3">
          <label htmlFor="comment" className="form-label">
            Votre commentaire :
          </label>
          <textarea
            id="comment"
            className="form-control"
            rows="3"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Écrivez quelque chose..."
            required
          ></textarea>
        </div>
        <button type="submit" className={Styles.buttonForm}>
          Publier le commentaire
        </button>
      </form>
      
      {/* LE POP-UP DE CONFIRMATION */}
      {Popup && (
        <div className={Styles.popupOverlay} onClick={() => setPopup(false)}>
          <div
            className={Styles.popupContent}
            onClick={(e) => e.stopPropagation()} // Empêche la fermeture si on clique dans le blanc
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-comment-title"
          >
            <h2 style={{ color: "purple" }}>Commentaire publié</h2>
            <hr />
            <p>
              Merci <strong>{auth?.pseudo}</strong>, ton commentaire a été
              publié avec succès !
            </p>
            <button
              className={Styles.btnClosePopup}
              onClick={() => setPopup(false)}
            >
              Fermer
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default CommentForm;
