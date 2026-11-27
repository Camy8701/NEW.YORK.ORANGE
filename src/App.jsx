import React from "react";
import { Navigation, Footer } from "./components";
import Motion from "./Motion";
import { Home } from "./pages/Home";
import { Property } from "./pages/Property";
import { Suites } from "./pages/Suites";
import { Team } from "./pages/Team";
import { Contact } from "./pages/Contact";
import { TypeSystem, NotFound } from "./pages/Utility";
export default function App() {
  const path = location.pathname.replace(/\/$/, "") || "/";
  const routes = {
    "/": Home,
    "/about-the-property": Property,
    "/suite-types": Suites,
    "/team": Team,
    "/contact": Contact,
  };
  if (path === "/type-system") return <TypeSystem />;
  const Page = routes[path] || NotFound;
  return (
    <>
      <Navigation />
      <main>
        <Page />
      </main>
      <Footer />
      <Motion />
    </>
  );
}
