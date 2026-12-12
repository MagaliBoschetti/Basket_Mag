import React, { useState } from "react";
import axios from "axios";
import URL from "../../utils/consts/Urls";
import Styles from "./User.module.css";

const DeleteUser = ({ userId, userPseudo, onDelete, onClose }) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [successPopup, setSuccessPopup] = useState(false);

  const handleConfirmDelete = async () => {
    setLoading(true);
    try {
      await axios.delete(`${URL.DELETE_USER}/${userId}`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("access_token")}`,
        },
      });
      setSuccessPopup(true);
      // Appeler la fonction callback pour rafraîchir la liste
      if (onDelete) {
        setTimeout(() => {
          onDelete();
        }, 1500);
      }
    } catch (err) {
      console.log(err.message);
      setError("Erreur lors de la suppression de l'utilisateur");
      setLoading(false);
    }
  };

  const handleCancel = () => {
    if (onClose) {
      onClose();
    }
  };

  if (successPopup) {
    return (
      <div className={Styles.popupOverlay} onClick={handleCancel}>
        <div
          className={Styles.popupContent}
          onClick={(e) => e.stopPropagation()}
        >
          <h2 style={{ color: "purple" }}>Succès</h2>
          <hr />
          <p>Utilisateur supprimé avec succès</p>
          <button className={Styles.btnClosePopup} onClick={handleCancel}>
            Fermer
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className={Styles.popupOverlay} onClick={handleCancel}>
      <div className={Styles.popupContent} onClick={(e) => e.stopPropagation()}>
        <h2 style={{ color: "purple" }}>Confirmer la suppression</h2>
        <hr />
        <p>Êtes-vous sûr de vouloir supprimer l'utilisateur "{userPseudo}" ?</p>
        {error && <p style={{ color: "red" }}>{error}</p>}
        <div
          style={{
            display: "flex",
            gap: "10px",
            justifyContent: "center",
            marginTop: "20px",
          }}
        >
          <button
            className={Styles.btnClosePopup}
            onClick={handleCancel}
            disabled={loading}
          >
            Annuler
          </button>
          <button
            className={Styles.btnClosePopup}
            onClick={handleConfirmDelete}
            disabled={loading}
          >
            {loading ? "Suppression..." : "Supprimer"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default DeleteUser;
