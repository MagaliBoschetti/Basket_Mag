import { Route, Routes } from "react-router";
import "./App.css";

// TEMPLATES
import Template from "./components/nav-link/templates/Template";
import TemplateAdmin from "./components/nav-link/templates/TemplateAdmin";
import Nothing from "./components/nav-link/Nothing";

// PAGES
import Home from "./pages/PageHome/Home";
import Details_Article from "./pages/PageArticle/Details_Article";
import FranchisesPage from "./pages/PageFranchise/FranchisesPage";
import Details_Franchise from "./pages/PageFranchise/Details_Franchise";
import HistoryNBA from "./pages/PageNBA/HistoryNBA";
import Rules from "./pages/PageNBA/Rules";
import Glossaire from "./pages/PageGlossaire/Glossaire";

//SERVICES
import PublicRoute from "./utils/helpers/PublicRoute";
import PrivateRoute from "./utils/helpers/PrivateRoute";
import PrivateRouteAdmin from "./utils/helpers/PrivateRouteAdmin";

// PAGES "AUTH"
import Login from "./pages/PageAuth/Login";
import Register from "./pages/PageAuth/Register";
import VerifyEmail from "./pages/PageAuth/VerifyEmail";
import ResetPassword from "./pages/PageAuth/ResetPassword";
import ForgotPassword from "./pages/PageAuth/ForgotPassword";

// PAGES USER CONNECTE
import Profil from "./pages/PageAuth/Profil";

//PAGES ADMIN
import Dashboard from "./pagesAdmin/Dashboard/Dashboard";
import Articles from "./pagesAdmin/Article/Articles";
import PostArticle from "./pagesAdmin/Article/PostArticle";
import UpdateArticle from "./pagesAdmin/Article/UpdateArticle";
import DeleteArticle from "./pagesAdmin/Article/DeleteArticle";
import Franchises from "./pagesAdmin/Franchise/Franchises";
import PostFranchise from "./pagesAdmin/Franchise/PostFranchise";
import UpdateFranchise from "./pagesAdmin/Franchise/UpdateFranchise";
import Users from "./pagesAdmin/User/Users";
import PostUser from "./pagesAdmin/User/PostUser";
import UpDateUser from "./pagesAdmin/User/UpDateUser";
import DeleteUser from "./pagesAdmin/User/DeleteUser";
import Glossaries from "./pagesAdmin/Glossaire/Glossaries";
import PostGlossary from "./pagesAdmin/Glossaire/PostGlossary";
import UpdateGlossary from "./pagesAdmin/Glossaire/UpdateGlossary";
import DeleteGlossary from "./pagesAdmin/Glossaire/DeleteGlossary";

// PAGES FOOTER
import Contact from "./pages/PageFooter/Contact";
import Mentions from "./pages/PageFooter/Mentions";
import CGU from "./pages/PageFooter/CGU";
import RGPD from "./pages/PageFooter/RGPD";
import Cookie from "./pages/PageFooter/Cookie";

function App() {
  return (
    <Routes>
      {/* ROUTES CLIENTS */}

      {/* ROUTES HEADER */}
      <Route path="/" element={<Template />}>
        <Route index element={<Home />} />
        <Route path="franchises" element={<FranchisesPage />} />
        <Route path="franchises/:id" element={<Details_Franchise />} />
        <Route path="histoireNBA" element={<HistoryNBA />} />
        <Route path="comprendrebasket" element={<Rules />} />
        <Route path="glossaire" element={<Glossaire />} />

        {/* ROUTES ARTICLE */}
        <Route
          path="detail_article/:id_article"
          element={<Details_Article />}
        />

        {/* ROUTES PUBLIC (Non accessible si connecté) = LOGIN ET REGISTER */}
        <Route element={<PublicRoute />}>
          <Route path="sign" element={<Login />} />
          <Route path="register" element={<Register />} />
          <Route path="forgot-password" element={<ForgotPassword />} />
          <Route path="verify" element={<VerifyEmail />} />
          <Route path="reset-password/:token" element={<ResetPassword />} />
        </Route>

        {/* ROUTES PRIVEES = USER CONNECTE */}
        <Route element={<PrivateRoute />}>
          <Route path="profil" element={<Profil />} />
        </Route>
        
      {/* ROUTES FOOTER */}
      <Route path="contact" element={<Contact />} />
      <Route path="mentionslegales" element={<Mentions />} />
      <Route path="CGU" element={<CGU />} />
      <Route path="RGPD" element={<RGPD />} />
      <Route path="cookies" element={<Cookie />} />
      </Route>
      
      {/* ROUTES PRIVEES ADMIN + DASHBOARD */}
      <Route element={<PrivateRouteAdmin />}>
        <Route path="dashboard" element={<TemplateAdmin />}>
          <Route index element={<Dashboard />} />
          <Route path="articles" element={<Articles />} />
          <Route path="postArticle" element={<PostArticle />} />
          <Route path="updateArticle/:id" element={<UpdateArticle />} />
          <Route path="deleteArticle" element={<DeleteArticle />} />
          <Route path="franchises" element={<Franchises />} />
          <Route path="postFranchise" element={<PostFranchise />} />
          <Route path="updateFranchise/:id" element={<UpdateFranchise />} />
          <Route path="users" element={<Users />} />
          <Route path="profil/:id" element={<Profil />} />
          <Route path="postUser" element={<PostUser />} />
          <Route path="updateUser/:id" element={<UpDateUser />} />
          <Route path="deleteUser" element={<DeleteUser />} />
          <Route path="glossaries" element={<Glossaries />} />
          <Route path="postGlossary" element={<PostGlossary />} />
          <Route path="updateGlossary/:id" element={<UpdateGlossary />} />
          <Route path="deleteGlossary/:id" element={<DeleteGlossary />} />
        </Route>
      </Route>


      {/* Route erreur 404 */}
      <Route path="*" element={<Nothing />} />
    </Routes>
  );
}

export default App;
