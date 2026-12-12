import React, { useState, useEffect } from "react";
import axios from "axios";
import "./Glossaire.css";
import Basket from "../../assets/img/Pages/glossaire.svg";
import { BASE_URL } from "../../utils/consts/Urls";

const Glossaire = () => {
  const [glossaryData, setGlossaryData] = useState([]);
  const [selectedTerm, setSelectedTerm] = useState(null);

  useEffect(() => {
    const fetchGlossaire = async () => {
      try {
        const response = await axios.get(
          `${BASE_URL}/glossaire/all`,
        );

        // ORDRE ALPHABETIQUE ET CHIFFRE A LA FIN
        const sortedData = response.data.sort((a, b) => {
          const aIsDigit = /\d/.test(a.term.charAt(0)) ? 1 : 0;
          const bIsDigit = /\d/.test(b.term.charAt(0)) ? 1 : 0;
          return aIsDigit !== bIsDigit
            ? aIsDigit - bIsDigit
            : a.term.localeCompare(b.term);
        });
        setGlossaryData(sortedData);
      } catch (error) {
        console.error("Erreur lors du chargement du glossaire :", error);
      }
    };
    fetchGlossaire();
  }, []);

  // Gestion de la fermeture de la modale avec la touche Échap
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setSelectedTerm(null);
      }
    };
    if (selectedTerm) {
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedTerm]);

  const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
  alphabet.push("1.2.3");

  // VERIFIER QU'UNE LETTRE A DES TERMES ET MODIFICATION INDEX SI CA N'EST PAS LE CAS
  const availableLetters = new Set(glossaryData.map((item) => item.letter));

  // Fonction pour vérifier si une lettre a des termes
  const hasTerms = (letter) => availableLetters.has(letter);

  // Fonction pour déterminer la classe CSS
  const getLinkClass = (letter) => {
    return hasTerms(letter) ? "" : "unavailable";
  };

  return (
    <div className="container py-5">
      <h1>Glossaire NBA</h1>
      <img src={Basket} alt="Lettres de l'alphabet et ballon de basket" className="generalImg" />

      {/* INDEX */}
      <nav className="index" aria-label="Index alphabétique">
        <p>
          {alphabet.map((l) => (
            <span key={l} className={`index-letter ${getLinkClass(l)}`}>
              <a
                href={hasTerms(l) ? `#${l}` : undefined}
                onClick={(e) => !hasTerms(l) && e.preventDefault()}
              aria-disabled={!hasTerms(l) ? "true" : undefined}
                tabIndex={!hasTerms(l) ? -1 : 0}
              >
                {l}
              </a>
              {l !== "1.2.3" && <span aria-hidden="true"> – </span>}
            </span>
          ))}
        </p>
      </nav>

      <div className="glossary-grid mt-4">
        {glossaryData.length > 0 ? (
          glossaryData.map((item, index) => {
            // POUR ARRIVER DIRECTEMENT SUR LE PREMIER MOT DE LA LETTRE
            const isFirstOfLetter =
              index === 0 || glossaryData[index - 1].letter !== item.letter;

            return (
              <button
                key={item._id || index}
                id={isFirstOfLetter ? item.letter : null}
                className="glossary-item"
                onClick={() => setSelectedTerm(item)}
              type="button"
                aria-haspopup="dialog"
              >
                {item.term}
              </button>
            );
          })
        ) : (
          <p className="text-center" role="status">
            Chargement des données ou base de données vide...
          </p>
        )}
      </div>

      {/* POP-UP DEFINITION */}
      {selectedTerm && (
        <div className="modal-overlay" onClick={() => setSelectedTerm(null)}>
          <div 
            className="modal-content" 
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
          >
            <h2 id="modal-title" style={{ color: "purple" }}>{selectedTerm.term}</h2>
            <hr />
            <p>{selectedTerm.def}</p>
            <button
              className="btn-close-modal"
              onClick={() => setSelectedTerm(null)}
              autoFocus
            >
              Fermer
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Glossaire;
