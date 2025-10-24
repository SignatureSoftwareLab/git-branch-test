// "use client";
// import Button from "../ui/Button";
// import Container from "../ui/Container";
// import VideoSection from "./VideoSection";

// export default function Hero() {
//   return (
//     <section className="hero bg-color-primary text-white">
//       <Container>
//         <div className="hero-content">
//           <div className="logo-section">
//             <img
//               src="https://content.app-sources.com/s/884611405913545541/uploads/Imágenes/Imagen11-7181028.png?format=webp"
//               alt="Shiba Eats"
//               className="hero-logo"
//             />
//           </div>

//           <div className="widget-row with-centered-content">
//             <div
//               className="widget anim-delayed-item widgetResponsive textWidget col20 anim-displayed lazyAnimation-fadeInUp"
//               id="text-widget-1757148098420"
//               data-type="TextWidget"
//               data-delay=""
//               data-animation-duration="1100"
//               data-animation-delay="0"
//               data-animation="lazyAnimation-fadeInUp"
//               style={{
//                 marginTop: "0%",
//                 marginLeft: "0%",
//                 animationDelay: "0ms",
//                 animationDuration: "1100ms",
//               }}
//             >
//               <div className="text-widget-content">
//                 <p style={{ textAlign: "center", lineHeight: 1.1 }}>
//                   <span
//                     style={{
//                       color: "rgb(255, 255, 255)",
//                       fontSize: "46px",
//                       fontFamily: "Montserrat",
//                     }}
//                   >
//                     <span style={{ fontSize: "70px" }}>
//                       Introducing SHIBA EATS: The Revolution of
//                     </span>
//                     <span style={{ fontSize: "70px" }}> FOOD DELIVERY 2.0</span>
//                   </span>
//                 </p>
//               </div>
//             </div>
//           </div>

//           {/* <div className="video-section">
//             <div className="video-container">
//               <div
//                 className="video-thumbnail"
//                 style={{
//                   backgroundImage: `url('https://content.app-sources.com/s/884611405913545541/uploads/Imágenes/video3_smartphones-7872546.png?format=webp')`,
//                 }}
//               >
//                 <div className="play-button">
//                   <span className="play-icon">▶</span>
//                 </div>
//               </div>
//             </div>
//           </div> */}
//           {/* <div className="video-section">
//             <div
//               className="video-container"
//               style={{
//                 marginTop: "3rem",
//                 maxWidth: "800px",
//                 marginLeft: "auto",
//                 marginRight: "auto",
//               }}
//             >
//               <div
//                 className="video-wrapper"
//                 style={{
//                   position: "relative",
//                   paddingBottom: "56.25%",
//                   height: 0,
//                   overflow: "hidden",
//                   borderRadius: "1rem",
//                   boxShadow: "0px 0px 17px 0px rgba(255, 255, 255, 1)",
//                 }}
//               >
//                 <iframe
//                   src="https://www.youtube.com/embed/FvbrBDyfXUk"
//                   style={{
//                     position: "absolute",
//                     top: 0,
//                     left: 0,
//                     width: "100%",
//                     height: "100%",
//                     border: "none",
//                   }}
//                   allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
//                   allowFullScreen
//                   title="Shiba Eats Video"
//                 />
//               </div>
//             </div>
//           </div> */}
//           <VideoSection />

//           <div className="cta-section">
//             <p className="launch-info">
//               Lanzaremos la Aplicación el 29 de Septiembre de 2025 en su primera
//               Etapa Totalmente Funcional. Asegura tu posición antes del 1 de
//               Julio de 2026 en tu nicho de mercado.
//               <strong> ¡Los cupos son limitados!</strong>
//             </p>

//             <Button href="/webinar" icon="youtube" className="cta-button">
//               <span className="btn-main-text">IR A WEBINAR ON LINE</span>
//               <span className="btn-sub-text">CONOCE A FONDO LA EMPRESA</span>
//             </Button>
//           </div>
//         </div>
//       </Container>

//       <style jsx>{`
//         .hero {
//           padding: 4.5% 0 8.8% 0;
//           position: relative;
//           background: linear-gradient(
//             27deg,
//             rgba(226, 80, 65, 1) 0%,
//             rgba(243, 121, 52, 1) 100%
//           );
//         }

//         .hero-content {
//           text-align: center;
//         }

//         .hero-logo {
//           max-width: 342px;
//           width: 100%;
//           margin-bottom: 2rem;
//         }

//         .hero-title {
//           font-size: 3rem;
//           margin-bottom: 1rem;
//           font-family: var(--font-montserrat);
//           color: white;
//         }

//         .hero-subtitle {
//           font-size: 2.5rem;
//           margin-bottom: 2rem;
//           font-family: var(--font-montserrat);
//           color: white;
//         }

//         .highlight {
//           font-weight: 900;
//         }

//         .video-container {
//           max-width: 800px;
//           margin: 2rem auto;
//           position: relative;
//         }

//         .video-thumbnail {
//           aspect-ratio: 16/9;
//           background-size: cover;
//           background-position: center;
//           border-radius: 10px;
//           box-shadow: 0px 0px 17px 0px rgba(255, 255, 255, 1);
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           cursor: pointer;
//         }

//         .play-button {
//           font-size: 4rem;
//           color: white;
//         }

//         .play-icon {
//           font-size: 3rem;
//         }

//         .launch-info {
//           font-size: 1.25rem;
//           margin-bottom: 2rem;
//           max-width: 800px;
//           margin-left: auto;
//           margin-right: auto;
//         }

//         .cta-button {
//           margin-top: 1rem;
//         }

//         @media (max-width: 768px) {
//           .hero-title {
//             font-size: 2rem;
//           }

//           .hero-subtitle {
//             font-size: 1.5rem;
//           }

//           .launch-info {
//             font-size: 1rem;
//           }
//         }
//       `}</style>
//     </section>
//   );
// }

import React from "react";

interface HeroSectionProps {
  title?: string;
  subtitle?: string;
  launchInfo?: string;
}

export default function HeroSection({
  title = "Introducing SHIBA EATS",
  subtitle = "The Revolution of FOOD DELIVERY 2.0",
  launchInfo = "We will launch the Application on September 29, 2025...",
}: HeroSectionProps) {
  return (
    <section
      className="shiba-hero"
      style={{
        padding: "4.5% 0 8.8% 0",
        background:
          "linear-gradient(27deg, rgba(226, 80, 65, 1) 0%, rgba(243, 121, 52, 1) 100%)",
        color: "white",
        textAlign: "center",
        position: "relative",
      }}
    >
      <div
        className="container"
        style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 20px" }}
      >
        {/* Logo */}
        <div className="logo-section" style={{ marginBottom: "2rem" }}>
          <img
            src="https://content.app-sources.com/s/884611405913545541/uploads/Imágenes/Imagen11-7181028.png?format=webp"
            alt="Shiba Eats"
            style={{ maxWidth: "342px", width: "100%", height: "auto" }}
          />
        </div>

        {/* Title */}
        <div className="hero-title-container" style={{ marginBottom: "1rem" }}>
          <h1
            style={{
              fontSize: "3rem",
              margin: 0,
              fontFamily: "Montserrat, sans-serif",
              color: "white",
            }}
          >
            {title}
          </h1>
        </div>

        {/* Subtitle */}
        <div
          className="hero-subtitle-container"
          style={{ marginBottom: "2rem" }}
        >
          <h2
            style={{
              fontSize: "2.5rem",
              margin: 0,
              fontFamily: "Montserrat, sans-serif",
              color: "white",
            }}
          >
            {subtitle}
          </h2>
        </div>

        {/* Video Section */}
        <div className="video-section">
          <div
            className="video-container"
            style={{
              marginTop: "3rem",
              maxWidth: "800px",
              marginLeft: "auto",
              marginRight: "auto",
            }}
          >
            <div
              className="video-wrapper"
              style={{
                position: "relative",
                paddingBottom: "56.25%",
                height: 0,
                overflow: "hidden",
                borderRadius: "1rem",
                boxShadow: "0px 0px 17px 0px rgba(255, 255, 255, 1)",
              }}
            >
              <iframe
                src="https://www.youtube.com/embed/FvbrBDyfXUk"
                style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  width: "100%",
                  height: "100%",
                  border: "none",
                }}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                title="Shiba Eats Video"
              />
            </div>
          </div>
        </div>

        {/* Launch Info */}
        <div
          className="launch-info-container"
          style={{ margin: "3rem auto 2rem auto", maxWidth: "800px" }}
        >
          <p style={{ fontSize: "1.25rem", lineHeight: 1.6, margin: 0 }}>
            {launchInfo}
          </p>
        </div>

        {/* CTA Button */}
        <div className="cta-button-container">
          <a
            href="/webinar"
            style={{
              display: "inline-block",
              background: "linear-gradient(27deg, #FAC51C 0%, #F37934 100%)",
              color: "white",
              padding: "1rem 2rem",
              borderRadius: "2rem",
              textDecoration: "none",
              fontWeight: "bold",
              textAlign: "center",
              boxShadow: "0 4px 15px rgba(243, 121, 52, 0.3)",
              transition: "transform 0.2s",
            }}
          >
            <span
              style={{
                display: "block",
                fontSize: "1.125rem",
                fontWeight: "bold",
              }}
            >
              IR A WEBINAR ON LINE
            </span>
            <span
              style={{
                display: "block",
                fontSize: "0.875rem",
                opacity: 0.9,
                marginTop: "0.25rem",
              }}
            >
              CONOCE A FONDO LA EMPRESA
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
