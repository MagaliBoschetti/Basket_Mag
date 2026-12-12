import React, { useEffect, useRef, useState } from "react";
import { useSearchParams, useNavigate } from "react-router";
import axios from "axios"; // Assurez-vous d'avoir axios d'installé
import Styles from "./Auth.module.css";
import { BASE_URL } from "../../utils/consts/Urls";

const VerifyEmail = () => {
  const [searchParams] = useSearchParams();
  const [status, setStatus] = useState("Vérification en cours...");
  const navigate = useNavigate();
  const hasCalledAPI = useRef(false); // Flag pour empêcher le double appel

  useEffect(() => {
    const token = searchParams.get("token");
    if(!token) {
      setTimeout(() => setStatus("Token introuvable dans l'URL."), 0);
      return;
    }

    // Si l'API a déjà été appelé dans ce cycle on stoppe tout
    if (hasCalledAPI.current) return;
    hasCalledAPI.current = true;
    const verifyUserEmail = async () => {
      try {
        // Appel de la route backend
        await axios.get(`${BASE_URL}/users/verify?token=${token}`);
        setStatus("Votre adresse email a été validée avec succès ! 🎉");
        
        // Redirection vers la page de connexion après 3 secondes
        setTimeout(() => {
          navigate("/sign");
        }, 3000);
      } catch (error) {
        setStatus(error.response?.data || "Une erreur est survenue lors de la validation.");
      }
    };

    verifyUserEmail();
  }, [searchParams, navigate]);

  return (
    <div className={Styles.container}>
      <h1>Vérification du compte</h1>
      <div className={Styles.popupContent} style={{ margin: "20px auto" }}>
        <p>{status}</p>
      </div>
    </div>
  );
};

export default VerifyEmail;