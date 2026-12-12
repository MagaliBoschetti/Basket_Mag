import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router";
import axios from "axios";
import URL from "../../utils/consts/Urls";
import { FIELD_ARTICLE } from "../../utils/consts/ConfigForm";
import Styles from "./Article.module.css";

const UpdateArticle = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  // STATE INPUT
  const [article, setArticle] = useState({
    title: "",
    picture: "",
    resume: "",
    content: "",
    idFranchise: [],
  });

  // STOCK LISTE FRANCHISES
  const [franchisesList, setFranchisesList] = useState([]);

  // STATE POP-UP
  const [popup, setPopup] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // RECHERCHE DES FRANCHISES ET DE L'ARTICLE
  useEffect(() => {
    const fetchData = async () => {
      try {
        // Récupérer toutes les franchises globales
        const franchisesResponse = await axios.get(URL.GET_FRANCHISES);
        setFranchisesList(franchisesResponse.data);

        // Récupérer les données de l'article spécifique
        if (id) {
          const { data } = await axios.get(`${URL.GET_BY_ID_ARTICLE}/${id}`);
          const articleData = Array.isArray(data) ? data[0] : data;

          // Sécurisation de idFranchise pour le mode multiple
          if (articleData.franchise && Array.isArray(articleData.franchise)) {
            articleData.idFranchise = articleData.franchise.map((f) => f._id || f);
          } else if (articleData.franchise) {
            articleData.idFranchise = [articleData.franchise._id || articleData.franchise];
          } else {
            articleData.idFranchise = [];
          }

          setArticle(articleData);
        }
        setLoading(false);
      } catch (err) {
        console.log(err.message);
        setError("Erreur lors du chargement des données");
        setLoading(false);
      }
    };

    fetchData();
  }, [id]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setArticle((prevArticle) => ({ ...prevArticle, [name]: value }));
  };

  const handleFranchiseChange = (event) => {
    const options = event.target.options;
    const selectedValues = [];
    for (let i = 0; i < options.length; i++) {
      if (options[i].selected) {
        selectedValues.push(options[i].value);
      }
    }
    setArticle((prevArticle) => ({
      ...prevArticle,
      idFranchise: selectedValues,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      await axios.put(`${URL.UPDATE_ARTICLE}/${id}`, article, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("access_token")}`,
        },
      });

      // RETOUR EN HAUT DE PAGE APRES LA MISE A JOUR
      window.scroll(0, 0);

      // AFFCHAGE POP-UP
      setPopup(true);
    } catch (error) {
      console.log(error.message);
      setError("Erreur lors de la mise à jour");
    }
  };

  if (loading) {
    return (
      <div className={Styles.container}>
        <h1>Chargement...</h1>
      </div>
    );
  }

  if (error) {
    return (
      <div className={Styles.container}>
        <h1>{error}</h1>
      </div>
    );
  }

  return (
    <div className={Styles.container}>
      <h1>Modifier l'article</h1>
      <form className={Styles.formContainer} onSubmit={handleSubmit}>
        {FIELD_ARTICLE.map((field) => (
          <div key={field.id} className={Styles.formGroupRow}>
            <label htmlFor={field.id}>{field.label}</label>
            {field.name === "content" ? (
              <textarea
                className={Styles.inputForm}
                id={field.id}
                name={field.name}
                placeholder={field.placeholder}
                onChange={handleChange}
                value={article[field.name]}
              />
            ) : (
              <input
                className={Styles.inputForm}
                id={field.id}
                name={field.name}
                placeholder={field.placeholder}
                type={field.type}
                onChange={handleChange}
                value={article[field.name]}
              />
            )}
          </div>
        ))}

        {/* INPUT DE SÉLECTION MULTIPLE DES FRANCHISES EN MODIFICATION */}
        <div className={Styles.formGroupRow}>
          <label htmlFor="idFranchise">Franchises associées</label>
          <select
            multiple
            id="idFranchise"
            name="idFranchise"
            className={Styles.inputForm}
            style={{ height: "auto", minHeight: "120px" }}
            value={article.idFranchise}
            onChange={handleFranchiseChange}
          >
            {franchisesList.map((franchise) => (
              <option key={franchise._id} value={franchise._id}>
                {franchise.franchiseName}
              </option>
            ))}
          </select>
          <small style={{ color: "#6c757d", marginTop: "5px", display: "block" }}>
            💡 Maintenez la touche <strong>Ctrl</strong> ou <strong>Cmd</strong> enfoncée pour adapter vos choix.
          </small>
        </div>

        
        <button type="submit" className={Styles.buttonForm}>
          Mettre à jour l'article
        </button>
        <button
                    type="button"
                    className={Styles.buttonForm}
                    onClick={() => navigate("/dashboard/articles")}
                  >
                    Annuler
                  </button>
      </form>

      {/* POP-UP MISE A JOUR */}
      {popup && (
        <div className={Styles.popupOverlay} onClick={() => setPopup(false)}>
          <div
            className={Styles.popupContent}
            onClick={(e) => e.stopPropagation()}
          >
            <h2 style={{ color: "purple" }}>Succès</h2>
            <hr />
            <p>Article mis à jour</p>
            <button
              className={Styles.btnClosePopup}
              onClick={() => navigate("/dashboard/articles")}
            >
              Retour aux articles
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default UpdateArticle;
