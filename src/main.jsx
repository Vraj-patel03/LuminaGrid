import React from "react";
import { createRoot } from "react-dom/client";
import App from "../public-website/App.jsx";
import CompanyPage from "../public-website/CompanyPage.jsx";
import InsightsPage from "../public-website/InsightsPage.jsx";
import ProductCataloguePage from "../public-website/ProductCataloguePage.jsx";
import ProductDetailsPage from "../public-website/ProductDetailsPage.jsx";
import ProjectsPage from "../public-website/ProjectsPage.jsx";
import AdminPanel from "../web-admin/AdminPanel.jsx";
import StaffPanel from "../staff-panel/StaffPanel.jsx";
import LoginPage from "../shared-ui/LoginPage.jsx";
import ProtectedPanel from "../shared-ui/ProtectedPanel.jsx";
import "./index.css";
import "./website.css";

const path = window.location.pathname.replace(/\/+$/, "") || "/";
const productDetailMatch = path.match(/^\/products\/([\w-]+)$/);
let page = <App />;
let pageTitle = "LuminaGrid — LED Display Solutions";

if (path === "/products") {
  page = <ProductCataloguePage />;
  pageTitle = "LED Display Catalogue — LuminaGrid";
} else if (productDetailMatch) {
  page = <ProductDetailsPage slug={productDetailMatch[1]} />;
  pageTitle = "LED Display Product — LuminaGrid";
} else if (path === "/company") {
  page = <CompanyPage />;
  pageTitle = "Company — LuminaGrid";
} else if (path === "/projects") {
  page = <ProjectsPage />;
  pageTitle = "Projects — LuminaGrid";
} else if (path === "/insights") {
  page = <InsightsPage />;
  pageTitle = "Insights — LuminaGrid";
} else if (path === "/login") {
  page = <LoginPage />;
  pageTitle = "Sign in — LuminaGrid";
} else if (path === "/web-admin") {
  page = <ProtectedPanel role="admin" component={AdminPanel} />;
  pageTitle = "Admin Panel — LuminaGrid";
} else if (path === "/staff-panel") {
  page = <ProtectedPanel role="staff" component={StaffPanel} />;
  pageTitle = "Staff Panel — LuminaGrid";
}

document.title = pageTitle;

createRoot(document.getElementById("root")).render(<React.StrictMode>{page}</React.StrictMode>);
