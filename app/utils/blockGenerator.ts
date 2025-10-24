// utils/blockGenerator.ts
// export async function generateComponentBlock(
//   componentId: string
// ): Promise<string> {
//   // This would be called server-side or in a build process
//   // For now, we'll use static HTML versions of your components

//   const components = {
//     hero: `
//       <section class="shiba-hero">
//         <!-- Your Hero component HTML -->
//         ${await import("../components/Sections/Hero").then(
//           (comp) =>
//             // This is a placeholder - you'd need to render to string
//             "<div>Hero Component</div>"
//         )}
//       </section>
//     `,
//     about: `
//       <section class="about-section">
//         <!-- Your About component HTML -->
//       </section>
//     `,
//     // Add other components...
//   };

//   return components[componentId] || "<div>Component not found</div>";
// }

// utils/blockGenerator.ts

// Define all possible component IDs
type ComponentId =
  | "hero"
  | "about"
  | "franchise-model"
  | "revenue-streams"
  | "testimonials"
  | "faq"
  | "cta";

export async function generateComponentBlock(
  componentId: ComponentId
): Promise<string> {
  const components: Record<ComponentId, string> = {
    hero: `
      <section class="shiba-hero">
        <!-- Your Hero component HTML -->
        ${await import("../components/Sections/Hero").then(
          (comp) =>
            // This is a placeholder - you'd need to render to string
            "<div>Hero Component</div>"
        )}
      </section>
    `,
    about: `
      <section class="about-section">
        <!-- Your About component HTML -->
      </section>
    `,
    "franchise-model": `
      <section class="franchise-section">
        <!-- Franchise Model component HTML -->
      </section>
    `,
    "revenue-streams": `
      <section class="revenue-section">
        <!-- Revenue Streams component HTML -->
      </section>
    `,
    testimonials: `
      <section class="testimonials-section">
        <!-- Testimonials component HTML -->
      </section>
    `,
    faq: `
      <section class="faq-section">
        <!-- FAQ component HTML -->
      </section>
    `,
    cta: `
      <section class="cta-section">
        <!-- CTA component HTML -->
      </section>
    `,
  };

  return components[componentId] || "<div>Component not found</div>";
}
