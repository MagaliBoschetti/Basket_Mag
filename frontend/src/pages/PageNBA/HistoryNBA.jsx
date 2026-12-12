import React from "react";
import LogoNBA from "../../assets/img/Pages/histoire.svg";

import Styles from "./Nba.module.css";

const NBA = () => {
  return (
    <div className="container py-5">
      <h1 className="mb-4">Histoire de la NBA</h1> <br />
      <div className="row">
        <div className="col-12">
          <img
            src={LogoNBA}
            alt="Frise chronologique des grandes dates du basket professionnel"
            className={`${Styles.generalImg} img-fluid w-100 mb-4`}
          />

          <p>
            La NBA est la grande ligue professionnelle de basket nord-américaine.
            Elle réunit aujourd'hui 30 équipes, appelées franchises : 29 aux
            États-Unis et une au Canada. Chaque saison, elles se répartissent en
            deux conférences, Est et Ouest, avant de s'affronter en playoffs pour
            le titre.
          </p>

          <h2 className="mt-5">Histoire</h2>

          <h3 className="mt-4">Création et débuts</h3>
          <p>
            Le basket naît en 1891 dans un gymnase du Massachusetts, imaginé par
            le professeur James Naismith pour occuper ses élèves pendant l'hiver.
            Le jeu se répand vite dans les universités, puis des ligues
            professionnelles apparaissent, souvent éphémères.
          </p>
          <p>
            En 1946, des propriétaires de grandes salles de sport lancent la BAA
            (Basketball Association of America) pour remplir leurs arénas les
            soirs sans hockey. Trois ans plus tard, en 1949, la BAA fusionne avec
            sa rivale, la NBL : la NBA est née. Les débuts sont fragiles, et
            plusieurs équipes disparaissent ou déménagent vers de plus grandes
            villes au cours des années 1950.
          </p>

          <h3 className="mt-4">Les grandes dynasties</h3>
          <p>
            Les années 1960 sont dominées par les Boston Celtics, qui enchaînent
            les titres autour de leur pivot Bill Russell. Dans les années 1970,
            une ligue concurrente, l'ABA, attire le public avec un jeu plus
            spectaculaire et une ligne à 3 points. En 1976, la NBA absorbe quatre
            de ses équipes, et adopte le tir à 3 points en 1979.
          </p>
          <p>
            Les années 1980 marquent un tournant : la rivalité entre les Lakers de
            Magic Johnson et les Celtics de Larry Bird relance l'intérêt du public
            et de la télévision. Les années 1990 appartiennent ensuite aux Chicago
            Bulls de Michael Jordan, six fois champions en huit saisons.
          </p>

          <h3 className="mt-4">Une ligue mondiale</h3>
          <p>
            En 1992, la « Dream Team » américaine fait découvrir les stars NBA au
            monde entier lors des Jeux olympiques de Barcelone. Dans les années
            qui suivent, de plus en plus de joueurs étrangers rejoignent la ligue.
            Aujourd'hui, une bonne partie des meilleurs joueurs viennent d'Europe,
            d'Afrique ou du Canada, et la France fait partie des pays les mieux
            représentés.
          </p>

          <h3 className="mt-4">Depuis les années 2000</h3>
          <p>
            Le jeu a beaucoup changé : grâce à l'analyse des statistiques, les
            équipes tirent bien plus souvent à 3 points qu'avant, et les
            joueurs polyvalents sont devenus la norme. La ligue a aussi ajouté de
            nouveaux formats, comme le tournoi de play-in pour les places de
            playoffs et la NBA Cup en début de saison.
          </p>
          <p>
            La NBA compte 30 franchises depuis 2004. Les Celtics (18 titres) et
            les Lakers (17 titres) restent les deux équipes les plus titrées de
            l'histoire.
          </p>
        </div>
      </div>
    </div>
  );
};

export default NBA;
