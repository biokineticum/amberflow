import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Analytics } from "@vercel/analytics/react";
import Layout from "./components/Layout.jsx";
import HomePage from "./pages/HomePage.jsx";
import GalleryPage from "./pages/GalleryPage.jsx";
import ArtworkPage from "./pages/ArtworkPage.jsx";
import AboutPage from "./pages/AboutPage.jsx";
import ContactPage from "./pages/ContactPage.jsx";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="prace" element={<GalleryPage />} />
          <Route path="prace/:slug" element={<ArtworkPage />} />
          <Route path="o-artystce" element={<AboutPage />} />
          <Route path="kontakt" element={<ContactPage />} />
          <Route path="*" element={<ArtworkPage />} />
        </Route>
      </Routes>
      <Analytics />
    </BrowserRouter>
  );
}
