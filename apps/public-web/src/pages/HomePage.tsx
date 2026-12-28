import { Hero } from "../components/Hero";
import { KeyFigures } from "../components/KeyFigures";
import { University } from "../components/University";
import { Programs } from "../components/Programs";
import { Admissions } from "../components/Admissions";
import { Testimonials } from "../components/Testimonials";
import { CampusLife } from "../components/CampusLife";
import { News } from "../components/News";
import { ApplyBanner } from "../components/ApplyBanner";

export function HomePage() {
  return <>
    <Hero />
    <KeyFigures />
    <University />
    <Programs />
    <Admissions />
    <Testimonials />
    <CampusLife />
    <News />
    <ApplyBanner />
  </>;
}
