// "use client";
// import StudioEditor from "@grapesjs/studio-sdk/react";
// import "@grapesjs/studio-sdk/style";
// import rendererReact from "@grapesjs/studio-sdk-plugins/dist/rendererReact";
// import HeroSection from "./Sections/Hero";
// import FAQSection from "./Sections/FAQ";

// // React renderer configuration
// const reactRendererConfig = {
//   components: {
//     HeroSection: {
//       component: HeroSection,
//       props: () => [
//         {
//           type: "text",
//           name: "title",
//           label: "Title",
//           value: "Introducing SHIBA EATS",
//         },
//         {
//           type: "text",
//           name: "subtitle",
//           label: "Subtitle",
//           value: "The Revolution of FOOD DELIVERY 2.0",
//         },
//         {
//           type: "text",
//           name: "launchInfo",
//           label: "Launch Information",
//           value:
//             "We will launch the Application on September 29, 2025 in its first Fully Functional Stage. Secure your position before July 1, 2026 in your market niche. Spaces are limited!",
//         },
//       ],
//     },
//     FAQSection: {
//       component: FAQSection,
//       props: () => [
//         {
//           type: "text",
//           name: "title",
//           label: "FAQ Title",
//           value: "FREQUENTLY ASKED QUESTIONS",
//         },
//         {
//           type: "list",
//           name: "faqs",
//           label: "FAQ Items",
//           value: [
//             {
//               question: "What exactly is Shiba Eats?",
//               answer:
//                 "Shiba Eats is a platform food delivery designed for the new era. It is not just an application, but a community where entrepreneurs, investors and restaurant owners have a second chance to grow and win in the food delivery industry.",
//             },
//             // Add other FAQ items...
//           ],
//         },
//       ],
//     },
//     // Add configurations for other components...
//   },
// };

// interface GrapesReactEditorProps {
//   onSave?: (projectData: any) => void;
//   onEditorReady?: (editor: any) => void;
// }

// export default function GrapesReactEditor({
//   onSave,
//   onEditorReady,
// }: GrapesReactEditorProps) {
//   return (
//     <div style={{ height: "100vh" }}>
//       <StudioEditor
//         options={{
//           plugins: [
//             rendererReact.init(reactRendererConfig),
//             (editor: any) => {
//               // Create blocks with React components
//               editor.Blocks.add(
//                 "hero-section",
//                 {
//                   label: "Hero Section",
//                   category: "React Sections",
//                   full: true,
//                   content: <HeroSection />,
//                 },
//                 { at: 0 }
//               );

//               editor.Blocks.add("faq-section", {
//                 label: "FAQ Section",
//                 category: "React Sections",
//                 full: true,
//                 content: <FAQSection />,
//               });

//               //   editor.Blocks.add("about-section", {
//               //     label: "About Section",
//               //     category: "React Sections",
//               //     full: true,
//               //     content: <AboutSection />,
//               //   });

//               // Add other blocks...

//               // Handle save functionality
//               if (onSave) {
//                 editor.on("storage:end:store", (data: any) => {
//                   onSave(data);
//                 });
//               }

//               // Notify parent that editor is ready
//               if (onEditorReady) {
//                 onEditorReady(editor);
//               }
//             },
//           ],
//           project: {
//             type: "react",
//             default: {
//               pages: [
//                 {
//                   name: "Main Page",
//                   // Create pages with React components
//                   component: (
//                     <>
//                       <HeroSection />
//                       {/* <AboutSection />
//                       <FranchiseSection />
//                       <RevenueSection /> */}
//                       <FAQSection />
//                       {/* <CTASection />
//                       <FooterSection /> */}
//                     </>
//                   ),
//                 },
//               ],
//             },
//           },
//         }}
//       />
//     </div>
//   );
// }

"use client";
import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";

// Dynamically import StudioEditor with no SSR
const StudioEditor = dynamic(() => import("@grapesjs/studio-sdk/react"), {
  ssr: false,
  loading: () => <div>Loading Editor...</div>,
});

import "@grapesjs/studio-sdk/style";
import rendererReact from "@grapesjs/studio-sdk-plugins/dist/rendererReact";
import HeroSection from "./Sections/Hero";
import FAQSection from "./Sections/FAQ";
// import HeroSection from "./HeroSection";
// import FAQSection from "./FAQSection";

const reactRendererConfig = {
  components: {
    HeroSection: {
      component: HeroSection,
      props: () => [
        {
          type: "text",
          name: "title",
          label: "Title",
          value: "Introducing SHIBA EATS",
        },
        {
          type: "text",
          name: "subtitle",
          label: "Subtitle",
          value: "The Revolution of FOOD DELIVERY 2.0",
        },
      ],
    },
    FAQSection: {
      component: FAQSection,
      props: () => [
        {
          type: "text",
          name: "title",
          label: "FAQ Title",
          value: "FREQUENTLY ASKED QUESTIONS",
        },
      ],
    },
  },
};

export default function GrapesReactEditor() {
  const editorRef = useRef<any>(null);

  const handleEditorReady = (editor: any) => {
    console.log("Editor ready");
    editorRef.current = editor;

    // Add blocks
    editor.Blocks.add("hero-section", {
      label: "Hero Section",
      category: "React Sections",
      full: true,
      content: <HeroSection />,
    });

    editor.Blocks.add("faq-section", {
      label: "FAQ Section",
      category: "React Sections",
      full: true,
      content: <FAQSection />,
    });

    // Auto-save to localStorage
    editor.on("storage:end:store", (data: any) => {
      localStorage.setItem("grapesjs-project", JSON.stringify(data));
    });
  };

  return (
    <div style={{ height: "100vh" }}>
      <StudioEditor
        options={{
          plugins: [rendererReact.init(reactRendererConfig), handleEditorReady],
          project: {
            type: "react",
            default: {
              pages: [
                {
                  name: "Main Page",
                  component: (
                    <>
                      <HeroSection />
                      <FAQSection />
                    </>
                  ),
                },
              ],
            },
          },
        }}
      />
    </div>
  );
}
