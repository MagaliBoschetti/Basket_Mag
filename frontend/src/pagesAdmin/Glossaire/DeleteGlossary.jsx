import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router";
import axios from "axios";
import URL from "../../utils/consts/Urls";
import Styles from "./Glossaire.module.css";

const DeleteGlossary = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const [termName, setTermName] = useState("");
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [error, setError] = useState(null);
  const [successPopup, setSuccessPopup] = useState(false);

  // Charger le nom du terme pour l'afficher dans le message de confirmation
  useEffect(() => {
    const fetchTerm = async () => {
      try {
        const { data } = await axios.get(`${URL.GET_BY_ID_GLOSSARY}/${id}`);
        setTermName(data.term);
      } catch (err) {
        console.error(err.message);
        setError("Impossible de trouver le terme à supprimer.");
      } finally {
        setFetching(false);
      }
    };
    if (id) fetchTerm();
  }, [id]);

  const handleConfirmDelete = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem("access_token");
      const config = token ? { headers: { Authorization: `Bearer ${token}` } } : {};

      await axios.delete(`${URL.DELETE_GLOSSARY}/${id}`, config);
      setSuccessPopup(true);
    } catch (err) {
      console.error(err.message);
      setError("Erreur lors de la suppression du terme.");
      setLoading(false);
    }
  };

  if (fetching) return <p className="text-center mt-4">Chargement des détails...</p>;

  return (
    <div className={Styles.container} style={{ maxWidth: "600px", margin: "0 auto", textAlign: "center" }}>
      <h1 className={Styles.titlePage} style={{ color: "red" }}>Confirmer la suppression</h1>
      <hr />
      
      {error ? (
        <div className="alert alert-danger">{error}</div>
      ) : (
        <p className="fs-5 my-4">
          Êtes-vous sûr de vouloir supprimer définitivement le terme : <strong>"{termName}"</strong> ?
        </p>
      )}

      <div className="d-flex justify-content-center gap-3">
  <button 
    type="button" 
    className={Styles.buttonForm} 
    onClick={handleConfirmDelete}
    disabled={loading}
  >
    {loading ? "Suppression..." : "Supprimer le terme"}
  </button>
  <button
    type="button"
    className={Styles.buttonForm}
    onClick={() => navigate("/dashboard/glossaries")}
    disabled={loading}
  >
    Annuler
  </button>
</div>

      {/* Pop-up final après succès */}
      {successPopup && (
        <div className={Styles.popupOverlay}>
          <div className={Styles.popupContent}>
            <h2 style={{ color: "purple" }}>Succès</h2>
            <hr />
            <p>Le terme a été supprimé avec succès.</p>
            <button 
              className={Styles.btnClosePopup} 
              onClick={() => navigate("/dashboard/glossaries")}
            >
              Retour au glossaire
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default DeleteGlossary;