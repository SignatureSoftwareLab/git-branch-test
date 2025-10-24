// "use client";
// import Container from "../ui/Container";

// export default function About() {
//   return (
//     <section className="about-section">
//       <Container>
//         <div className="about-grid">
//           <div className="about-image">
//             <img
//               src="https://content.app-sources.com/s/884611405913545541/uploads/Imágenes/Imagen1-7180237.png?format=webp"
//               alt="Shiba Eats App"
//             />
//           </div>

//           <div className="about-content">
//             <h3 className="about-title">NO SOMOS SOLO OTRA APP DE COMIDA</h3>

//             <div className="about-text">
//               <p>
//                 Somos la única plataforma diseñada para impulsar a los
//                 emprendedores y maximizar los ingresos de nuestros socios.
//               </p>

//               <p>
//                 Olvida todo lo que sabes sobre el food delivery. Mientras las
//                 otras apps se enfocan en las grandes cadenas, nosotros ponemos
//                 en primer lugar a los verdaderos motores de la economía: los
//                 emprendedores y las <strong>Dark Kitchens</strong>.
//               </p>
//             </div>
//           </div>
//         </div>
//       </Container>

//       <style jsx>{`
//         .about-section {
//           background-color: rgba(0, 0, 0, 0.88);
//           color: white;
//           padding: 5% 0;
//           background-image: url("https://content.app-sources.com/s/884611405913545541/uploads/Imágenes/imagen_restaurante1-7159592.png?format=webp");
//           background-size: cover;
//           background-position: center;
//         }

//         .about-grid {
//           display: grid;
//           grid-template-columns: 1fr 1fr;
//           gap: 2rem;
//           align-items: center;
//         }

//         .about-image img {
//           width: 100%;
//           height: auto;
//           border-radius: 10px;
//         }

//         .about-title {
//           font-family: var(--font-montserrat);
//           font-size: 2.5rem;
//           margin-bottom: 2rem;
//           color: white;
//         }

//         .about-text p {
//           margin-bottom: 1.5rem;
//           font-size: 1.25rem;
//           line-height: 1.6;
//         }

//         @media (max-width: 768px) {
//           .about-grid {
//             grid-template-columns: 1fr;
//             text-align: center;
//           }

//           .about-title {
//             font-size: 2rem;
//           }

//           .about-text p {
//             font-size: 1rem;
//           }
//         }
//       `}</style>
//     </section>
//   );
// }

"use client";
import Container from "../ui/Container";

export default function About() {
  return (
    <section
      className="two-column-dark"
      style={{
        padding: "5.78755% 0 6.00733% 0",
        backgroundColor: "rgba(0, 0, 0, 0.88)",
        backgroundImage:
          "url('https://content.app-sources.com/s/884611405913545541/uploads/Imágenes/imagen_restaurante1-7159592.png?format=webp')",
        backgroundPosition: "center center",
        backgroundRepeat: "repeat",
        backgroundSize: "auto",
        position: "relative",
      }}
    >
      {/* Background Overlay */}
      <div
        className="background-overlay"
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          backgroundColor: "rgba(0, 0, 0, 0.81)",
          zIndex: 1,
        }}
      />

      <Container fullWidth>
        <div className="grid-content">
          {/* Left Column - Image */}
          <div className="left-column">
            <div className="image-container">
              <div className="image-box">
                <div className="image-wrapper">
                  <img
                    src="https://content.app-sources.com/s/884611405913545541/uploads/Imágenes/Imagen1-7180237.png?format=webp"
                    alt="Restaurant Image"
                    loading="lazy"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Content */}
          <div className="right-column">
            {/* Spacer */}
            <div className="spacer" />

            {/* Main Heading */}
            <div className="heading-content">
              <h3 className="about-title">WE ARE NOT JUST ANOTHER FOOD APP </h3>
            </div>

            {/* Text Content */}
            <div className="text-content">
              <p>
                We are the only platform designed to drive entrepreneurs and
                maximize our partners' income.
              </p>

              <p>
                <br />
              </p>

              <p>
                Forget everything you know about food delivery. While the other
                apps focus on large chains, we put the true engines of the
                economy first: entrepreneurs and &nbsp;
                <span className="dark-kitchens-text">Dark Kitchens.</span>
              </p>
            </div>
          </div>
        </div>
      </Container>

      <style jsx>{`
        .two-column-dark {
          position: relative;
        }

        .grid-content {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          position: relative;
          z-index: 2;
        }

        .left-column {
          width: 50%;
          padding: 0;
        }

        .right-column {
          width: 50%;
          padding-left: 2%;
        }

        .image-container {
          margin: 0;
        }

        .image-box {
          max-width: 550px;
        }

        .image-wrapper {
          position: relative;
          padding-bottom: 125.27%;
        }

        .image-wrapper img {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          border-radius: 0.5rem;
        }

        .spacer {
          height: 8.955223880597014%;
          margin-bottom: 2rem;
        }

        .heading-content {
          margin-bottom: 2rem;
        }

        .about-title {
          text-align: left;
          line-height: 1;
          margin: 0;
          color: rgb(255, 255, 255);
          font-family: var(--font-montserrat);
          font-size: 42px;
          font-weight: 700;
        }

        .text-content p {
          text-align: left;
          color: rgb(255, 255, 255);
          font-family: var(--font-open-sans);
          font-size: 20px;
          line-height: 1.6;
          margin-bottom: 1rem;
        }

        .dark-kitchens-text {
          background-color: rgba(255, 255, 255, 0);
          color: rgb(255, 255, 255);
          font-family: var(--font-roboto);
          font-size: 20px;
        }

        @media (max-width: 768px) {
          .left-column,
          .right-column {
            width: 100%;
            padding: 0;
          }

          .right-column {
            padding-top: 2rem;
          }

          .about-title {
            font-size: 32px;
            text-align: center;
          }

          .text-content p {
            font-size: 16px;
            text-align: center;
          }

          .image-box {
            max-width: 100%;
          }

          .spacer {
            height: 4rem;
          }
        }

        @media (max-width: 480px) {
          .about-title {
            font-size: 28px;
          }

          .text-content p {
            font-size: 14px;
          }
        }
      `}</style>
    </section>
  );
}
