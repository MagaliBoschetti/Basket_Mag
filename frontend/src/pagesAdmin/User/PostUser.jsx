import React, { useState } from "react";
import axios from "axios";
import URL from "../../utils/consts/Urls";
import { FIELD_USER } from "../../utils/consts/ConfigForm";
import Styles from "./User.module.css";

const PostUser = () => {
  const [user, setUser] = useState({
    name: "",
    firstName: "",
    pseudo: "",
    email: "",
    password: "",
    role: "user",
    isVerified: false,
    isActive: false,
    isSubscribe: false,
  });

  const [popup, setPopup] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (event) => {
    const { name, type, value, checked } = event.target;
    setUser((prevUser) => ({
      ...prevUser,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    try {
      await axios.post(URL.POST_USER, user, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("access_token")}`,
        },
      });

      window.scroll(0, 0);
      setPopup(true);

      setTimeout(() => {
        setUser({
          name: "",
          firstName: "",
          pseudo: "",
          email: "",
          password: "",
          role: "user",
          isVerified: false,
          isActive: false,
          isSubscribe: false,
        });
        setPopup(false);
      }, 2000);
    } catch (error) {
      console.log(error.message);
      alert("Erreur lors de la création de l'utilisateur");
    } finally {
      // Réactive le bouton, que la création ait réussi ou non
      setLoading(false);
    }
  };

  return (
    <div className={Styles.container}>
      <h1>Créer un nouveau membre</h1>
      <form className={Styles.formContainer} onSubmit={handleSubmit}>
        {FIELD_USER.map((field) => (
          <div key={field.id} className={Styles.formGroupRow}>
            <label htmlFor={field.id}>{field.label}</label>
            {field.type === "select" ? (
              <select
                className={Styles.inputForm}
                id={field.id}
                name={field.name}
                value={user[field.name]}
                onChange={handleChange}
              >
                {field.options?.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            ) : field.type === "checkbox" ? (
              <input
                className={Styles.checkboxForm}
                type="checkbox"
                id={field.id}
                name={field.name}
                checked={user[field.name]}
                onChange={handleChange}
              />
            ) : (
              <input
                className={Styles.inputForm}
                id={field.id}
                name={field.name}
                type={field.type}
                placeholder={field.placeholder}
                onChange={handleChange}
                value={user[field.name]}
              />
            )}
          </div>
        ))}
        <button type="submit" className={Styles.buttonForm} disabled={loading}>
          {loading ? "Création..." : "Créer le membre"}
        </button>
      </form>

      {popup && (
        <div className={Styles.popupOverlay} onClick={() => setPopup(false)}>
          <div
            className={Styles.popupContent}
            onClick={(e) => e.stopPropagation()}
          >
            <h2 style={{ color: "purple" }}>Succès</h2>
            <hr />
            <p>Membre créé avec succès</p>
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

export default PostUser;
