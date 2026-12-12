import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router";
import Styles from "./Franchise.module.css";
import DeleteFranchise from "./DeleteFranchise";
import URL from "../../utils/consts/Urls";

const Franchises = () => {
  const [franchises, setFranchises] = useState([]);
  const [DeletePopup, setDeletePopup] = useState(false);
  const [selectedFranchise, setSelectedFranchise] = useState(null);

  useEffect(() => {
    const fetchFranchises = async () => {
      try {
        const { data } = await axios.get(URL.GET_FRANCHISES);
        console.log("📊 Franchises chargées:", data);
        setFranchises(data);
      } catch (error) {
        console.log(error.message);
      }
    };

    fetchFranchises();
  }, []);

  const handleDeleteClick = (franchise) => {
    setSelectedFranchise(franchise);
    setDeletePopup(true);
  };

  const handleDeleteConfirm = () => {
    // Rafraîchir la liste
    const fetchFranchises = async () => {
      try {
        const { data } = await axios.get(URL.GET_FRANCHISES);
        setFranchises(data);
      } catch (error) {
        console.log(error.message);
      }
    };
    fetchFranchises();
    setDeletePopup(false);
    setSelectedFranchise(null);
  };

  // SÉPARER ET TRIER LES FRANCHISES
  const eastFranchises = franchises
    .filter((f) => f.conference === "Est")
    .sort((a, b) => a.franchiseName.localeCompare(b.franchiseName));

  const westFranchises = franchises
    .filter((f) => f.conference === "Ouest")
    .sort((a, b) => a.franchiseName.localeCompare(b.franchiseName));

  console.log("🏀 Est:", eastFranchises);
  console.log("🏀 Ouest:", westFranchises);
  console.log("Total franchises:", franchises.length);
  console.log("⚠️ Valeurs uniques de conference:", [
    ...new Set(franchises.map((f) => f.conference)),
  ]);
  if (franchises.length > 0) {
    console.log("📋 Première franchise:", franchises[0]);
  }

  // COMPOSANT POUR AFFICHER UN TABLEAU
  const TableauFranchises = ({ title, franchisesList }) => (
    <div className="mt-5">
      <h2 style={{ color: "#1a1a1a", marginBottom: "20px" }}>🏀 {title}</h2>
      <table className="table table-striped table-bordered">
        <thead>
          <tr>
            <th>Nom</th>
            <th>Conférence</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {franchisesList.map((franchise) => (
            <tr key={franchise._id}>
              <td>{franchise.franchiseName}</td>
              <td>{franchise.conference}</td>
              <td className="d-flex justify-content-center gap-2">
                <Link
                  to={`/franchises/${franchise._id}`}
                  className="btn btn-success me-2 justify-content-center"
                  aria-label="Détails franchise"
                  title="Détails franchise"
                >
                  <i className="bi bi-eye" />
                </Link>
                <Link
                  to={`/dashboard/updateFranchise/${franchise._id}`}
                  className="btn btn-info me-2"
                  aria-label="Modifier franchise"
                  title="Modifier franchise"
                >
                  <i className="bi bi-pencil" />
                </Link>
                <button
                  onClick={() => handleDeleteClick(franchise)}
                  className="btn btn-danger me-2"
                  aria-label="Supprimer franchise"
                  title="Supprimer franchise"
                >
                  <i className="bi bi-trash" />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

  return (
    <div className="table-responsive">
      <h1>Franchises</h1>
      <Link to="/dashboard/postFranchise" className={Styles.linkForm}>
        <i className="bi bi-vector-pen me-2" />
        Nouvelle franchise
      </Link>

      {/* TABLEAU CONFÉRENCE EST */}
      <TableauFranchises
        title="Conférence Est"
        franchisesList={eastFranchises}
      />

      {/* TABLEAU CONFÉRENCE OUEST */}
      <TableauFranchises
        title="Conférence Ouest"
        franchisesList={westFranchises}
      />

      {/* POP-UP SUPPRESSION */}
      {DeletePopup && selectedFranchise && (
        <DeleteFranchise
          franchiseId={selectedFranchise._id}
          franchiseName={selectedFranchise.franchiseName}
          onDelete={handleDeleteConfirm}
          onClose={() => {
            setDeletePopup(false);
            setSelectedFranchise(null);
          }}
        />
      )}
    </div>
  );
};

export default Franchises;
