import React, {useEffect} from "react";

const Mentions = () => {
  useEffect(() => {
      window.scrollTo(0, 0)
    }, [])
  return (
    <div className="container my-4 text-start" style={{ maxWidth: '800px', margin: '0 auto', padding: '0 15px' }}>
      <h1>Mentions légales</h1>
      <h2>Basket Mag</h2>
      <p className="text-muted">(Modèle pédagogique – Site non publié)</p>
      <hr />
      
      <h3>1. Présentation du site</h3>
      <p>
        Le présent site, intitulé Basket Mag, est un blog dédié à l’actualité, à
        l’analyse et à la culture autour du basketball professionnel nord-américain (NBA).
        Ce site est réalisé dans un cadre pédagogique, dans le cadre d’une soutenance de passage de titre professionnel.
        Il n’est pas destiné à être mis en ligne officiellement ni à être exploité commercialement.
      </p>
      <hr />
      
      <h3>2. Éditeur du site</h3>
      <p>
        • Nom du site : Basket Mag <br />
        • Éditeur : Magali Boschetti <br />
        • Statut : Particulier <br />
        • Adresse : 10 rue Exemple, 94000 Créteil, France <br />
        • Adresse e-mail : contact@basket-mag.example <br />
        <span className="text-muted" style={{ fontStyle: 'italic' }}>
          (Les informations ci-dessus sont fictives et utilisées uniquement à des fins pédagogiques.)
        </span>
      </p>
      <hr />
      
      <h3>3. Directeur de la publication</h3>
      <p>
        Le directeur de la publication est Magali Boschetti, en qualité d’éditeur du site.
      </p>
      <hr />
      
      <h3>4. Hébergement</h3>
      <p>
        Ce site est une version de démonstration d'un projet de formation. Il est hébergé gratuitement (front : Vercel, API : Render, base de données : MongoDB Atlas). Les logos, maillots et photos d'origine ont été remplacés par des visuels créés pour la démo, et tous les textes ont été réécrits.
      </p>
      <hr />
      
      <h3>5. Propriété intellectuelle</h3>
      <p>
        La structure générale du site ainsi que les articles rédigés sont la propriété de l’éditeur.
        Toute reproduction, modification ou adaptation, totale ou partielle, des éléments du site est interdite sans autorisation préalable de l’éditeur.
      </p>
      <hr />
      
      <h3>6. Responsabilité</h3>
      <p>
        Les informations diffusées sur Basket Mag sont fournies à titre informatif uniquement.
        L’éditeur s’efforce d’assurer l’exactitude et la mise à jour des informations publiées mais ne saurait être tenu responsable des omissions ou carences.
      </p>
      <hr />
      
      <h3>7. Données personnelles</h3>
      <p>
        Dans le cadre de ce projet pédagogique, aucune donnée personnelle n’est collectée, traitée ou exploitée.
        Le site ne comporte ni formulaire de contact actif, ni newsletter, ni système de suivi statistique réel.
      </p>
      <hr />
      
      <h3>8. Affiliation / non affiliation à la NBA</h3>
      <p>
        Le site Basket Mag est indépendant et n’est ni affilié, ni approuvé, ni sponsorisé par la NBA, ses franchises ou leurs ayants droit respectifs.
        Toutes les marques, noms d’équipes et logos éventuellement mentionnés le sont uniquement à des fins d’information et restent la propriété de leurs détenteurs respectifs.
      </p>
      <hr />
      
      <h3>9. Droit applicable</h3>
      <p>
        Les présentes mentions légales sont soumises au droit français.
      </p>
    </div>
  );
};

export default Mentions;