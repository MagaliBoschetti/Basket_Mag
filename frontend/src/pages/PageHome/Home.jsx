import React, { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router";
import Styles from "./Home.module.css";
import URL from "../../utils/consts/Urls";
import "../../components/franchises/Franchises.css";

const ARTICLES_PER_PAGE = 5;

const Home = () => {
  const [articles, setArticles] = useState([]);
  const [franchises, setFranchises] = useState([]);

  // State pour gérer le nombre d'articles visibles
  const [visibleArticle, setVisibleArticle] = useState(ARTICLES_PER_PAGE)

  useEffect(() => {
    const fetchArticles = async () => {
      try {
        const { data } = await axios.get(URL.GET_ARTICLES);
        const sortedArticles = data.sort((a, b) => {
          return new Date(b.createdAt) - new Date(a.createdAt);
        });
        setArticles(sortedArticles);
      } catch (error) {
        console.error(
          "Erreur lors de la récupération des articles:",
          error.message,
        );
      }
    };
    fetchArticles();
  }, []);

  useEffect(() => {
    const fetchFranchises = async () => {
      try {
        const { data } = await axios.get(URL.GET_FRANCHISES);
        setFranchises(data);
      } catch (error) {
        console.error(
          "Erreur lors de la récupération des franchises:",
          error.message,
        );
      }
    };
    fetchFranchises();
  }, []);

  //   EQUIPES PAR CONFERENCES POUR LE ASIDE
  // EQUIPES PAR CONFERENCES POUR LE ASIDE
  const westTeams = franchises.filter((team) => team.conference === "Ouest");
  const eastTeams = franchises.filter((team) => team.conference === "Est");

  // Découpe pour ne prendre que les articles à afficher
  const visibleArticles = articles.slice(0, visibleArticle);

  // Fonction pour charger plus d'article
  const handleLoadMore = () => {
    setVisibleArticle((prevCount) => prevCount + ARTICLES_PER_PAGE);
  };

  return (
    <div className="container py-5">
    <div style={{ display: "flex", alignItems: "flex-start", gap: "24px" }}>
        {/* DERNIERES ACTUS */}
        <div className="col-12 col-lg-8">
          <h2 className="mb-4 d-flex align-items-center fw-bold">
            <span
                className={`badge bg-danger rounded-circle me-2 ${Styles.live_badge}`}
              style={{
                width: "12px",
                height: "12px",
                padding: 0,
                display: "inline-block",
              }}
              aria-hidden="true"
            ></span>
            <span className="visually-hidden">En direct : </span>
            LIVE LES DERNIÈRES ACTUS
          </h2>

          <section className={Styles.block_card}>
            {visibleArticles.map((article, index) => (
              <div className={Styles.card} key={index}>
                <Link
                  to={{ pathname: `/detail_article/${article._id}` }}
                  className={`${Styles.responsive_card_link} text-decoration-none text-dark`}
                >
                  <div className={Styles.img_container}>
                    <img
                      src={`/assets/img/ARTICLES/${article.picture}`}
                      className={Styles.card_img}
                      alt={article.title}
                    />
                  </div>

                  <div className={Styles.block_card_text_block}>
                    <h5 className="fw-bold text-uppercase">{article.title}</h5>
                    <p className="text-muted small mb-2">
                      <span className="visually-hidden">Publié le </span>
                      {new Date(article.createdAt).toLocaleDateString("fr-FR")}
                    </p>
                    <p className={Styles.resume_text}>{article.resume}</p>
                  </div>
                </Link>
              </div>
            ))}
          </section>

          {/* Affichage conditionnel du bouton "Voir les autres articles" */}
          {visibleArticle < articles.length && (
            <div className="text-center mt-4">
              <button 
                className={`btn fw-bold text-uppercase px-4 py-2 ${Styles.load_more_btn}`}
                onClick={handleLoadMore}
              >
                Voir les autres articles
              </button>
            </div>
          )}
        </div>

        {/* ASIDE FRANCHISES */}
        <aside 
        className="d-none d-lg-block" 
        style={{ flex: "0 0 32%", position: "sticky", top: "120px" }}
      >
          <h2 className="mb-4 fw-bold text-uppercase text-center">
            FRANCHISES
          </h2>

          <div className="row g-0">
            {/* CONFÉRENCE OUEST */}
            <div className="col-6 border-end">
              <h6
                className="conference-title-west fw-bold mb-3 text-center"
                style={{ fontSize: "0.8rem" }}
              >
                OUEST
              </h6>
              <div className={Styles.aside_team}>
                {westTeams.map((team) => (
                  <div key={team._id} className="team-card">
                    <Link
                      to={`/franchises/${team._id}`}
                      className="text-decoration-none"aria-label={`Voir la franchise ${team.franchiseName}`}
                    >
                      <img
                        src={`/assets/img/LOGO_FRAN/${team.logo}`}
                        alt={team.franchiseName}
                        className="team-logo img-hover-shadow"
                        style={{ width: "35px", height: "35px" }}
                      />
                    </Link>
                  </div>
                ))}
              </div>
            </div>

            {/* CONFÉRENCE EST */}
            <div className="col-6">
              <h6
                className="conference-title-east fw-bold mb-3 text-center"
                style={{ fontSize: "0.8rem" }}
              >
                EST
              </h6>
              <div className={Styles.aside_team}>
                {eastTeams.map((team) => (
                  <div key={team._id} className="team-card">
                    <Link
                      to={`/franchises/${team._id}`}
                      className="text-decoration-none"aria-label={`Voir la franchise ${team.franchiseName}`}
                    >
                      <img
                        src={`/assets/img/LOGO_FRAN/${team.logo}`}
                        alt={team.franchiseName}
                        className="team-logo img-hover-shadow"
                        style={{ width: "35px", height: "35px" }}
                      />
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default Home;
