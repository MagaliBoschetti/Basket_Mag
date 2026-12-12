import React, { useState } from "react";
import { useNavigate } from "react-router";
import axios from "axios";
import URL from "../../utils/consts/Urls";
import { FIELD_FRANCHISE } from "../../utils/consts/ConfigForm";
import Styles from "./Franchise.module.css";

const PostFranchise = () => {
  const navigate = useNavigate();

  // STATE INPUT
  const [franchise, setFranchise] = useState({
    franchiseName: "",
    conference: "",
    logo: "",
    jersey1: "",
    jersey2: "",
    prize: "",
    franchiseContent: "",
  });

  // STATE POP-UP
  const [popup, setPopup] = useState(false);
  const [error, setError] = useState(null);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFranchise((prevFranchise) => ({ ...prevFranchise, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      await axios.post(URL.POST_FRANCHISE, franchise, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("access_token")}`,
        },
      });

      // RETOUR EN HAUT DE PAGE APRES LA CREATION
      window.scroll(0, 0);

      // CLEAR INPUT
      setFranchise({
        franchiseName: "",
        conference: "",
        logo: "",
        jersey1: "",
        jersey2: "",
        prize: "",
        franchiseContent: "",
      });

      // AFFCHAGE POP-UP
      setPopup(true);
    } catch (err) {
      console.log(err.message);
      setError("Erreur lors de la création de la franchise");
    }
  };

  if (popup) {
    return (
      <div className={Styles.popupOverlay}>
        <div className={Styles.popupContent}>
          <h2 style={{ color: "green" }}>Succès</h2>
          <hr />
          <p>Franchise créée avec succès</p>
          <button
            className={Styles.btnClosePopup}
            onClick={() => navigate("/dashboard/franchises")}
          >
            Retour aux franchises
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className={Styles.container}>
      <h1>Ajouter une franchise</h1>
      {error && <div className="alert alert-danger">{error}</div>}
      <form className={Styles.formContainer} onSubmit={handleSubmit}>
        {FIELD_FRANCHISE.map((field) => (
          <div key={field.id} className={Styles.formGroupRow}>
            <label htmlFor={field.id}>{field.label}</label>
            {["franchiseContent", "prize"].includes(field.name) ? (
  <textarea
    className={Styles.inputForm}
    id={field.id}
    name={field.name}
    placeholder={field.placeholder}
    onChange={handleChange}
    value={franchise[field.name]}
    required
    rows={field.name === "prize" ? 3 : 6}
  />
) : (
  <input
    className={Styles.inputForm}
    id={field.id}
    name={field.name}
    placeholder={field.placeholder}
    type={field.type}
    onChange={handleChange}
    value={franchise[field.name]}
    required
  />
)}
          </div>
        ))}
        <button type="submit" className={Styles.buttonForm}>
          Créer la franchise
        </button>
      </form>
    </div>
  );
};

export default PostFranchise;
