import { lazy, Suspense, useEffect } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import { Cursor } from "./components/Cursor";
import { Nav } from "./components/Nav";
import { Curtain } from "./components/Curtain";
import { exhibitByPath } from "./content/exhibits";
import Landing from "./experiences/Landing";

const FamilyTree = lazy(() => import("./experiences/FamilyTree"));
const UnderTheHood = lazy(() => import("./experiences/UnderTheHood"));
const FollowTheCode = lazy(() => import("./experiences/FollowTheCode"));
const WhyChain = lazy(() => import("./experiences/WhyChain"));

export default function App() {
  const loc = useLocation();
  const ex = exhibitByPath[loc.pathname];

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [loc.pathname]);

  return (
    <>
      <Cursor />
      <Nav />
      <Curtain
        key={loc.pathname}
        title={ex ? ex.title : "How is this even made?"}
        colors={ex ? [ex.bg, "#171717", ex.bg] : ["#FF4D36", "#F3D84B", "#6748D7"]}
      />
      <Suspense fallback={<div className="min-h-screen bg-ink" />}>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/family-tree" element={<FamilyTree />} />
          <Route path="/under-the-hood" element={<UnderTheHood />} />
          <Route path="/follow-the-code" element={<FollowTheCode />} />
          <Route path="/why" element={<WhyChain />} />
          <Route path="*" element={<Landing />} />
        </Routes>
      </Suspense>
    </>
  );
}
