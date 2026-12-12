import React, { useState } from "react";
import { useNavigate } from "react-router";
import axios from "axios";
import URL from "../../utils/consts/Urls";
import { FIELD_GLOSSARY } from "../../utils/consts/ConfigForm";
import Styles from "./Glossaire.module.css";

const PostGlossary = () => {
  const navigate = useNavigate();
  const [glossary, setGlossary] = useState({
    term: "",
    def: "",
  });
  const [popup, setPopup] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setGlossary((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    try {
      const token = localStorage.getItem("access_token");
      const config = token ? { headers: { Authorization: `Bearer ${token}` } } : {};

      // Calcul automatique de la propriété "letter" requise par l'API
      const firstLetter = glossary.term.trim().charAt(0).toUpperCase();

      const payload = {
        ...glossary,
        letter: firstLetter,
      };

      await axios.post(URL.POST_GLOSSARY, payload, config);
      window.scroll(0, 0);
      setGlossary({ term: "", def: "" });
      setPopup(true);
    } catch (error) {
      console.error(error.message);
      alert("Erreur lors de la création du terme dans le glossaire.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={Styles.container}>
      <h1 className={Styles.titlePage}>Ajouter un terme au glossaire</h1>
      <form className={Styles.formContainer} onSubmit={handleSubmit}>
        {FIELD_GLOSSARY.map((field) => (
          <div key={field.id} className={Styles.formGroupRow}>
            <label htmlFor={field.id}>{field.label}</label>
            {field.type === "textarea" ? (
              <textarea
                className={Styles.inputForm}
                id={field.id}
                name={field.name}
                placeholder={field.placeholder}
                onChange={handleChange}
                value={glossary[field.name]}
                required
              />
            ) : (
              <input
                className={Styles.inputForm}
                id={field.id}
                name={field.name}
                placeholder={field.placeholder}
                type={field.type}
                onChange={handleChange}
                value={glossary[field.name]}
                required
              />
            )}
          </div>
        ))}

        <button type="submit" className={Styles.buttonForm} disabled={loading}>
          {loading ? "Publication..." : "Publier le terme"}
        </button>
      </form>

      {/* POP-UP CREATION SUCCÈS */}
      {popup && (
        <div className={Styles.popupOverlay} onClick={() => setPopup(false)}>
          <div className={Styles.popupContent} onClick={(e) => e.stopPropagation()}>
            <h2 style={{ color: "purple" }}>Succès</h2>
            <hr />
            <p>Le terme a bien été ajouté au glossaire.</p>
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

export default PostGlossary;