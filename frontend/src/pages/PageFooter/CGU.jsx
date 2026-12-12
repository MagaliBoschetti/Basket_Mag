import React, {useEffect} from 'react'

const Cgu = () => {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])
  return (
    <div className="container my-4 text-start" style={{ maxWidth: '800px', margin: '0 auto', padding: '0 15px' }}>
      <h1>Conditions Générales d'utilisation (CGU)</h1>
      <h2>Basket Mag</h2>
      <p className="text-muted">
        (Version pédagogique – Site non destiné à une mise en ligne officielle)
      </p>
      <hr />

      
      <h3>Article 1 – Objet</h3>
      <p>
        Les présentes Conditions Générales d’Utilisation (ci-après « CGU ») ont pour objet de définir les modalités et conditions d’accès et d’utilisation du site Basket Mag.<br />
        Le site Basket Mag est un blog éditorial consacré à l’actualité et à l’univers du basketball professionnel nord-américain (NBA).<br />
        Ce site est réalisé dans un cadre strictement pédagogique, dans le cadre d’une soutenance de passage de titre professionnel, et n’a pas vocation à être exploité commercialement.
      </p>
      <hr />
      
      <h3>Article 2 – Accès au site</h3>
      <p>
        L’accès au site est libre et gratuit pour tout utilisateur disposant d’un accès à Internet.<br />
        L’éditeur met en œuvre les moyens raisonnables à sa disposition pour assurer un accès de qualité au site, mais ne saurait garantir une disponibilité permanente ou l’absence totale d’erreurs techniques.<br />
        L’éditeur ne peut être tenu responsable de toute interruption du site, quelle qu’en soit la cause.
      </p>
      <hr />
      
      <h3>Article 3 – Acceptation des CGU</h3>
      <p>
        L’utilisation du site Basket Mag implique l’acceptation pleine et entière des présentes CGU par l’utilisateur.<br />
        Les CGU peuvent être modifiées à tout moment afin de s’adapter à l’évolution du site ou de la réglementation. Les utilisateurs sont invités à les consulter régulièrement.
      </p>
      <hr />
      
      <h3>Article 4 – Propriété intellectuelle</h3>
      <p>
        L’ensemble des contenus présents sur le site Basket Mag (textes, articles, structure générale du site) est la propriété exclusive de l’éditeur, sauf mention contraire ou utilisation de contenus libres de droits dans un but pédagogique.<br />
        Toute reproduction, représentation, modification ou adaptation, totale ou partielle, des éléments du site est interdite sans autorisation préalable.<br />
        Les noms de franchises, logos et marques liés à la NBA éventuellement mentionnés restent la propriété exclusive de la National Basketball Association et de leurs ayants droit respectifs.
      </p>
      <hr />
      
      <h3>Article 5 – Liens hypertextes</h3>
      <p>
        Le site Basket Mag peut contenir des liens hypertextes vers des sites tiers.<br />
        L’éditeur ne dispose d’aucun contrôle sur le contenu de ces sites et décline toute responsabilité quant aux informations ou services qu’ils proposent.
      </p>
      <hr />
      
      <h3>Article 8 – Données personnelles</h3>
      <p>
        Dans le cadre de ce projet pédagogique, aucune donnée personnelle n’est collectée ou exploitée.<br />
        Le site ne propose pas de création de compte, de formulaire actif ou de newsletter fonctionnelle.<br />
        Les dispositions relatives à la protection des données personnelles sont détaillées dans la politique de confidentialité associée au site.
      </p>
      <hr />
      
      <h3>Article 9 – Cookies</h3>
      <p>
        Le site Basket Mag n’utilise pas de cookies de suivi ou de mesure d’audience dans le cadre de ce projet pédagogique.<br />
        Si des cookies venaient à être intégrés ultérieurement, une politique de cookies spécifique serait mise en place conformément à la réglementation en vigueur.
      </p>
      <hr />
      
      <h3>Article 10 – Non affiliation à la NBA</h3>
      <p>
        Le site Basket Mag est un projet indépendant.<br />
        Il n’est ni affilié, ni sponsorisé, ni approuvé par la NBA, ses franchises, ou leurs ayants droit respectifs.<br />
        Les marques, noms d’équipes et logos éventuellement mentionnés restent la propriété exclusive de leurs détenteurs.
      </p>
      <hr />
      
      <h3>Article 11 – Droit applicable</h3>
      <p>
        Les présentes Conditions Générales d’Utilisation sont soumises au droit français.<br />
        En cas de litige, et à défaut de résolution amiable, les juridictions françaises seront seules compétentes.
      </p>
    </div>
  )
}

export default Cgu