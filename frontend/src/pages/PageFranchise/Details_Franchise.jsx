import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router";
import axios from "axios";
import Styles from "./FranchisesPage.module.css";
import URL from "../../utils/consts/Urls";

import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

const Details_Franchise = () => {
  // Récupération de l'ID depuis l'URL
  const { id } = useParams();
  const navigate = useNavigate();

  // États pour la gestion des données de l'API
  const [franchiseData, setFranchiseData] = useState(null);
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchDetails = async () => {
      try {
        setLoading(true);

        // Appel route pour les infos franchises
        const resFranchise = await axios.get(`${URL.GET_FRANCHISE_BY_ID}/${id}`);
        setFranchiseData(resFranchise.data);

        // Appel articles de la franchise
        const resArticles = await axios.get(`${URL.GET_FRANCHISE_BY_ID}/get/${id}`);
        
        if (resArticles.data && resArticles.data.length > 0 && resArticles.data[0].articles) {
          setArticles(resArticles.data[0].articles);
        } else {
          setArticles([]);
        }

      } catch (err) {
        setError(err.message);
        console.error("Erreur lors du chargement des détails de la franchise:", err);
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchDetails();
    }
  }, [id]);

  if (loading)
    return (
      <div className="franchise-loading text-center py-5" role="status">Chargement...</div>
    );

  if (error)
    return (
      <div className="franchise-error text-center py-5 text-danger" role="alert">
        <p style={{ color: "red"}}> Erreur : {error}</p>
      </div>
    );

  if (!franchiseData)
    return (
      <div className="franchise-error text-center py-5" role="alert">
        Aucune franchise trouvée.
      </div>
    );

  return (
    <div className="container py-4 text-dark">
      <button
        className="btn btn-outline-secondary mb-4"
        onClick={() => navigate(-1)}
        /* AJOUT ACCESSIBILITÉ : Évite que le lecteur d'écran lise littéralement la flèche "Flèche gauche retour aux franchises" */
        aria-label="Retourner à la page des franchises"
      >
        ← Retour aux franchises
      </button>
      {/* SECTION DU HAUT : Maillots & logo */}
      <section className="row align-items-center g-2 g-md-4 mb-5 text-center flex-nowrap">

        {/* Maillot 1 */}
        <div className={`col-4 ${Styles['jersey-col']}`}>
          <img
            src={`/assets/img/JERSEY/${franchiseData.jersey1}`}
            alt={`Maillot ${franchiseData.franchiseName}`}
            className="img-fluid"
          />
        </div>

        {/* Logo au centre */}
        <div className="col-4 d-flex flex-column align-items-center justify-content-center">
    <img
      src={`/assets/img/LOGO_FRAN/${franchiseData.logo}`}
      alt={`Logo officiel ${franchiseData.franchiseName}`}
      className={`img-fluid ${Styles["logo-center-img"]}`}
    />
  </div>

          {/* Maillot 2 */}
        <div className={`col-4 ${Styles["jersey-col"]}`}>
    <img
      src={`/assets/img/JERSEY/${franchiseData.jersey2}`}
      alt={`Maillot ${franchiseData.franchiseName}`}
      className="img-fluid"
    />
  </div>
</section>

      {/* SECTION DU BAS : Contenu principal, palmares & Actualités */}
      <div className="row gy-5 gx-4 gx-lg-5">
        <main className="col-12 col-lg-9">
          <h1 className="display-4 text-uppercase mb-4 fw-black">
            {franchiseData.franchiseName}
          </h1>
    <span className={`text-muted fw-bold text-uppercase d-block mt-1 mt-md-2 ${Styles['conference-text']}`}>
  Conférence {franchiseData.conference}
</span>

          <div className="p-3 mb-4 rounded">
            <p className={`fw-bold lh-sm m-0 ${Styles['prize-text']}`}>
  {franchiseData.prize || "Aucun titre enregistré"}
</p>
          </div>

<div className={`fs-6 text-justify ${Styles['text-content']}`}>
  <ReactMarkdown remarkPlugins={[remarkGfm]}>
    {franchiseData.franchiseContent}
  </ReactMarkdown>
</div>
        </main>

        <aside className="col-12 col-lg-3">
  <h2 className="sidebar-title h3 pb-2 mb-4 text-uppercase">
    ACTU {franchiseData.franchiseName ? franchiseData.franchiseName.toUpperCase() : ""}
  </h2>
  <div className="d-flex flex-column gap-3">
    {articles.length > 0 ? (
      articles.map((article) => {
        // Force la conversion de l'identifiant en chaîne de caractères pure pour éviter que React Router ou Axios ne transmettent un objet MongoDB masqué
        const articleIdStr = article._id ? article._id.toString() : "";

        return (
                  <button
                    key={article._id}
                    className={`${Styles["customClickableCard"]} p-2 rounded text-start`}
                    onClick={() => {
                      if (articleIdStr) {
                        navigate(`/detail_article/${articleIdStr}`);
                      } else {
                        console.error(
                          "Identifiant de l'article introuvable",
                          article,
                        );
                      }
                    }}
                    /* AJOUT ACCESSIBILITÉ : Donne un intitulé clair au lecteur d'écran lors du focus */
                    aria-label={`Lire l'article : ${article.title}`}
                  >
                    {article.picture && (
                      <div className="news-img-top-wrapper mb-2">
                        <img
                          src={`/assets/img/ARTICLES/${article.picture}`}
                          alt=""
                          className="img-fluid rounded w-100"
                          style={{ objectFit: "cover", maxHeight: "180px" }}
                        />
                      </div>
                    )}
                    <div className="news-text-bottom">
                      <h3 className="h6 text-uppercase m-0 fw-bold text-dark">
                        {article.title}
                      </h3>
                    </div>
                  </button>
                );
              })
            ) : (
              <p className="text-muted fst-italic">
                Aucun article pour le moment.
              </p>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
};

export default Details_Franchise;