import React from 'react'
import { Link } from 'react-router'

const Nothing = () => {
  return (
    <div style={{ textAlign: 'center', paddingTop: '5rem' }}>
        <h1>Nothing Here ! 🏀</h1>
        <p>Cette page n'existe pas.</p>
        
        {/* 2. Correction ici : L majuscule pour Link */}
        <Link to='/' style={{ color: 'purple', textDecoration: 'underline' }}>
          Retour à l'accueil
        </Link>
    </div>
  )
}

export default Nothing