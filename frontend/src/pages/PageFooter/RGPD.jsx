import React, {useEffect} from 'react'

const RGPD = () => {
  useEffect(() => {
      window.scrollTo(0, 0)
    }, [])
  return (
    <div className="container my-4 text-start" style={{ maxWidth: '800px', margin: '0 auto', padding: '0 15px' }}>
      <h1>Politique de confidentialité (RGPD)</h1>
      <h2>Basket Mag</h2>
      <p className="text-muted">(Version pédagogique – Site non destiné à une mise en ligne officielle)</p>
      <hr />
      
      <h3>1. Introduction</h3>
      <p>
        La présente politique de confidentialité a pour objectif d’informer les utilisateurs du site Basket Mag sur la manière dont les données personnelles sont traitées, conformément au Règlement Général sur la Protection des Données (RGPD – Règlement UE 2016/679) et à la législation française en vigueur.<br />
        Le site Basket Mag est un projet réalisé dans un cadre pédagogique, dans le contexte d’une soutenance de passage de titre professionnel. Il n’est pas exploité commercialement et n’est pas publié officiellement.
      </p>
      <hr />
      
      <h3>2. Responsable du traitement</h3>
      <p>
        Le responsable du traitement des données est : <br />
        • Éditeur du site : Magali Boschetti <br />
        • Adresse : 10 rue Exemple, 94000 Créteil, France <br />
        • Adresse e-mail : contact@basket-mag.example <br />
        <span className="text-muted" style={{ fontStyle: 'italic' }}>
          (Données fictives utilisées exclusivement dans un cadre pédagogique.)
        </span>
      </p>
      <hr />
      
      <h3>3. Données personnelles collectées</h3>
      <p>
        Dans le cadre de ce projet pédagogique : <br />
        • ✅ Aucune donnée personnelle n’est collectée <br />
        • ✅ Aucun formulaire actif n’est présent sur le site <br />
        • ✅ Aucun compte utilisateur n’est proposé
      </p>
      <hr />
      
      <h3>8. Droits des utilisateurs</h3>
      <p>
        Conformément à la réglementation, les utilisateurs disposent d’un droit d’accès, de rectification, de suppression, d’opposition et à la portabilité des données. <br />
        Dans le cadre du site Basket Mag, ces droits sont mentionnés à titre pédagogique, aucune donnée personnelle n’étant effectivement collectée.
      </p>
      <hr />
      
      <h3>9. Cookies et traceurs</h3>
      <p>
        Le site Basket Mag n’utilise aucun cookie de suivi ou de mesure d’audience dans le cadre de ce projet pédagogique.<br />
        Aucun cookie publicitaire ou analytique n’est installé lors de la navigation sur le site.<br />
        Si des cookies devaient être mis en place ultérieurement, une information claire et un mécanisme de consentement conforme à la réglementation seraient alors proposés.
      </p>
      <hr />
      
      <h3>10. Sécurité des données</h3>
      <p>
        Même en l’absence de traitement de données personnelles, l’éditeur attache une importance particulière aux bonnes pratiques en matière de sécurité numérique.<br />
        Dans le cadre d’un site actif, toutes les mesures techniques et organisationnelles appropriées seraient mises en œuvre afin de garantir la sécurité et la confidentialité des données.
      </p>
      <hr />
      
      <h3>11. Modification de la politique de confidentialité</h3>
      <p>
        La présente politique de confidentialité peut être modifiée à tout moment afin de refléter des évolutions du projet ou de la réglementation.<br />
        Les utilisateurs sont invités à la consulter régulièrement.
      </p>
      <hr />
      
      <h3>12. Droit applicable</h3>
      <p>
        La présente politique de confidentialité est soumise au droit français et aux dispositions du Règlement Général sur la Protection des Données (RGPD).
      </p>
    </div>
  )
}

export default RGPD