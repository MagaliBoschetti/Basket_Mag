import React, { useCallback, useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router";
import Styles from "./User.module.css";
import DeleteUser from "./DeleteUser";
import URL from "../../utils/consts/Urls";

const Users = () => {
  const [users, setUsers] = useState([]);
  const [DeletePopup, setDeletePopup] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // 1. Définition unique de fetchUsers pour être réutilisable
  const fetchUsers = useCallback(async () => {
    try {
      setLoading(true);
      const { data } = await axios.get(URL.GET_USERS, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("access_token")}`,
        },
      });
      setUsers(data);
      setError(null);
    } catch (error) {
      console.error("Erreur:", error.response?.data || error.message);
      setError("Erreur lors du chargement des utilisateurs");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  // SUPPRESSION
  const handleDeleteClick = (user) => {
    setSelectedUser(user);
    setDeletePopup(true);
  };

  const handleDeleteConfirm = () => {
    // Rafraîchir la liste
    fetchUsers();
    setDeletePopup(false);
    setSelectedUser(null);
  };

  // Affichage du chargement ou de l'erreur
  if (loading) return <p>Chargement des utilisateurs...</p>;
  if (error) return <p className="text-danger">{error}</p>;

  return (
    <div className="table-responsive">
      <h1>membres</h1>
      <Link to="/dashboard/postUser" className={Styles.linkForm}>
        <i className="bi bi-vector-pen me-2" />
        Nouveau membre
      </Link>

      {/* TABLEAU MEMBRE */}
      <table className="table table-striped table-bordered">
        <thead>
          <tr>
            <th>NOM</th>
            <th>PRÉNOM</th>
            <th>PSEUDO</th>
            <th>EMAIL</th>
            <th>ROLE</th>
            <th>VERIFIED</th>
            <th>NEWSLETTER</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user._id}>
              <td>{user.name}</td>
              <td>{user.firstName}</td>
              <td>{user.pseudo}</td>
              <td>{user.email}</td>
              <td>{user.role}</td>
              <td>{user.isVerified ? "Oui" : "Non"}</td>
              <td>{user.isSubscribe ? "Oui" : "Non"}</td>
              <td className="d-flex justify-content-center gap-2">
                <Link
                  to={`/dashboard/profil/${user._id}`}
                  className="btn btn-success me-2 justify-content-center"
                  aria-label="Détails membre"
                  title="Détails membre"
                >
                  <i className="bi bi-eye" />
                </Link>
                <Link
                  to={`/dashboard/updateUser/${user._id}`}
                  className="btn btn-info me-2"
                  aria-label="Modifier membre"
                  title="Modifier membre"
                >
                  <i className="bi bi-pencil" />
                </Link>
                <button
                  onClick={() => handleDeleteClick(user)}
                  className="btn btn-danger me-2"
                  aria-label="Supprimer membre"
                  title="Supprimer membre"
                >
                  <i className="bi bi-trash" />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {/* POP-UP SUPPRESSION */}
      {DeletePopup && selectedUser && (
        <DeleteUser
          userId={selectedUser._id}
          userPseudo={selectedUser.pseudo}
          onDelete={handleDeleteConfirm}
          onClose={() => setDeletePopup(false)}
        />
      )}
    </div>
  );
};

export default Users;
