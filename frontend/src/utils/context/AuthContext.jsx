import { createContext, useEffect, useState, useRef, useCallback } from "react";
import { useNavigate } from "react-router";

//POUR COMMUNIQUER AVEC L API
import axios from "axios";
import URL from "../consts/Urls";

// Créer un context
const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  // Etat pour suivre l'authentification
  const [isLoading, setIsLoading] = useState(false);

  //Etat pour stocker les infos de l'utilisateur connecté
  const [auth, setAuth] = useState(null);

  // Stockage timer inactivité
  const activityTimerRef = useRef(null);

  //Navigate
  const navigate = useNavigate();

  //FONCTION DECONNEXION
  const logout = useCallback(() => {
    // Annulation du timer d'inactivité pour éviter qu'il tourne dans le vide
    if (activityTimerRef.current) clearTimeout(activityTimerRef.current);
    // Réinitialise l'état auth
    setAuth(null);
    // Supprime les informations de l'user du localStorage
    localStorage.removeItem("auth");
    localStorage.removeItem("access_token");
    // Redirection sur la page d'accueil
    navigate("/");
  }, [navigate]);

  // VERIFICATION DE LA SESSION
  const isLoggedIn = useCallback(async () => {
    setIsLoading(true);
    try {
      // Récupére les données de l'utilisateur depuis le localStorage
      const authData = localStorage.getItem("auth");

      // Met à jour l'état de l'utilisateur avec les données récupérées
      setAuth(authData ? JSON.parse(authData) : null);
    } catch (error) {
      console.log(error.message);
    } finally {
      setIsLoading(false);
    }
  }, []);

  // TIMER CONNEXION
  // Surveillance de l'inactivité (30 minutes) dès que l'utilisateur est connecté
  useEffect(() => {
    // Si l'utilisateur n'est pas connecté, on ne surveille rien
    if (!auth) return;

    const TIMEOUT_IN_MS = 30 * 60 * 1000; // 30 minutes en millisecondes

    const resetTimer = () => {
      // Annulation du compte à rebours précédent
      if (activityTimerRef.current) clearTimeout(activityTimerRef.current);

      // Relance d'un nouveau compte à rebours de 30 minutes
      activityTimerRef.current = setTimeout(() => {
        alert("Votre session a expiré après 30 minutes d'inactivité.");
        logout();
      }, TIMEOUT_IN_MS);
    };

    // Liste des événements considérés comme une activité
    const events = [
      "mousedown",
      "mousemove",
      "keypress",
      "scroll",
      "touchstart",
    ];

    // Initialisation du premier timer
    resetTimer();

    // Écoute des mouvements de l'utilisateur
    events.forEach((event) => window.addEventListener(event, resetTimer));

    // Déconnexion à la fermeture de la page
    const handleBeforeUnload = () => {
    localStorage.removeItem("auth");
    localStorage.removeItem("access_token");
  };
  window.addEventListener("beforeunload", handleBeforeUnload);

    // Nettoyage des écouteurs et du timer si le composant se démonte ou si l'utilisateur change
    return () => {
      if (activityTimerRef.current) clearTimeout(activityTimerRef.current);
      events.forEach((event) => window.removeEventListener(event, resetTimer));
      window.removeEventListener("beforeunload", handleBeforeUnload)
    };
  }, [auth, logout]); // Se réactive dès que l'état 'auth' change

  //FONCTION SIGN
  const sign = useCallback(async (dataForm) => {
    // Active l'indicateur de chargement
    setIsLoading(true);
    try {
      // Envoi un POST à l'API avec les données du formulaire
      const { data } = await axios.post(URL.SIGN, dataForm);
      // Sauvegarde des données de l'utilisateur dans le localStorage pour les conserver
      localStorage.setItem("auth", JSON.stringify(data));
      // Sauvegarde du token
      localStorage.setItem("access_token", data.token);
      // Met à jour le state auth avec les données de l'user
      setAuth(data);
      return data;
    } finally {
      // Désactivation indicateur de chargement car le processus est terminé
      setIsLoading(false);
    }
  }, []);

  //FONCTION INSCRIPTION
  const register = useCallback(async (dataForm) => {
    setIsLoading(true);
    try {
      const { data } = await axios.post(URL.REGISTER, dataForm);
      console.log("Success d'inscription");
      return data;
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    isLoggedIn();
  }, [isLoggedIn]);

  return (
    <AuthContext.Provider
      value={{ isLoading, auth, sign, register, isLoggedIn, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export { AuthContext };
