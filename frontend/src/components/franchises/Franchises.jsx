import React, { useState, useEffect } from "react";
import { Link } from "react-router";
import axios from "axios";
import "./Franchises.css";
import URL from "../../utils/consts/Urls";

const Franchises = () => {
  const [franchises, setFranchises] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchFranchises = async () => {
      try {
        setLoading(true);
        const { data } = await axios.get(URL.GET_FRANCHISES);
        console.log("Franchises reçues:", data);
        setFranchises(data);
      } catch (err) {
        setError(err.message);
        console.error("Erreur lors du chargement des franchises:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchFranchises();
  }, []);

  // Séparation des équipes selon les conférences
  const westTeams = franchises.filter((team) => team.conference === "Ouest");
  const eastTeams = franchises.filter((team) => team.conference === "Est");

  if (loading)
    return (
      <div className="container py-5" role="status">
        <p>Chargement des franchises...</p>
      </div>
    );
  if (error)
    return (
      <div className="container py-5" role="alert">
        <p>Erreur: {error}</p>
      </div>
    );

  return (
    <div className="container py-5">
      <h1 className="franchise-title mb-5">Franchises NBA</h1>

      <div className="row justify-content-center align-items-stretch">
        {/* COLONNE OUEST */}
        <section className="col-12 col-md-5 px-4 d-flex flex-column align-items-center" aria-labelledby="title-west">
          <h2 id="title-west" className="conference-title-west mb-4">Conférence Ouest</h2>
          <div className="team-grid">
            {westTeams.map((team) => (
              <div key={team._id} className="team-card">
                <Link
                  to={`/franchises/${team._id}`}
                  className="text-decoration-none d-flex flex-column align-items-center w-100"
              aria-label={`Consulter la franchise ${team.franchiseName}`}
                >
                  <img
                    src={`/assets/img/LOGO_FRAN/${team.logo}`}
                    alt=""
                    className="team-logo img-hover-shadow shadow-sm"
                  />
                  <p className="team-name" aria-hidden="true">{team.franchiseName}</p>
                </Link>
              </div>
            ))}
          </div>
        </section>

        {/* COLONNE SÉPARATEUR (Trait vertical) */}
        <div className="col-auto d-none d-md-flex align-items-stretch justify-content-center" aria-hidden="true">
        <div className="divider"></div>
      </div>

        {/* COLONNE EST */}
        <section className="col-12 col-md-5 px-4 d-flex flex-column align-items-center" aria-labelledby="title-east">
        <h2 id="title-east" className="conference-title-east mb-4">Conférence Est</h2>
          <div className="team-grid">
            {eastTeams.map((team) => (
              <div key={team._id} className="team-card">
                <Link
                  to={`/franchises/${team._id}`}
                  className="text-decoration-none d-flex flex-column align-items-center w-100"
              aria-label={`Consulter la franchise ${team.franchiseName}`}
                >
                  <img
                    src={`/assets/img/LOGO_FRAN/${team.logo}`}
                    alt=""
                    className="team-logo img-hover-shadow shadow-sm"
                  />
                  <p className="team-name" aria-hidden="true">{team.franchiseName}</p>
                </Link>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default Franchises;
