import React, { useState } from 'react';
import styles from './Footer.module.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const [showPopup, setShowPopup] = useState(false);
  const [popupMessage, setPopupMessage] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Simumation locale de réussite
    setPopupMessage(`Succès ! \n\n Votre message a bien été envoyé !\n\nNom: ${formData.name}\nEmail: ${formData.email}\nMessage: ${formData.message}`);
    
    // Reset du formulaire
    setFormData({ name: '', email: '', message: '' });
    setShowPopup(true);
  };

  return (
    <div className={styles.container}>
      <h1>Contact</h1>
      
      <div className={styles.emailSection}>
        <h2>Une question ?</h2>
        <p>Vous pouvez nous écrire directement à :</p>
        <a href="mailto:contact@basket-mag.example" className={styles.emailLink}>
          contact@basket-mag.example
        </a>
      </div>

      <hr className={styles.divider} />

      <form onSubmit={handleSubmit} className={styles.formContainer}>
        <div className={styles.formGroupRow}>
          <label htmlFor="name">Nom</label>
          <input
            type="text"
            id="name"
            name="name"
            className={styles.inputForm}
            value={formData.name}
            onChange={handleChange}
            required
            placeholder="Votre nom"
          />
        </div>

        <div className={styles.formGroupRow}>
          <label htmlFor="email">Adresse e-mail</label>
          <input
            type="email"
            id="email"
            name="email"
            className={styles.inputForm}
            value={formData.email}
            onChange={handleChange}
            required
            placeholder="votre@email.com"
          />
        </div>

        <div className={styles.formGroupRow}>
          <label htmlFor="message">Message</label>
          <textarea
            id="message"
            name="message"
            className={styles.textareaForm}
            value={formData.message}
            onChange={handleChange}
            required
            placeholder="Votre message ici..."
          />
        </div>

        <button type="submit" className={styles.buttonForm}>
          Envoyer
        </button>
      </form>

      {/* POP-UP DE CONFIRMATION */}
      {showPopup && (
        <div className={styles.popupOverlay} onClick={() => setShowPopup(false)}>
          <div 
            className={styles.popupContent} 
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="popup-contact-title"
          >
            <h3 id="popup-contact-title">Notification</h3>
            {/* Gestion des retours à la ligne du message */}
            <p style={{ whiteSpace: 'pre-line', marginTop: '15px' }}>{popupMessage}</p>
            <button 
              className={styles.btnClosePopup} 
              onClick={() => setShowPopup(false)}
            >
              Fermer
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Contact;