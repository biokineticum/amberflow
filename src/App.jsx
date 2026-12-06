import { Route, Routes } from "react-router-dom";
import Layout from "./components/Layout.jsx";
import { ConsentProvider } from "./consent/ConsentProvider.jsx";
import { LanguageProvider } from "./i18n/LanguageContext.jsx";
import AboutPage from "./pages/AboutPage.jsx";
import ArtworkPage from "./pages/ArtworkPage.jsx";
import ContactPage from "./pages/ContactPage.jsx";
import GalleryPage from "./pages/GalleryPage.jsx";
import HomePage from "./pages/HomePage.jsx";
import NotFoundPage from "./pages/NotFoundPage.jsx";
import PolicyPage from "./pages/PolicyPage.jsx";

function pageRoutes() {
  return [
    <Route key="home" index element={<HomePage />} />,
    <Route key="works" path="prace" element={<GalleryPage />} />,
    <Route key="work" path="prace/:slug" element={<ArtworkPage />} />,
    <Route key="about" path="o-artystce" element={<AboutPage />} />,
    <Route key="contact" path="kontakt" element={<ContactPage />} />,
    <Route key="shipping" path="wysylka" element={<PolicyPage page="shipping" />} />,
    <Route key="returns" path="zwroty" element={<PolicyPage page="returns" />} />,
    <Route key="privacy" path="polityka-prywatnosci" element={<PolicyPage page="privacy" />} />,
    <Route key="missing" path="*" element={<NotFoundPage />} />,
  ];
}

export default function App() {
  return (
    <LanguageProvider>
      <ConsentProvider>
        <Routes>
          <Route path="en" element={<Layout />}>
            {pageRoutes()}
          </Route>
          <Route element={<Layout />}>
            {pageRoutes()}
          </Route>
        </Routes>
      </ConsentProvider>
    </LanguageProvider>
  );
}
