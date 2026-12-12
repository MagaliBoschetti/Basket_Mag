// URL de l'API : variable VITE_API_URL (fichier .env), sinon API locale
export const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:8000/api";

const URL = {
  POST_ARTICLE: `${BASE_URL}/articles/add`,
  GET_ARTICLES: `${BASE_URL}/articles/all`,
  GET_BY_ID_ARTICLE: `${BASE_URL}/articles/get`,
  UPDATE_ARTICLE: `${BASE_URL}/articles/update`,
  DELETE_ARTICLE: `${BASE_URL}/articles/delete`,

  POST_USER: `${BASE_URL}/users/register`,
  GET_USERS: `${BASE_URL}/users/all`,
  GET_BY_ID_USER: `${BASE_URL}/users/get`,
  UPDATE_USER: `${BASE_URL}/users/update`,
  DELETE_USER: `${BASE_URL}/users/delete`,

  LIKE_ARTICLE: `${BASE_URL}/articles/like`,

  POST_COMMENT: `${BASE_URL}/comments/add`,
  GET_COMMENTS_BY_USER: `${BASE_URL}/comments`,
  GET_COMMENTS: `${BASE_URL}/comments/all`,
  UPDATE_COMMENT: `${BASE_URL}/comments/update`,
  DELETE_COMMENT: `${BASE_URL}/comments/delete`,

  SIGN: `${BASE_URL}/users/sign`,
  REGISTER: `${BASE_URL}/users/register`,

  GET_FRANCHISES: `${BASE_URL}/franchises/all`,
  GET_FRANCHISE_BY_ID: `${BASE_URL}/franchises`,
  POST_FRANCHISE: `${BASE_URL}/franchises/add`,
  UPDATE_FRANCHISE: `${BASE_URL}/franchises/update`,
  DELETE_FRANCHISE: `${BASE_URL}/franchises/delete`,

  POST_GLOSSARY: `${BASE_URL}/glossaire/add`,
  GET_GLOSSARY: `${BASE_URL}/glossaire/all`,
  GET_BY_ID_GLOSSARY: `${BASE_URL}/glossaire`,
  UPDATE_GLOSSARY: `${BASE_URL}/glossaire/update`,
  DELETE_GLOSSARY: `${BASE_URL}/glossaire/delete`, 
};

export default URL;
