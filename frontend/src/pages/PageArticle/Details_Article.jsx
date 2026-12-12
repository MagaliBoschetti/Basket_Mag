import React, { useState, useEffect, useContext, useCallback } from "react";
import { useParams, useNavigate } from "react-router";
import { AuthContext } from "../../utils/context/AuthContext";
import axios from "axios";
import URL from "../../utils/consts/Urls";
import CommentForm from "./CommentForm";

import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

import Styles from "./DetailsArticle.module.css";

const Details_Article = () => {
  // Permet de récupérer le paramétre id issu de l'URL pour afficher les données voulues
  const { id_article } = useParams();
  const navigate = useNavigate(); // Initialisation pour la redirection
  const { auth } = useContext(AuthContext); // Récupération de l'état de connexion

  const [article, setArticle] = useState({});

  const [deletePopup, setDeletePopup] = useState({
    isOpen: false,
    id_comment: null,
  });
  const [editPopup, setEditPopup] = useState({
    isOpen: false,
    id_comment: null,
    content: "",
  });

  const fetchArticles = useCallback(async () => {
    try {
      const { data } = await axios.get(
        URL.GET_BY_ID_ARTICLE + "/" + `${id_article}`,
      );
      if (data && data.length > 0) {
        setArticle(data[0]);
      }
    } catch (error) {
      console.log(error.message);
    }
  }, [id_article]);

  //LIKER UN ARTICLE

  const handleLike = async () => {
    if (!auth) {
      // Redirection si le user n'est pas connecté
      navigate("/sign");
      return;
    }

    try {
      const token = localStorage.getItem("access_token");
      const config = { headers: { Authorization: `Bearer ${token}` } };

      await axios.post(`${URL.LIKE_ARTICLE}/${id_article}`, {}, config);

      // Mise à jour des données de l'article pour mettre à jour le compteur et l'état visuel du cœur
      fetchArticles();
    } catch (error) {
      console.error("Erreur lors de l'action de like :", error.message);
    }
  };

  // SUPPRIMER UN COMMENTAIRE
  const confirmDeleteComment = async () => {
    try {
      const token = localStorage.getItem("access_token");
      const config = { headers: { Authorization: `Bearer ${token}` } };

      await axios.delete(
        `${URL.DELETE_COMMENT}/${deletePopup.id_comment}`,
        config,
      );

      fetchArticles();
      setDeletePopup({ isOpen: false, id_comment: null }); // Ferme la popup
    } catch (error) {
      console.error("Erreur lors de la suppression :", error.message);
    }
  };

  // MODIFIER UN COMMENTAIRE
  const confirmEditComment = async () => {
    if (!editPopup.content || editPopup.content.trim() === "") return;

    try {
      const token = localStorage.getItem("access_token");
      const config = { headers: { Authorization: `Bearer ${token}` } };

      await axios.put(
        `${URL.UPDATE_COMMENT}/${editPopup.id_comment}`,
        { content: editPopup.content },
        config,
      );

      fetchArticles();
      setEditPopup({ isOpen: false, id_comment: null, content: "" });
    } catch (error) {
      console.error("Erreur lors de la modification :", error.message);
    }
  };

  useEffect(() => {
    //eslint-disable-next-line react-hooks/set-state-in-effect
    fetchArticles();
  }, [fetchArticles]);

  // Vérification si le user a déjà liké
  const hasLiked =
    Array.isArray(article.likes) &&
    auth &&
    article.likes.includes(String(auth?._id || auth?.id));

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-12 col-md-10 col-lg-8">
          <h1>{article.title}</h1>

          <div className="my-2">
            <p className={Styles.franchise_legend}>
              {Array.isArray(article.franchise) &&
              article.franchise.length > 0 ? (
                <>
                  {article.franchise.length > 1 ? "Franchises" : "Franchise"} :{" "}
                  {article.franchise
                    .map(
                      (f) => f.franchiseName || f.name || "Franchise sans nom",
                    )
                    .join(", ")}
                </>
              ) : (
                <span>Aucune franchise sélectionnée pour cet article</span>
              )}
            </p>
          </div>
          <img
            src={`/assets/img/ARTICLES/${article.picture}`}
            className="img-fluid my-4 rounded mx-auto d-block"
            alt={article.title}
          />

          <h2 className={Styles.resume_detail}>{article.resume}</h2>
          <div className="my-4">
            <ReactMarkdown remarkPlugins={[remarkGfm]}>
              {article.content}
            </ReactMarkdown>
          </div>

          {/* BUTTON ET COMPTEUR*/}
          <div className="d-flex align-items-center my-4 gap-2">
            {auth ? (
              <button
                className="btn btn-outline-secondary d-flex align-items-center gap-1"
                onClick={handleLike}
              >
                <span
                  style={{
                    color: hasLiked ? "purple" : "inherit",
                    fontSize: "1.1rem",
                  }}
                >
                  {hasLiked ? "♥" : "♡"}
                </span>
                J'aime
              </button>
            ) : (
              <button
                className="btn btn-outline-secondary d-flex align-items-center gap-1"
                onClick={() => navigate("/sign")}
              >
                🤍 Connectez-vous pour aimer
              </button>
            )}
            <span className="text-muted fw-bold">
              {Array.isArray(article.likes)
                ? article.likes.length
                : article.likes || 0}{" "}
              {Array.isArray(article.likes) && article.likes.length > 1
                ? "mentions J'aime"
                : "mention J'aime"}
            </span>
          </div>
          <hr />

          <div className={Styles.commentsSection}>
            <h3>Commentaires</h3>

            {/* CONDITION D'AUTHENTIFICATION */}
            {auth ? (
              // Si l'utilisateur est connecté, on affiche le formulaire
              <CommentForm
                id_article={id_article}
                onCommentPosted={fetchArticles}
              />
            ) : (
              // Sinon, on affiche le bouton de redirection vers la page login
              <div className="my-3">
                <button
                  className={Styles.buttonForm}
                  onClick={() => navigate("/sign")}
                >
                  Connectez-vous pour laisser un commentaire
                </button>
              </div>
            )}
            {article.comments && article.comments.length > 0 ? (
              article.comments.map((comment, index) => {
                // RECUPERATION ID AUTEUR ET VERIFICATION USER CONNECTE
                const commentAuthorId = comment.fkUser?._id || comment.fkUser;
                const currentUserId = auth?._id || auth?.id;
                const isMe =
                  commentAuthorId &&
                  currentUserId &&
                  String(commentAuthorId).trim() ===
                    String(currentUserId).trim();

                return (
                  <div key={index} className="card mb-2 p-3 bg-light">
                    <div className="d-flex justify-content-between align-items-start">
                      <div className="d-flex flex-column">
                        <span
                          className="fw-bold text-purple"
                          style={{ color: "purple", fontSize: "0.9rem" }}
                        >
                          {/* AFFICHAGE PSEUDO */}
                          {comment.fkUser?.pseudo
                            ? `@${comment.fkUser.pseudo}${isMe ? " (Vous)" : ""}`
                            : "@Utilisateur anonyme"}
                        </span>
                        <p className="mb-0 mt-1">{comment.content}</p>
                      </div>

                      {/* BOUTONS SUPPRESSION ET MODIFICATION COMMENTAIRE */}
                      {isMe && (
                        <div className="ms-2 d-flex gap-2">
                          <button
                            className="btn btn-sm btn-outline-secondary py-0"
                            style={{ fontSize: "0.8rem" }}
                            onClick={() =>
                              setEditPopup({
                                isOpen: true,
                                id_comment: comment._id,
                                content: comment.content,
                              })
                            }
                          >
                            ✏️
                          </button>
                          <button
                            className="btn btn-sm btn-outline-danger py-0"
                            style={{ fontSize: "0.8rem" }}
                            onClick={() =>
                              setDeletePopup({
                                isOpen: true,
                                id_comment: comment._id,
                              })
                            }
                          >
                            🗑️
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })
            ) : (
              <p className="text-muted">Aucun commentaire pour cet article.</p>
            )}
          </div>
        </div>
      </div>
      {/* --- POPUP DE SUPPRESSION --- */}
      {deletePopup.isOpen && (
        <div className={Styles.popupOverlay}>
          <div
            className={Styles.popupContent}
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="modal-delete-title"
            aria-describedby="modal-delete-desc"
          >
            <h3>Supprimer le commentaire</h3>
            <p>
              Voulez-vous vraiment supprimer ce commentaire ? Cette action est
              irréversible.
            </p>
            <div className={Styles.actionsContainer}>
              <button
                className={Styles.buttonForm}
                onClick={confirmDeleteComment}
              >
                Confirmer la suppression
              </button>
              <button
                className={Styles.btnClosePopup}
                style={{ backgroundColor: "#6c757d", marginTop: "5px" }}
                onClick={() =>
                  setDeletePopup({ isOpen: false, id_comment: null })
                }
              >
                Annuler
              </button>
            </div>
          </div>
        </div>
      )}

      {/* --- POPUP DE MODIFICATION --- */}
      {editPopup.isOpen && (
        <div className={Styles.popupOverlay}>
          <div
            className={Styles.popupContent}
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-edit-title"
          >
            <h3>Modifier votre commentaire</h3>
            <textarea
              className="form-control my-3"
              rows="3"
              value={editPopup.content}
              onChange={(e) =>
                setEditPopup({ ...editPopup, content: e.target.value })
              }
            />
            <div className={Styles.actionsContainer}>
              <button
                className={Styles.buttonForm}
                onClick={confirmEditComment}
              >
                Enregistrer les modifications
              </button>
              <button
                className={Styles.btnClosePopup}
                style={{ backgroundColor: "#6c757d", marginTop: "5px" }}
                onClick={() =>
                  setEditPopup({ isOpen: false, id_comment: null, content: "" })
                }
              >
                Annuler
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Details_Article;
