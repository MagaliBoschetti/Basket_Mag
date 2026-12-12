import React, { useContext, useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router";
import axios from "axios";
import { AuthContext } from "../../utils/context/AuthContext";
import URL, { BASE_URL } from "../../utils/consts/Urls";
import Styles from "./Auth.module.css";

const Profil = () => {
  const { auth } = useContext(AuthContext);
  const { id } = useParams(); // ID USER POUR ADMIN
  const navigate = useNavigate();

  // STATE DONNEES PROFIL
  const [profil, setProfil] = useState(null);
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [editedData, setEditedData] = useState({});

  // STATES POUR LA MODIFICATION DU MOT DE PASSE
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // POP-UP UNIQUE POUR NOTIFICATIONS (SUCCÈS OU ERREUR)
  const [notification, setNotification] = useState("");

  // ID DU USER A AFFICHER POUR ADMIN
  const userIdForAdmin = id || auth?._id;

  const handleSavePassword = async () => {
    // Si l'utilisateur a commencé à écrire un mot de passe
    if (newPassword) {
      if (newPassword.length < 12) {
        setNotification(
          "Le mot de passe doit faire au moins 12 caractères et contenir au moins un caractère spécial. ❌",
        );
        return false;
      }

      if (newPassword !== confirmPassword) {
        setNotification("Les mots de passe ne correspondent pas ! ❌");
        return false;
      }

      try {
        // Appel de la nouvelle route backend
        await axios.post(`${BASE_URL}/users/updatepassword`, {
          userId: userIdForAdmin,
          newPassword: newPassword,
        }, {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("access_token")}`,
          },
        });

        setNewPassword("");
        setConfirmPassword("");
        return true;
      } catch (err) {
        setNotification(
          err.response?.data || "Erreur lors du changement de mot de passe.",
        );
        return false;
      }
    }
    return true; // Retourne true si le champ était vide (aucune modification demandée)
  };

  useEffect(() => {
    if (!auth) return;

    const fetchProfilData = async () => {
      try {
        setLoading(true);

        // RECUPERATION DONNEES DU PROFIL
        const { data: profilData } = await axios.get(
          `${URL.GET_BY_ID_USER}/${userIdForAdmin}`,
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("access_token")}`,
            },
          },
        );

        const userData = Array.isArray(profilData) ? profilData[0] : profilData;
        setProfil(userData);
        setEditedData(userData);

        // RECUPERATION COMMENTAIRES SI ADMIN
        if (auth.role === "admin" && userIdForAdmin) {
          try {
            const { data: commentsData } = await axios.get(
              `${URL.GET_COMMENTS_BY_USER}/${userIdForAdmin}`,
              {
                headers: {
                  Authorization: `Bearer ${localStorage.getItem("access_token")}`,
                },
              },
            );
            setComments(Array.isArray(commentsData) ? commentsData : []);
          } catch (err) {
            console.log(
              "Erreur lors de la récupération des commentaires:",
              err.message,
            );
          }
        }

        setError(null);
      } catch (err) {
        console.log(err.message);
        setError("Erreur lors du chargement du profil");
      } finally {
        setLoading(false);
      }
    };

    fetchProfilData();
  }, [auth, userIdForAdmin]);

  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setEditedData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleGlobalSubmit = async (e) => {
    e.preventDefault();
    setNotification(""); // Reset du message

    try {
      // Mise à jour du mot de passe si nécessaire
      const passwordSuccess = await handleSavePassword();
      if (!passwordSuccess && newPassword) return; // Bloque si les mots de passe saisis ne correspondent pas

      await axios.put(`${URL.UPDATE_USER}/${profil._id}`, editedData, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("access_token")}`,
        },
      });
      // Mise à jour de l'affichage en local
      setProfil(editedData);
      setIsEditing(false);
      setNotification("Profil mis à jour avec succès ! ✨");
    } catch (err) {
      console.log(err.message);
      setNotification(
        err.response?.data || "Erreur lors de la mise à jour du profil.",
      );
    }
  };

  if (loading)
    return (
      <div className={Styles.container}>
        <p>Chargement...</p>
      </div>
    );
  if (error)
    return (
      <div className={Styles.container}>
        <p className="text-danger">{error}</p>
      </div>
    );
  if (!profil)
    return (
      <div className={Styles.container}>
        <p>Profil non trouvé</p>
      </div>
    );
  if (!auth)
    return (
      <div className={Styles.container}>
        <p>Non authentifié</p>
      </div>
    );

  // VUE USER
  if (auth.role === "user" && auth._id === userIdForAdmin) {
    return (
      <div className={Styles.container}>
        <h1>Mon Profil</h1>

        {notification && (
          <div className={Styles.popupNotification}>{notification}</div>
        )}

        {!isEditing ? (
          <>
            <div className={Styles.profilInfo}>
              <p>
                <strong>Nom :</strong> {profil.name}
              </p>
              <p>
                <strong>Prénom :</strong> {profil.firstName}
              </p>
              <p>
                <strong>Pseudo :</strong> {profil.pseudo}
              </p>
              <p>
                <strong>Email :</strong> {profil.email}
              </p>
              <p>
                <strong>Abonné newsletter :</strong>{" "}
                {profil.isSubscribe ? "Oui, actif ✅" : "Non engagé ❌"}
              </p>
            </div>

            <div className={Styles.buttonGroup}>
              <button
                className={Styles.buttonForm}
                onClick={() => setIsEditing(true)}
              >
                Modifier mon profil
              </button>
              <button
                className={`${Styles.buttonForm} ${Styles.buttonFormSecondary}`}
                onClick={() => navigate("/")}
              >
                Retour
              </button>
            </div>
          </>
        ) : (
          <>
            <form
              className={Styles.formContainer}
              onSubmit={handleGlobalSubmit}
            >
              <div className={Styles.formGroupRow}>
                <label htmlFor="name">NOM</label>
                <input
                  className={Styles.inputForm}
                  type="text"
                  id="name"
                  name="name"
                  value={editedData.name}
                  onChange={handleEditChange}
                />
              </div>

              <div className={Styles.formGroupRow}>
                <label htmlFor="firstName">PRÉNOM</label>
                <input
                  className={Styles.inputForm}
                  type="text"
                  id="firstName"
                  name="firstName"
                  value={editedData.firstName}
                  onChange={handleEditChange}
                />
              </div>

              <div className={Styles.formGroupRow}>
                <label htmlFor="pseudo">PSEUDO</label>
                <input
                  className={Styles.inputForm}
                  type="text"
                  id="pseudo"
                  name="pseudo"
                  value={editedData.pseudo}
                  onChange={handleEditChange}
                />
              </div>

              <div className={Styles.formGroupRow}>
                <label htmlFor="email">EMAIL</label>
                <input
                  className={Styles.inputForm}
                  type="email"
                  id="email"
                  name="email"
                  value={editedData.email}
                  onChange={handleEditChange}
                />
              </div>

              {/* Case à cocher pour la newsletter dans le formulaire d'édition */}
              <div className={Styles.checkboxContainer}>
                <label
                  htmlFor="isSubscribe"
                  className={Styles.customCheckbox}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "12px",
                    cursor: "pointer",
                  }}
                >
                  <input
                    type="checkbox"
                    id="isSubscribe"
                    name="isSubscribe"
                    checked={editedData.isSubscribe || false}
                    onChange={(e) =>
                      setEditedData((prev) => ({
                        ...prev,
                        isSubscribe: e.target.checked,
                      }))
                    }
                  />
                  <span className={Styles.checkmark}></span>
                  Je souhaite m'abonner à la newsletter (1 mail par semaine)
                </label>
              </div>

              <div className={Styles.formGroupRow}>
                <label htmlFor="password">NOUVEAU MOT DE PASSE</label>
                <div className={Styles.passwordInputWrapper}>
                  <input
                    className={Styles.inputForm}
                    type={showPassword ? "text" : "password"}
                    id="password"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="Laisser vide pour ne pas changer"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className={Styles.togglePasswordBtn}
                    aria-label={
                      showPassword
                        ? "Masquer le mot de passe"
                        : "Afficher le mot de passe"
                    }
                  >
                    {showPassword ? "👁️" : "🙈"}
                  </button>
                </div>
              </div>

              <div className={Styles.formGroupRow}>
                <label htmlFor="confirmPassword">CONFIRMER MOT DE PASSE</label>
                <div className={Styles.passwordInputWrapper}>
                  <input
                    className={Styles.inputForm}
                    type={showConfirmPassword ? "text" : "password"}
                    id="confirmPassword"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Confirmer le nouveau mot de passe"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className={Styles.togglePasswordBtn}
                  aria-label={showConfirmPassword ? "Masquer la confirmation du mot de passe" : "Afficher la confirmation du mot de passe"}
              >
                    {showConfirmPassword ? "👁️" : "🙈"}
                  </button>
                </div>
              </div>

              <div className={Styles.buttonGroupWithMargin}>
                <button type="submit" className={Styles.buttonForm}>
                  Enregistrer
                </button>
                <button
                  type="button"
                  className={`${Styles.buttonForm} ${Styles.buttonFormSecondary}`}
                  onClick={() => {
                    setIsEditing(false);
                    setEditedData(profil);
                    setNewPassword("");
                    setNotification("");
                  }}
                >
                  Annuler
                </button>
              </div>
            </form>
          </>
        )}
      </div>
    );
  }

  // VUE ADMIN - Profil complet avec commentaires
  if (auth.role === "admin") {
    return (
      <div className={Styles.container}>
        <h1>Détails du profil - {profil.pseudo}</h1>

        <div className={Styles.profilInfo}>
          <h2>Informations utilisateur</h2>
          <hr />
          <p>
            <strong>Nom :</strong> {profil.name}
          </p>
          <p>
            <strong>Prénom :</strong> {profil.firstName}
          </p>
          <p>
            <strong>Pseudo :</strong> {profil.pseudo}
          </p>
          <p>
            <strong>Email :</strong> {profil.email}
          </p>
          <p>
            <strong>Rôle :</strong> {profil.role}
          </p>
          <p>
            <strong>Profil vérifié :</strong>{" "}
            {profil.isVerified ? "Oui" : "Non"}
          </p>
          <p>
            <strong>Profil actif :</strong> {profil.isActive ? "Oui" : "Non"}
          </p>
          <p>
            <strong>Abonné newsletter :</strong>{" "}
            {profil.isSubscribe ? "Oui" : "Non"}
          </p>
          <p>
            <strong>Date d'inscription :</strong>{" "}
            {new Date(profil.createdAt).toLocaleDateString("fr-FR")}
          </p>
        </div>

        {/* Section Commentaires */}
        <div className={Styles.commentsSection}>
          <h2>Commentaires postés ({comments.length})</h2>
          <hr />
          {comments.length > 0 ? (
            <table className="table table-striped table-bordered">
              <thead>
                <tr>
                  <th scope="col">Article</th>
                  <th scope="col">Commentaire</th>
                  <th scope="col">Date</th>
                </tr>
              </thead>
              <tbody>
                {comments.map((comment) => (
                  <tr key={comment._id}>
                    <td>{comment.fkArticle?.title || "Article supprimé"}</td>
                    <td>{comment.content}</td>
                    <td>
                      {new Date(comment.createdAt).toLocaleDateString("fr-FR")}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <p>Cet utilisateur n'a pas posté de commentaires</p>
          )}
        </div>

        <div className={Styles.buttonGroup}>
          <button
            className={`${Styles.buttonForm} ${Styles.buttonFormSecondary}`}
            onClick={() => navigate("/dashboard/users")}
          >
            Retour aux utilisateurs
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className={Styles.container}>
      <p>Accès non autorisé</p>
    </div>
  );
};

export default Profil;
