import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router";
import Styles from "./Glossaire.module.css";
import URL from "../../utils/consts/Urls";

const Glossaries = () => {
  const [glossaries, setGlossaries] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchGlossaries = async () => {
      try {
        const { data } = await axios.get(URL.GET_GLOSSARY);
        const sortedData = data.sort((a, b) => a.term.localeCompare(b.term));
        setGlossaries(sortedData);
      } catch (error) {
        console.error("Erreur lors de la récupération du glossaire:", error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchGlossaries();
  }, []);

  if (loading) return <p className="text-center mt-4">Chargement du glossaire...</p>;

  return (
    <div className={Styles.container}>
      <h1 className="text-center fw-bold" style={{ color: "#08060d" }}>
        Gestion du Glossaire
      </h1>

      <Link to="/dashboard/postGlossary" className={Styles.linkForm}>
        <i className="bi bi-plus-circle me-2" />
        Ajouter un terme
      </Link>

      <table className="table table-striped mt-4">
        <thead>
          <tr>
            <th>Lettre</th>
            <th>Terme</th>
            <th>Définition</th>
            <th className="text-center">Actions</th>
          </tr>
        </thead>
        <tbody>
          {glossaries.map((item) => (
            <tr key={item._id}>
              <td style={{ color: "purple", fontWeight: "bold" }}>{item.letter}</td>
              <td className="fw-bold">{item.term}</td>
              <td>{item.def}</td>
              <td>
                <div className="d-flex justify-content-center gap-2">
                  <Link
                    to={`/dashboard/updateGlossary/${item._id}`}
                    className="btn btn-info me-2"
                    title="Modifier"
                  >
                    <i className="bi bi-pencil" />
                  </Link>
                  <Link
                    to={`/dashboard/deleteGlossary/${item._id}`}
                    className="btn btn-danger me-2"
                    title="Supprimer"
                  >
                    <i className="bi bi-trash" />
                  </Link>
                </div>
              </td>
            </tr>
          ))}
          {glossaries.length === 0 && (
            <tr>
              <td colSpan="4" className="text-center py-4">
                Aucun terme disponible dans le glossaire.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default Glossaries;