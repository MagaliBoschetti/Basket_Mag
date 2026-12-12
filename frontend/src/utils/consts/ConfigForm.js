export const FIELD_ARTICLE = [
  {
    name: "title",
    type: "text",
    id: "title",
    label: "TITRE",
    placeholder: "Titre article",
  },
  {
    name: "picture",
    type: "text",
    id: "picture",
    label: "IMAGE",
    placeholder: "Image article",
  },
  {
    name: "resume",
    type: "text",
    id: "resume",
    label: "RÉSUMÉ",
    placeholder: "Résumé article",
  },
  {
    name: "content",
    type: "text",
    id: "content",
    label: "CONTENU",
    placeholder: "Contenu article",
  },
];
export const FIELD_FRANCHISE = [
  {
    name: "franchiseName",
    type: "text",
    id: "franchiseName",
    label: "NOM",
    placeholder: "Nom de la franchise",
  },
  {
    name: "conference",
    type: "text",
    id: "conference",
    label: "CONFÉRENCE",
    placeholder: "EST ou OUEST",
  },
  {
    name: "logo",
    type: "text",
    id: "logo",
    label: "LOGO",
    placeholder: "Nom du fichier logo (ex: Boston_Celtics.webp)",
  },
  {
    name: "jersey1",
    type: "text",
    id: "jersey1",
    label: "MAILLOT 1",
    placeholder: "Nom du fichier maillot 1",
  },
  {
    name: "jersey2",
    type: "text",
    id: "jersey2",
    label: "MAILLOT 2",
    placeholder: "Nom du fichier maillot 2",
  },
  {
    name: "prize",
    type: "text",
    id: "prize",
    label: "PALMARÈS",
    placeholder: "Champion NBA = X, Champion Division = Y...",
  },
  {
    name: "franchiseContent",
    type: "text",
    id: "franchiseContent",
    label: "CONTENU",
    placeholder: "Description de la franchise",
  },
];
export const FIELD_SIGN = [
  {
    name: "email",
    type: "text",
    id: "email",
    label: "EMAIL",
    placeholder: "Votre email...",
  },
  {
    name: "password",
    type: "text",
    id: "password",
    label: "MOT DE PASSE",
    placeholder: "Votre mot de passe...",
  },
];
export const FIELD_REGISTER = [
  {
    name: "name",
    type: "text",
    id: "name",
    label: "NOM",
    placeholder: "Votre nom...",
  },
  {
    name: "firstName",
    type: "text",
    id: "firstName",
    label: "PRÉNOM",
    placeholder: "Votre prénom...",
  },
  {
    name: "pseudo",
    type: "text",
    id: "pseudo",
    label: "PSEUDO",
    placeholder: "Votre pseudo...",
  },
  {
    name: "email",
    type: "text",
    id: "email",
    label: "EMAIL",
    placeholder: "Votre email...",
  },
  {
    name: "password",
    type: "text",
    id: "password",
    label: "MOT DE PASSE",
    placeholder: "12 caractères min. + 1 caractère spécial (ex: @, !, #...)",
  },
  {
    id: "confirmPassword",
    name: "confirmPassword",
    type: "password",
    label: "Confirmez le mot de passe",
    placeholder: "Répétez votre mot de passe",
  },
];
export const FIELD_USER = [
  {
    name: "name",
    type: "text",
    id: "name",
    label: "NOM",
    placeholder: "Votre nom...",
  },
  {
    name: "firstName",
    type: "text",
    id: "firstName",
    label: "PRÉNOM",
    placeholder: "Votre prénom...",
  },
  {
    name: "pseudo",
    type: "text",
    id: "pseudo",
    label: "PSEUDO",
    placeholder: "Votre pseudo...",
  },
  {
    name: "email",
    type: "text",
    id: "email",
    label: "EMAIL",
    placeholder: "Votre email...",
  },
  {
    name: "password",
    type: "text",
    id: "password",
    label: "MOT DE PASSE",
    placeholder: "Votre mot de passe...",
  },
  {
    name: "role",
    type: "select",
    id: "role",
    label: "ROLE UTILISATEUR",
    options: [
      { value: "user", label: "User" },
      { value: "admin", label: "Admin" },
    ],
  },
  {
    name: "isVerified",
    type: "checkbox",
    id: "isVerified",
    label: "PROFIL VÉRIFIÉ",
  },
  {
    name: "isActive",
    type: "checkbox",
    id: "isActive",
    label: "PROFIL ACTIF",
  },
  {
    name: "isSubscribe",
    type: "checkbox",
    id: "isSubscribe",
    label: "NEWSLETTER",
  },
];
export const FIELD_GLOSSARY = [
  {
    name: "term",
    type: "text",
    id: "term",
    label: "TERME",
    placeholder: "Ex: Redux, Composant, Hook...",
  },
  {
    name: "def",
    type: "textarea", // Type personnalisé pour afficher un textarea
    id: "def",
    label: "DÉFINITION",
    placeholder: "Entrez la définition du terme...",
  },
];
