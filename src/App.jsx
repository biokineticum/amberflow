import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Analytics } from "@vercel/analytics/react";
import Layout from "./components/Layout.jsx";
import { LanguageProvider } from "./i18n/LanguageContext.jsx";
import HomePage from "./pages/HomePage.jsx";
import GalleryPage from "./pages/GalleryPage.jsx";
import ArtworkPage from "./pages/ArtworkPage.jsx";
import AboutPage from "./pages/AboutPage.jsx";
import ContactPage from "./pages/ContactPage.jsx";
import NotFoundPage from "./pages/NotFoundPage.jsx";

function pageRoutes() {
  return [
    <Route key="home" index element={<HomePage />} />,
    <Route key="works" path="prace" element={<GalleryPage />} />,
    <Route key="work" path="prace/:slug" element={<ArtworkPage />} />,
    <Route key="about" path="o-artystce" element={<AboutPage />} />,
    <Route key="contact" path="kontakt" element={<ContactPage />} />,
    <Route key="missing" path="*" element={<NotFoundPage />} />,
  ];
}

export default function App() {
  return (
    <BrowserRouter>
      <LanguageProvider>
        <Routes>
          <Route path="en" element={<Layout />}>
            {pageRoutes()}
          </Route>
          <Route element={<Layout />}>
            {pageRoutes()}
          </Route>
        </Routes>
        <Analytics />
      </LanguageProvider>
    </BrowserRouter>
  );
}
