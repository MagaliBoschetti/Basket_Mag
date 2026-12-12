import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router";
import Styles from "./Article.module.css";
import DeleteArticle from "./DeleteArticle";
import URL from "../../utils/consts/Urls";

const Articles = () => {
  const [articles, setArticles] = useState([]);
  const [DeletePopup, setDeletePopup] = useState(false);
  const [selectedArticle, setSelectedArticle] = useState(null);

  useEffect(() => {
    const fetchArticles = async () => {
      try {
        const { data } = await axios.get(URL.GET_ARTICLES);
        setArticles(data);
      } catch (error) {
        console.log(error.message);
      }
    };

    fetchArticles();
  }, []);

  const handleDeleteClick = (article) => {
    setSelectedArticle(article);
    setDeletePopup(true);
  };

  const handleDeleteConfirm = () => {
    // Rafraîchir la liste
    const fetchArticles = async () => {
      try {
        const { data } = await axios.get(URL.GET_ARTICLES);
        setArticles(data);
      } catch (error) {
        console.log(error.message);
      }
    };
    fetchArticles();
    setDeletePopup(false);
    setSelectedArticle(null);
  };

  return (
    <div className="table-responsive">
      <h1>Articles</h1>
      <Link to="/dashboard/postArticle" className={Styles.linkForm}>
        <i className="bi bi-vector-pen me-2" />
        Nouvel article
      </Link>

      {/* TABLEAUX ARTICLES */}
      <table className="table table-striped table-bordered">
        <thead>
          <tr>
            <th>Titre</th>
          </tr>
        </thead>
        <tbody>
          {articles.map((article) => (
            <tr key={article._id}>
              <td>{article.title}</td>
              <td className="d-flex justify-content-center gap-2">
                <Link
                  to={`/detail_article/${article._id}`}
                  className="btn btn-success me-2 justify-content-center"
                  aria-label="Détails article"
                  title="Détails article"
                >
                  <i className="bi bi-eye" />
                </Link>
                <Link
                  to={`/dashboard/updateArticle/${article._id}`}
                  className="btn btn-info me-2"
                  aria-label="Modifier article"
                  title="Modifier article"
                >
                  <i className="bi bi-pencil" />
                </Link>
                <button
                  onClick={() => handleDeleteClick(article)}
                  className="btn btn-danger me-2"
                  aria-label="Supprimer article"
                  title="Supprimer article"
                >
                  <i className="bi bi-trash" />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* POP-UP SUPPRESSION */}
      {DeletePopup && selectedArticle && (
        <DeleteArticle
          articleId={selectedArticle._id}
          articleTitle={selectedArticle.title}
          onDelete={handleDeleteConfirm}
          onClose={() => setDeletePopup(false)}
        />
      )}
    </div>
  );
};

export default Articles;
