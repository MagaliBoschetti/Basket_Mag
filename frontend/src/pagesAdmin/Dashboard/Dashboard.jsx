import React, { useEffect, useState } from "react";
import axios from "axios";
import URL from "../../utils/consts/Urls";

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
  const fetchStats = async () => {
    setLoading(true);
    setError(null);

    const token = localStorage.getItem("access_token");
    const authHeaders = token ? { Authorization: `Bearer ${token}` } : {};

    const results = await Promise.allSettled([
      axios.get(URL.GET_USERS, { headers: authHeaders }),
      axios.get(URL.GET_ARTICLES),
      axios.get(URL.GET_FRANCHISES),
      axios.get(URL.GET_COMMENTS, { headers: authHeaders }),
      axios.get(URL.GET_GLOSSARY)
    ]);

    const [usersR, articlesR,franchisesR, commentsR, glossaryR] = results;

    // Log lisible
    console.log("users:", usersR.status, usersR.status === "rejected" ? usersR.reason?.response : usersR.value?.status);
    console.log("articles:", articlesR.status, articlesR.status === "rejected" ? articlesR.reason?.response : articlesR.value?.status);
    console.log("franchises:", franchisesR.status, franchisesR.status === "rejected" ? franchisesR.reason?.response : franchisesR.value?.status);
    console.log("comments:", commentsR.status, commentsR.status === "rejected" ? commentsR.reason?.response : commentsR.value?.status);
    console.log("glossaire:", glossaryR.status, glossaryR.status === "rejected" ? glossaryR.reason?.response : glossaryR.value?.status);

    // Si une requête a échoué : message précis
    const rejected = results.find(r => r.status === "rejected");
    if (rejected) {
      const err = rejected.reason;
      const errorMsg =
        err.response?.data?.message ||
        err.response?.data?.error ||
        `${err.response?.status} ${err.response?.statusText}` ||
        err.message ||
        "Erreur inconnue";

      setError(`Erreur lors du chargement des statistiques: ${errorMsg}`);
      setLoading(false);
      return;
    }

    const users = usersR.value.data;
    const articles = articlesR.value.data;
    const franchises = franchisesR.value.data;
    const comments = commentsR.value.data;
    const glossary = glossaryR.value.data;

    setStats({
      totalUsers: Array.isArray(users) ? users.length : 0,
      totalUserRole: Array.isArray(users) ? users.filter(u => u.role === "user").length : 0,
      totalVerified: Array.isArray(users) ? users.filter(u => u.isVerified).length : 0,
      totalActive: Array.isArray(users) ? users.filter(u => u.isActive).length : 0,
      totalSubscribed: Array.isArray(users) ? users.filter(u => u.isSubscribe).length : 0,
      totalArticles: Array.isArray(articles) ? articles.length : 0,
      totalFranchises: Array.isArray(franchises) ? franchises.length : 0,
      totalComments: Array.isArray(comments) ? comments.length : 0,
      totalGlossary: Array.isArray(glossary) ? glossary.length : 0,
    });

    setLoading(false);
  };

  fetchStats();
}, []);


  if (loading) return <p>Chargement...</p>;
  if (error) return <p style={{ color: "red" }}>{error}</p>;

  return (
    <div>
      <h1>Dashboard</h1>

      <table className="table table-striped table-bordered">
        <thead>
          <tr>
            <th>Statistique</th>
            <th>Nombre</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Total membres inscrits</td>
            <td>{stats.totalUsers}</td>
          </tr>
          <tr>
            <td>Membres (rôle user)</td>
            <td>{stats.totalUserRole}</td>
          </tr>
          <tr>
            <td>Profils vérifiés</td>
            <td>{stats.totalVerified}</td>
          </tr>
          <tr>
            <td>Profils actifs</td>
            <td>{stats.totalActive}</td>
          </tr>
          <tr>
            <td>Abonnés newsletter</td>
            <td>{stats.totalSubscribed}</td>
          </tr>
          <tr>
            <td>Articles publiés</td>
            <td>{stats.totalArticles}</td>
          </tr>
          <tr>
            <td>Franchises</td>
            <td>{stats.totalFranchises}</td>
          </tr>
          <tr>
            <td>Commentaires</td>
            <td>{stats.totalComments}</td>
          </tr>
          <tr>
            <td>Glossaire</td>
            <td>{stats.totalGlossary}</td>
          </tr>

        </tbody>
      </table>
    </div>
  );
};

export default Dashboard;
