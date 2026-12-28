import { Outlet } from "react-router-dom";
import { SiteFooter } from "../components/SiteFooter";
import { SiteHeader } from "../components/SiteHeader";

export function SiteLayout() {
  return <>
    <a href="#main" className="skip-link">Aller au contenu principal</a>
    <SiteHeader />
    <main id="main"><Outlet /></main>
    <SiteFooter />
  </>;
}
