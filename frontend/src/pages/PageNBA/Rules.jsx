import React from "react";
import RulesNBA from "../../assets/img/Pages/regles.svg";
import Ground from "../../assets/img/Pages/terrain.svg";

import Styles from "./Nba.module.css";

const Rules = () => {
  return (
    <div className="container py-5">
      <h1 className="mb-4 text-center text-md-start">
        Comprendre les règles NBA
      </h1>

      <div className="row mb-5">
        <div className="col-12">
          <img
            src={RulesNBA}
            alt="Bannière : comprendre le basket"
            className={`${Styles.generalImg} img-fluid w-100 mb-4 rounded shadow-sm`}
          />

          <h2 className="mt-4 mb-3">
            <span aria-hidden="true">📏</span> Le terrain NBA et le format d’un match
          </h2>
          <div className="row align-items-center">
            <div className="col-lg-6 mb-3 mb-lg-0">
              <img
                src={Ground}
                alt="Schéma du terrain de basket NBA avec la raquette, la ligne à 3 points et le rond central"
                className={`${Styles.ground} img-fluid w-100 rounded`}
              />
            </div>
            <div className="col-lg-6">
              <p>
                Un match NBA se joue sur un terrain de 28,65 m de long sur 15,24
                m de large. Le panier est à 3,05 m de hauteur, et la ligne à 3
                points est située à 7,24 m du cercle (6,70 m dans les coins).
              </p>
              <ul className="list-unstyled mt-2">
                <li>
                  • <strong>Durée :</strong> 4 quart-temps de 12 minutes (48
                  minutes au total).
                </li>
                <li>
                  • <strong>Pause :</strong> 15 minutes à la mi-temps, courtes
                  interruptions entre chaque quart-temps.
                </li>
                <li>
                  • <strong>Prolongation :</strong> 5 minutes si égalité à la
                  fin du temps réglementaire.
                </li>
              </ul>
              <div className="alert alert-info mt-3" role="alert">
                <span aria-hidden="true">🧭 </span> À noter : Les règles du basket NBA diffèrent sensiblement des
                règles FIBA pratiquées en Europe.
              </div>
            </div>
          </div>
        </div>
      </div>

      <hr className="my-5" />

      <section className="mb-5">
        <h2 className="mb-4">
          <span aria-hidden="true">👥 </span> Joueurs, coach et remplaçants : qui fait quoi ?
        </h2>
        <p>
          Chaque équipe compte 5 joueurs sur le terrain et jusqu’à 18 joueurs
          dans l’effectif (15 actifs par match). Les remplacements sont
          illimités et peuvent être faits lors des arrêts de jeu.
        </p>
        <ul className="list-group list-group-flush mb-4">
          <li className="list-group-item">
            <strong>Coach :</strong> gère les temps morts, stratégies et
            changements.
          </li>
          <li className="list-group-item">
            <strong>Capitaine :</strong> représente l’équipe sur le terrain.
          </li>
        </ul>

        <h2 className="mt-5 mb-4"><span aria-hidden="true">🏀 </span> Comment se déroule le jeu ?</h2>
        <p>
          Le match commence par un entre-deux au centre du terrain. Ensuite,
          l’équipe en attaque doit respecter plusieurs règles clés :
        </p>
        <div className="row">
          <div className="col-md-4 mb-3">
            <div className="card h-100 border-primary">
              <div className="card-body text-center">
                <h5 className="card-title">8 secondes</h5>
                <p className="card-text">Pour franchir la moitié de terrain.</p>
              </div>
            </div>
          </div>
          <div className="col-md-4 mb-3">
            <div className="card h-100 border-primary">
              <div className="card-body text-center">
                <h5 className="card-title">24 secondes</h5>
                <p className="card-text">
                  Pour tirer (remise à zéro si l'arceau est touché).
                </p>
              </div>
            </div>
          </div>
          <div className="col-md-4 mb-3">
            <div className="card h-100 border-primary">
              <div className="card-body text-center">
                <h5 className="card-title">14 secondes</h5>
                <p className="card-text">Après un rebond offensif.</p>
              </div>
            </div>
          </div>
        </div>
        <p>
          Un ballon devient « mort » dès qu’un coup de sifflet retentit ou si le
          ballon sort des limites. Pour qu’un panier soit valable, le ballon
          doit être lâché avant la fin des 24 secondes et passer entièrement à
          travers l’anneau.
        </p>
      </section>

      <hr className="my-5" />

      <section className="mb-5">
        <h2 className="mb-4"><span aria-hidden="true">🚫 </span> Les fautes : attention à la sanction</h2>
        <p>
          Quand une faute est commise sur un joueur en train de tirer, il
          obtient des lancers francs :
        </p>
        <div className="row g-4">
          <div className="col-sm-4">
            <div className="p-3 border bg-light text-center rounded">
              <strong>1 lancer</strong> (Panier réussi +1)
            </div>
          </div>
          <div className="col-sm-4">
            <div className="p-3 border bg-light text-center rounded">
              <strong>2 lancers</strong> (Tir à 2 pts raté)
            </div>
          </div>
          <div className="col-sm-4">
            <div className="p-3 border bg-light text-center rounded">
              <strong>3 lancers</strong> (Tir à 3 pts raté)
            </div>
          </div>
        </div>
        <p className="mt-4">
          <strong>Autre règle à savoir :</strong>
        </p>
        <div className="row">
          <div className="col-12 col-md-6 col-lg-4">
            <div className="p-3 border bg-light text-center rounded">
              <strong>2 lancers</strong> quand l’équipe a commis au moins 5 fautes
              dans le quart-temps, peu importe la situation (que le joueur soit en
              train de shooter ou non).
            </div>
          </div>
        </div>
        <p className="mt-3">
          Un lancer franc se tente sans opposition, à 4,57 m du panier. Chaque
          lancer marqué vaut 1 point.
        </p>
        <p className="mt-4">
          <strong>
            Les fautes NBA sont divisées en plusieurs catégories :
          </strong>
        </p>
        <div className="row g-4">
          <div className="col-md-4">
            <div className="p-3 border bg-light text-center rounded h-100">
              <strong><span aria-hidden="true">🔸</span>Fautes personnelles : </strong>
              <p>
                Contact illégal avec un adversaire, généralement lors d’une
                tentative de défense.
              </p>
            </div>
          </div>
          <div className="col-sm-4">
            <div className="p-3 border bg-light text-center rounded">
              <strong><span aria-hidden="true">🔸</span> Fautes techniques : </strong>
              <p>
                Comportement antisportif : discussions avec l’arbitre, gestes
                excessifs, simulations, etc.
              </p>
            </div>
          </div>
          <div className="col-sm-4">
            <div className="p-3 border bg-light text-center rounded">
              <strong><span aria-hidden="true">🔸</span> Fautes flagrantes : </strong>
              <p>
                Fautes violentes ou dangereuses. Elles peuvent entraîner des
                sanctions immédiates, voire une expulsion directe.
              </p>
            </div>
          </div>
        </div>
        <p className="mt-4">
          <span aria-hidden="true">🟥 </span> <strong>Un joueur est exclu après 6 fautes personnelles.</strong>
        </p>
      </section>

      <hr className="my-5" />

      <section className="mb-5">
        <h2 className="mb-4"><span aria-hidden="true">🔄 </span> Tableau comparatif NBA vs FIBA</h2>

        <div className="table-responsive shadow-sm rounded">
          <table className={`table table-bordered ${Styles.tableNba} mb-0`}>
            <thead>
              <tr>
                <th>Élément</th>
                <th>NBA</th>
                <th>FIBA</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">Durée du match</th>
                <td>4 X 12 minutes</td>
                <td>4 X 10 minutes</td>
              </tr>
              <tr>
                <th scope="row">Taille du terrain</th>
                <td>28,65 X 15,24 m</td>
                <td>28 X 15 m</td>
              </tr>
              <tr>
                <th scope="row">Ligne à 3 points</th>
                <td>7,24 m</td>
                <td>6,75 m</td>
              </tr>
              <tr>
                <th scope="row">Possession</th>
                <td>24 s (14 s rebond off.)</td>
                <td>24 s (14 s également)</td>
              </tr>
              <tr>
                <th scope="row">Défense illégale</th>
                <td>Oui</td>
                <td>Non</td>
              </tr>
              <tr>
                <th scope="row">Goaltending</th>
                <td>Ballon intouchable après contact avec le cercle ou lorsque le ballon est en phase descendante lors d’un shoot</td>
                <td>Ballon intouchable dans la trajectoire descendante</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="bg-light p-4 rounded mb-5">
        <h2 className="mb-4">❓ FAQ – Questions fréquentes</h2>
        <div className="accordion" id="faqAccordion">
          <div className="mb-3">
            <p>
              <strong><span aria-hidden="true">🔹 </span> Combien de temps dure un match NBA ?</strong>
            </p>
            <p>
              Un match dure 48 minutes effectives, mais environ 2h30 avec les
              arrêts de jeu et temps morts.
            </p>
          </div>
          <div className="mb-3">
            <p>
              <strong><span aria-hidden="true">🔹 </span> Pourquoi un panier compte 3 points ?</strong>
            </p>
            <p>
              Tout tir au-delà de 7,24 m rapporte 3 points. En dessous, c'est 2
              points.
            </p>
          </div>
          <div className="mb-3">
            <p>
              <strong><span aria-hidden="true">🔹 </span> Quelle est la règle des 24 secondes ?</strong>
            </p>
            <p>
              Chaque équipe a 24 secondes pour tirer. Si elle ne tente pas un
              tir au panier dans ce délai, la possession est perdue.
            </p>
          </div>
          <div className="mb-3">
            <p>
              <strong>
                <span aria-hidden="true">🔹 </span> Quelle est la différence entre une faute technique et une
                faute personnelle ?
              </strong>
            </p>
            <p>
              La faute personnelle concerne le contact physique avec un
              adversaire. La faute technique est liée à un comportement
              inapproprié.
            </p>
          </div>
          <div className="mb-3">
            <p>
              <strong><span aria-hidden="true">🔹 </span> Combien de fautes avant expulsion ?</strong>
            </p>
            <p>
              6 fautes personnelles pour un joueur entraînent son exclusion du
              match.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Rules;
