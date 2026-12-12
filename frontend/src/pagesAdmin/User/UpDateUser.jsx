import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router";
import axios from "axios";
import URL from "../../utils/consts/Urls";
import { FIELD_USER } from "../../utils/consts/ConfigForm";
import Styles from "./User.module.css";

const UpdateUser = () => {
  const { id } = useParams();
  const navigate = useNavigate();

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
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Charger l'utilisateur
  useEffect(() => {
    const fetchUser = async () => {
      try {
        const { data } = await axios.get(`${URL.GET_BY_ID_USER}/${id}`, {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("access_token")}`,
          },
        });
        const userData = Array.isArray(data) ? data[0] : data;
        setUser(userData);
        setLoading(false);
      } catch (err) {
        console.log(err.message);
        setError("Erreur lors du chargement de l'utilisateur");
        setLoading(false);
      }
    };

    if (id) {
      fetchUser();
    }
  }, [id]);

  const handleChange = (event) => {
    const { name, type, value, checked } = event.target;
    setUser((prevUser) => ({
      ...prevUser,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
    const { password: _password, ...userWithoutPassword } = user;

    await axios.put(`${URL.UPDATE_USER}/${id}`, userWithoutPassword, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("access_token")}`,
      },
    });

      window.scroll(0, 0);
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
      <h1>Modifier le membre</h1>
      <form className={Styles.formContainer} onSubmit={handleSubmit}>
        {FIELD_USER.filter((field) => field.name !== "password").map(
          (field) => (
            <div key={field.id} className={Styles.formGroupRow}>
              <label htmlFor={field.id}>{field.label}</label>
              {field.type === "select" ? (
                <select
                  className={Styles.inputForm}
                  id={field.id}
                  name={field.name}
                  value={user[field.name] || ""}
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
                  checked={user[field.name] || false}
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
                  value={user[field.name] || ""}
                />
              )}
            </div>
          ),
        )}
        <button type="submit" className={Styles.buttonForm}>
          Mettre à jour le membre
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
            <p>Membre mis à jour</p>
            <button
              className={Styles.btnClosePopup}
              onClick={() => navigate("/dashboard/users")}
            >
              Retour aux membres
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default UpdateUser;
