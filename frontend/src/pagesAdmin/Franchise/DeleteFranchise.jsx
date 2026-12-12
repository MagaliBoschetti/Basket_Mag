import React, { useState } from "react";
import axios from "axios";
import URL from "../../utils/consts/Urls";
import Styles from "./Franchise.module.css";

const DeleteFranchise = ({ franchiseId, franchiseName, onDelete, onClose }) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [successPopup, setSuccessPopup] = useState(false);

  const handleConfirmDelete = async () => {
    setLoading(true);
    try {
      await axios.delete(`${URL.DELETE_FRANCHISE}/${franchiseId}`, {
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
      setError("Erreur lors de la suppression de la franchise");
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
          <p>Franchise supprimée avec succès</p>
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
        <h2 style={{ color: "red" }}>Attention</h2>
        <hr />
        <p>
          Êtes-vous sûr de vouloir supprimer la franchise{" "}
          <strong>{franchiseName}</strong> ?
        </p>
        {error && <div className="alert alert-danger">{error}</div>}
        <div className={Styles.popupActions}>
          <button
            className={Styles.btnConfirm}
            onClick={handleConfirmDelete}
            disabled={loading}
          >
            {loading ? "Suppression..." : "Oui, supprimer"}
          </button>
          <button
            className={Styles.btnCancel}
            onClick={handleCancel}
            disabled={loading}
          >
            Annuler
          </button>
        </div>
      </div>
    </div>
  );
};

export default DeleteFranchise;
