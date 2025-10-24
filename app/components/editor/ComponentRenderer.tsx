// components/editor/ComponentRenderer.tsx
"use client";
import { useEffect, useRef } from "react";
import Hero from "../Sections/Hero";
import About from "../Sections/About";
import FranchiseModel from "../Sections/FranchiseModel";
import RevenueStreams from "../Sections/RevenueStreams";
import Testimonials from "../Sections/Testimonials";
import FAQ from "../Sections/FAQ";
import CTA from "../Sections/CTA";

interface ComponentRendererProps {
  componentId: string;
  onRendered?: (html: string) => void;
}

export default function ComponentRenderer({
  componentId,
  onRendered,
}: ComponentRendererProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (ref.current && onRendered) {
      // Get the HTML content after React has rendered
      const html = ref.current.innerHTML;
      onRendered(html);
    }
  }, [onRendered]);

  const renderComponent = () => {
    switch (componentId) {
      case "hero":
        return <Hero />;
      case "about":
        return <About />;
      case "franchise-model":
        return <FranchiseModel />;
      case "revenue-streams":
        return <RevenueStreams />;
      case "testimonials":
        return <Testimonials />;
      case "faq":
        return <FAQ />;
      case "cta":
        return <CTA />;
      default:
        return <div>Component not found</div>;
    }
  };

  return <div ref={ref}>{renderComponent()}</div>;
}
