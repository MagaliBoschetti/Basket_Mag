import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router";
import axios from "axios";
import URL from "../../utils/consts/Urls";
import { FIELD_FRANCHISE } from "../../utils/consts/ConfigForm";
import Styles from "./Franchise.module.css";

const UpdateFranchise = () => {
  const { id } = useParams();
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
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // CHARGER LA FRANCHISE
  useEffect(() => {
    const fetchFranchise = async () => {
      try {
        const { data } = await axios.get(`${URL.GET_FRANCHISE_BY_ID}/${id}`);
        setFranchise(data);
        setLoading(false);
      } catch (err) {
        console.log(err.message);
        setError("Erreur lors du chargement de la franchise");
        setLoading(false);
      }
    };

    if (id) {
      fetchFranchise();
    }
  }, [id]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFranchise((prevFranchise) => ({ ...prevFranchise, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      await axios.put(`${URL.UPDATE_FRANCHISE}/${id}`, franchise, {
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

  if (popup) {
    return (
      <div className={Styles.popupOverlay}>
        <div className={Styles.popupContent}>
          <h2 style={{ color: "green" }}>Succès</h2>
          <hr />
          <p>Franchise mise à jour avec succès</p>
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
      <h1>Modifier la franchise</h1>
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
          Mettre à jour
        </button>
      </form>
    </div>
  );
};

export default UpdateFranchise;
