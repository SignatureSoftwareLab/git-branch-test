// import Container from "../UI/Container";
"use client";
import Container from "../ui/Container";

export default function FranchiseModel() {
  return (
    <section className="franchise-section bg-color-primary text-white">
      <Container>
        <div className="franchise-content">
          <div className="section-header">
            {/* <p className="section-label">ÚNETE A NUESTRO</p> */}
            {/* <h2 className="section-title">MODELO DE FRANQUICIAS</h2> */}

            <p style={{ textAlign: "center" }}>
              <span
                style={{
                  fontSize: 36,
                  color: "rgb(62, 62, 62)",
                  fontFamily: "Montserrat",
                }}
              >
                JOIN OUR
              </span>
            </p>

            <h1 style={{ textAlign: "center" }}>
              <span
                style={{
                  color: "rgb(255, 255, 255)",
                  fontFamily: "Montserrat",
                  fontWeight: 700,
                }}
              >
                FRANCHISE MODEL
              </span>
            </h1>

            <div
              className="hr-title fullwidth-separator"
              style={{ textAlign: "center" }}
            >
              <span style={{ borderColor: "rgba(62, 62, 62, 1)" }}></span>
            </div>
          </div>

          <div className="franchise-info">
            <p>
              Contamos con un poderoso modelo de franquicias inteligentes
              sumamente rentables desde el primer día. Multiplica X3 e Incluso
              X5 tu inversión sin invitar a nadie.
            </p>

            <div className="investment-section">
              <p>Puedes comenzar un negocio muy lucrativo desde:</p>
              <div className="investment-amount">$100 USD</div>
            </div>

            <div className="earnings-info">
              <p>
                <strong>
                  Multiplica por X2, X3 e incluso hasta X5 el valor de tu
                  inversión
                </strong>{" "}
                recibiendo a diario tus rendimientos en COINBASE.
              </p>

              <p>
                Tenemos comunidades ganando a Diario 1 USD, 5 USD, 10 USD, 50
                USD y Más. Ejemplo: Una Franquicia de{" "}
                <span className="highlight">
                  $6.000 USD te representarían $30 USD diarios
                </span>{" "}
                hasta realizar un X3 como mínimo de tu Inversión. Ingresas
                $6.000 USD y te retornan potencialmente $18.000 USD. Recuperas
                el 100% en 6 Meses Pagados a diario a tu Wallet.
              </p>
            </div>
          </div>
        </div>
      </Container>

      <style jsx>{`
        .franchise-section {
          padding: 6% 0;
          background: linear-gradient(
            27deg,
            rgba(226, 80, 65, 1) 0%,
            rgba(243, 121, 52, 1) 100%
          );
        }

        .franchise-content {
          max-width: 800px;
          margin: 0 auto;
          text-align: center;
          border: 10px solid white;
          padding: 3rem;
          border-radius: 10px;
        }

        .section-label {
          font-size: 1.5rem;
          margin-bottom: 1rem;
          color: #3e3e3e;
        }

        .section-title {
          font-family: var(--font-montserrat);
          font-size: 3rem;
          margin-bottom: 2rem;
        }

        .franchise-info p {
          font-size: 1.25rem;
          margin-bottom: 1.5rem;
          line-height: 1.6;
        }

        .investment-section {
          margin: 2rem 0;
        }

        .investment-amount {
          font-family: var(--font-montserrat);
          font-size: 4rem;
          font-weight: 900;
          color: #3e3e3e;
          margin: 1rem 0;
        }

        .highlight {
          background-color: var(--color-primary);
          padding: 0.2rem 0.5rem;
          border-radius: 4px;
        }

        .earnings-info {
          text-align: left;
          background: rgba(255, 255, 255, 0.1);
          padding: 2rem;
          border-radius: 10px;
          margin-top: 2rem;
        }

        @media (max-width: 768px) {
          .franchise-content {
            padding: 2rem 1rem;
          }

          .section-title {
            font-size: 2rem;
          }

          .investment-amount {
            font-size: 3rem;
          }

          .franchise-info p {
            font-size: 1rem;
          }
        }
      `}</style>
    </section>
  );
}
