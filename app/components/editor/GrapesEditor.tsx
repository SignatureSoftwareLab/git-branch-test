// components/editor/GrapesEditor.tsx (updated)
"use client";
import { useEffect, useRef } from "react";
import grapesjs from "grapesjs";
import "grapesjs/dist/css/grapes.min.css";
import { shibaComponents } from "./shibaComponents";

interface GrapesEditorProps {
  onSave?: (components: any) => void;
  onEditorReady?: (editor: any) => void;
}

// Import your React components' HTML versions
// import { shibaComponents } from "./shibaComponents";
export default function GrapesEditor({
  onSave,
  onEditorReady,
}: GrapesEditorProps) {
  const editorRef = useRef<any>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const editor = grapesjs.init({
      container: "#gjs",
      fromElement: true,
      storageManager: false,
      blockManager: {
        blocks: [
          // Basic blocks
          {
            id: "section",
            label: "Section",
            content: `<section style="padding: 100px 0; background: #f5f5f5;">
              <h1>Insert your content here</h1>
            </section>`,
          },
          {
            id: "text",
            label: "Text",
            content: '<div data-gjs-type="text">Insert your text here</div>',
          },
          {
            id: "image",
            label: "Image",
            content: {
              type: "image",
              attributes: {
                src: "https://via.placeholder.com/350x250/78c5d6/fff",
              },
            },
          },

          // SHIBA EATS React Components as Blocks
          {
            id: "shiba-hero",
            label: "SHIBA Hero",
            content: shibaComponents.heroSection,
            category: "SHIBA Components",
          },
          {
            id: "shiba-about",
            label: "SHIBA About",
            content: shibaComponents.aboutSection,
            category: "SHIBA Components",
          },
          {
            id: "shiba-franchise",
            label: "SHIBA Franchise",
            content: shibaComponents.franchiseModel,
            category: "SHIBA Components",
          },
          {
            id: "shiba-revenue",
            label: "SHIBA Revenue",
            content: shibaComponents.revenueStreams,
            category: "SHIBA Components",
          },
          {
            id: "shiba-testimonials",
            label: "SHIBA Testimonials",
            content: shibaComponents.testimonials,
            category: "SHIBA Components",
          },
          {
            id: "shiba-faq",
            label: "SHIBA FAQ",
            content: shibaComponents.faq,
            category: "SHIBA Components",
          },
          {
            id: "shiba-cta",
            label: "SHIBA CTA",
            content: shibaComponents.cta,
            category: "SHIBA Components",
          },
        ],
      },
      // Add custom styles for better editing experience
      styleManager: {
        sectors: [
          {
            name: "General",
            properties: [
              "background-color",
              "color",
              "font-family",
              "font-size",
              "padding",
              "margin",
            ],
          },
          {
            name: "Layout",
            properties: [
              "display",
              "flex-direction",
              "justify-content",
              "align-items",
              "width",
              "height",
            ],
          },
        ],
      },
    });

    // Load initial content with your components
    editor.setComponents(`
      ${shibaComponents.heroSection}
      ${shibaComponents.aboutSection}
      ${shibaComponents.franchiseModel}
      ${shibaComponents.revenueStreams}
      ${shibaComponents.testimonials}
      ${shibaComponents.faq}
      ${shibaComponents.cta}
    `);

    editorRef.current = editor;

    if (onEditorReady) {
      onEditorReady(editor);
    }

    return () => {
      editor.destroy();
    };
  }, [onSave, onEditorReady]);

  return (
    <div className="grapesjs-editor">
      <div className="editor-container">
        <div id="gjs"></div>
      </div>
      <style jsx>{`
        .grapesjs-editor {
          height: 100vh;
          display: flex;
          flex-direction: column;
        }
        .editor-container {
          flex: 1;
          display: flex;
          flex-direction: column;
        }
        #gjs {
          flex: 1;
          border: none;
        }
      `}</style>
    </div>
  );
}
