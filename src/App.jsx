import React from "react";
import { Navigation, Footer } from "./components";
import Motion from "./Motion";
import { Home } from "./pages/Home";
import { Property } from "./pages/Property";
import { Suites } from "./pages/Suites";
import { Team } from "./pages/Team";
import { Contact } from "./pages/Contact";
import { TypeSystem, NotFound } from "./pages/Utility";
export default function App({
  pathname = globalThis.location?.pathname || "/",
}) {
  const path = pathname.replace(/\/$/, "") || "/";
  const routes = {
    "/": Home,
    "/about-the-property": Property,
    "/suite-types": Suites,
    "/team": Team,
    "/contact": Contact,
  };
  if (path === "/type-system")
    return (
      <>
        <Navigation pathname={path} />
        <TypeSystem />
      </>
    );
  const Page = routes[path] || NotFound;
  return (
    <>
      <Navigation pathname={path} />
      <main>
        <Page />
      </main>
      <Footer />
      <Motion />
    </>
  );
}
