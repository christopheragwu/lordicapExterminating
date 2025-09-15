import { Routes, Route } from "react-router-dom";

import HomePage from "../pages/HomePage";
import OurServicesPage from "../pages/OurServicesPage";
import AboutPage from "../pages/AboutPage";
import ContactUsPage from "../pages/ContactUsPage";
import GetMyQuotePage from "../pages/GetMyQuotePage";

const AppRoutes = () => {
  return (
    <>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/services" element={<OurServicesPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactUsPage />} />
        <Route path="/quote" element={<GetMyQuotePage />} />
      </Routes>
    </>
  );
};

export default AppRoutes;
