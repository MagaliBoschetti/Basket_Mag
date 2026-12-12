import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import axios from "axios";
import URL from "../../utils/consts/Urls";
import { FIELD_ARTICLE } from "../../utils/consts/ConfigForm";
import Styles from "./Article.module.css";

const PostArticle = () => {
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

  // CHARGEMENT DES FRANCHISES
  useEffect(() => {
    const fetchFranchises = async () => {
      try {
        const { data } = await axios.get(URL.GET_FRANCHISES);
        setFranchisesList(data);
      } catch (error) {
        console.error("Erreur lors de la récupération des franchises :", error.message);
      }
    };

    fetchFranchises();
  }, []);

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
      await axios.post(URL.POST_ARTICLE, article, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("access_token")}`,
        },
      });

      // RETOUR EN HAUT DE PAGE APRES LA CREATION
      window.scroll(0, 0);

      // CLEAR INPUT
      setArticle({
        title: "",
        picture: "",
        resume: "",
        content: "",
        idFranchise: [],
      });

      // AFFCHAGE POP-UP
      setPopup(true);
    } catch (error) {
      console.log(error.message);
    }
  };

  return (
    <div className={Styles.container}>
      <h1>Formulaire ajout article</h1>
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

        {/* CHAMPS SELECTION FRANCHISES */}
        <div className={Styles.formGroupRow}>
          <label htmlFor="idFranchise">Franchises concernées</label>
          <select
            multiple // Permet la sélection multiple
            id="idFranchise"
            name="idFranchise"
            className={Styles.inputForm}
            style={{ height: "auto", minHeight: "120px" }} // Donne une hauteur pour voir les choix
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
            💡 Maintenez la touche <strong>Ctrl</strong> (Windows) ou <strong>Cmd</strong> (Mac) enfoncée pour sélectionner plusieurs franchises.
          </small>
        </div>


        <button type="submit" className={Styles.buttonForm}>
          Publier l'article
        </button>
      </form>

      {/* POP-UP CREATION */}
      {popup && (
        <div className={Styles.popupOverlay} onClick={() => setPopup(false)}>
          <div
            className={Styles.popupContent}
            onClick={(e) => e.stopPropagation()}
          >
            <h2 style={{ color: "purple" }}>Succès</h2>
            <hr />
            <p>Article créé</p>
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

export default PostArticle;
