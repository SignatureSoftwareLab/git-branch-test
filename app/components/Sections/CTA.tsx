"use client";
import Button from "../ui/Button";
import Container from "../ui/Container";

export default function CTA() {
  return (
    <section className="cta-section">
      <Container>
        <div className="cta-grid">
          <div className="cta-image">
            <img
              src="https://content.app-sources.com/s/884611405913545541/uploads/Imágenes/shiba_corrriendo-7818685.png?format=webp"
              alt="Shiba Eats Corriendo"
            />
          </div>

          <div className="cta-content">
            <h2 className="cta-title">¿EN SERIO AÚN LO ESTÁS PENSANDO?</h2>

            <div className="cta-text">
              <p>
                Hemos preparado una información muy valiosa para tí. No te
                preocupes, es GRATIS
              </p>
              <p>
                Sólo haz click en el botón de abajo y te explicaremos al detalle
                nuestra oportunidad
              </p>
            </div>

            <div className="cta-buttons">
              <Button
                href="/webinar"
                icon="youtube"
                className="cta-button primary"
              >
                <span className="btn-main-text">IR A WEBINAR ON LINE</span>
                <span className="btn-sub-text">CONOCE A FONDO LA EMPRESA</span>
              </Button>

              <Button href="#" icon="whatsapp" className="cta-button secondary">
                <span className="btn-main-text">ÚNETE A NUESTRA COMUNIDAD</span>
                <span className="btn-sub-text">
                  RECIBE INFORMACIÓN DE PRIMERA MANO
                </span>
              </Button>
            </div>
          </div>
        </div>
      </Container>

      <style jsx>{`
        .cta-section {
          padding: 5% 0;
          background: white;
        }

        .cta-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 3rem;
          align-items: center;
        }

        .cta-image img {
          width: 100%;
          max-width: 400px;
          height: auto;
        }

        .cta-content {
          text-align: center;
        }

        .cta-title {
          font-family: var(--font-montserrat);
          font-size: 2.5rem;
          margin-bottom: 2rem;
          color: #232323;
        }

        .cta-text {
          margin-bottom: 2rem;
        }

        .cta-text p {
          font-size: 1.25rem;
          margin-bottom: 1rem;
          color: #666;
        }

        .cta-buttons {
          display: flex;
          flex-direction: column;
          gap: 1rem;
          max-width: 400px;
          margin: 0 auto;
        }

        @media (max-width: 768px) {
          .cta-grid {
            grid-template-columns: 1fr;
            text-align: center;
          }

          .cta-title {
            font-size: 2rem;
          }

          .cta-text p {
            font-size: 1rem;
          }

          .cta-buttons {
            max-width: 100%;
          }
        }
      `}</style>
    </section>
  );
}
