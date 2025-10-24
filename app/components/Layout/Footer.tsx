"use client";
import Container from "../ui/Container";

export default function Footer() {
  return (
    <footer className="footer">
      <Container>
        <div className="footer-content">
          <div className="footer-section">
            <div className="footer-logo">
              <img
                src="https://content.app-sources.com/s/884611405913545541/uploads/Imágenes/Imagen11-7181028.png?format=webp"
                alt="Shiba Eats"
              />
            </div>
          </div>

          <div className="footer-section">
            <h4 className="footer-title">WHO WE ARE</h4>
            <p className="footer-text">
              We are a food delivery platform designed for the new era, where
              time is the most valuable resource.
            </p>
          </div>

          <div className="footer-section">
            <h4 className="footer-title">SOCIAL NETWORKS</h4>
            <div className="social-links">
              {/* <a
                href="https://www.facebook.com/shibaeatscorp"
                target="_blank"
                rel="noopener noreferrer"
              >
                Facebook
              </a>
              <a
                href="https://www.instagram.com/shibaeatscorp/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Instagram
              </a>
              <a
                href="https://www.tiktok.com/@shibaeatsmarketing"
                target="_blank"
                rel="noopener noreferrer"
              >
                TikTok
              </a>
              <a
                href="https://www.youtube.com/@ShibaEatsOfficialChannel"
                target="_blank"
                rel="noopener noreferrer"
              >
                YouTube
              </a> */}

              <a
                className="social-media-button slow-transition-bg"
                href="https://www.facebook.com/shibaeatscorp"
                target="_blank"
              >
                <i className="fa fa-facebook bg-color-secondary4" />
              </a>
              <a
                className="social-media-button slow-transition-bg"
                href="https://www.instagram.com/shibaeatscorp/"
                target="_blank"
              >
                <i className="fa fa-instagram bg-color-secondary4" />
              </a>
              <a
                className="social-media-button slow-transition-bg"
                href="https://www.tiktok.com/@shibaeatsmarketing"
                target="_blank"
              >
                <i className="fa fa-tiktok bg-color-secondary4" />
              </a>
              <a
                className="social-media-button slow-transition-bg"
                href="https://www.youtube.com/@ShibaEatsOfficialChannel"
                target="_blank"
              >
                <i className="fa fa-youtube-play bg-color-secondary4" />
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="disclaimer">
            <p>
              Este sitio WEB no pertenece a Facebook o Facebook INC. Tampoco
              está promocionado por Facebook en ningún caso. Facebook es una
              marca registrada de META Platforms Inc
            </p>
          </div>

          <div className="copyright">
            <p>© 2025 Todos Los Derechos Reservados Shiba Eats</p>
          </div>
        </div>
      </Container>

      <style jsx>{`
        .footer {
          background: #000;
          color: white;
          padding: 4% 0 0 0;
        }

        .footer-content {
          display: grid;
          grid-template-columns: 1fr 1fr 1fr;
          gap: 3rem;
          padding-bottom: 2rem;
        }

        .footer-logo img {
          max-width: 200px;
          height: auto;
        }

        .footer-title {
          font-family: var(--font-montserrat);
          font-size: 1.25rem;
          margin-bottom: 1rem;
          color: white;
        }

        .footer-text {
          color: #ccc;
          line-height: 1.6;
        }

        .social-links {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .social-links a {
          color: #ccc;
          text-decoration: none;
          transition: color 0.3s ease;
        }

        .social-links a:hover {
          color: var(--color-primary);
        }

        .footer-bottom {
          border-top: 1px solid #333;
          padding: 2rem 0;
          text-align: center;
        }

        .disclaimer {
          margin-bottom: 1rem;
        }

        .disclaimer p,
        .copyright p {
          color: #999;
          font-size: 0.9rem;
        }

        @media (max-width: 768px) {
          .footer-content {
            grid-template-columns: 1fr;
            text-align: center;
            gap: 2rem;
          }

          .social-links {
            flex-direction: row;
            justify-content: center;
            gap: 1rem;
          }
        }
      `}</style>
    </footer>
  );
}
