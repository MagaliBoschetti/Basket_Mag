import React, {useEffect} from "react";

const Cookie = () => {
  useEffect(() => {
      window.scrollTo(0, 0)
    }, [])
  return (
    <div className="container my-4 text-start" style={{ maxWidth: '800px', margin: '0 auto', padding: '0 15px' }}>
      <h1>Politique des cookies</h1>
      <h2>Basket Mag</h2>
      <p className="text-muted">(Version pédagogique – Site non destiné à une mise en ligne officielle)</p>
      <hr />
      
      <h3>1. Introduction</h3>
      <p>
        La présente politique de cookies a pour objectif d’informer les
        utilisateurs du site Basket Mag de l’utilisation ou non de cookies lors de
        leur navigation, conformément aux dispositions du Règlement Général sur
        la Protection des Données (RGPD) et aux recommandations de la CNIL. Le
        site Basket Mag est réalisé dans un cadre pédagogique, dans le cadre d’une
        soutenance de passage de titre professionnel, et n’a pas vocation à être
        mis en ligne officiellement.
      </p>
      <hr />
      
      <h3>2. Qu’est ce qu’un cookie ?</h3>
      <p>
        Un cookie est un petit fichier texte susceptible d’être déposé sur le
        terminal de l’utilisateur (ordinateur, tablette, smartphone) lors de la
        consultation d’un site internet. Les cookies peuvent avoir différentes
        finalités, notamment : <br />
        • assurer le bon fonctionnement du site ; <br />
        • mesurer l’audience et la performance ; <br />
        • mémoriser les préférences de navigation ; <br />
        • proposer des contenus ou publicités personnalisés.
      </p>
      <hr />
      
      <h3>3. Utilisation des cookies sur Basket Mag</h3>
      <p>
        Dans le cadre de ce projet pédagogique : <br />
        • Aucun cookie de suivi, de mesure d’audience ou publicitaire n’est utilisé.<br />
        • Aucun cookie tiers (réseaux sociaux, vidéos intégrées) n’est déployé.<br />
        Le site fonctionne de manière totalement autonome sans recourir au dépôt de traceurs sur votre équipement.
      </p>
      <hr />
      
      <h3>4. Consentement des utilisateurs</h3>
      <p>
        Conformément à la réglementation en vigueur, lorsque des cookies non
        essentiels sont utilisés, le consentement préalable de l’utilisateur est
        requis. Dans le cas du site Basket Mag, aucun cookie n’étant utilisé, aucun
        bandeau de consentement n’est nécessaire. Cette section est mentionnée à
        titre informatif et pédagogique afin de démontrer la compréhension des
        obligations légales liées à l’utilisation des cookies.
      </p>
      <hr />
      
      <h3>5. Évolution de la politique des cookies</h3>
      <p>
        Si des cookies venaient à être mis en place ultérieurement (par exemple
        pour la mesure d’audience ou des fonctionnalités supplémentaires), cette
        politique de cookies serait mise à jour. Un bandeau d’information et un
        mécanisme de recueil du consentement conforme aux exigences du RGPD et
        de la CNIL seraient alors déployés.
      </p>
      <hr />
      
      <h3>6. Contact</h3>
      <p>
        Pour toute question relative à la présente politique de cookies,
        l’utilisateur peut contacter l’éditeur du site aux coordonnées indiquées
        dans les mentions légales.
      </p>
      <hr />
      
      <h3>7. Droit applicable</h3>
      <p>
        La présente politique de cookies est soumise au droit français et aux
        dispositions du Règlement Général sur la Protection des Données (RGPD).
      </p>
    </div>
  );
};

export default Cookie;