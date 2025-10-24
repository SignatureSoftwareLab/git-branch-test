"use client";
import { RevenueStream } from "@/app/types";
import Container from "../ui/Container";

const revenueStreams: RevenueStream[] = [
  {
    number: "1",
    title: "ROI BONUS",
    description: "Daily return on your Investment",
  },
  {
    number: "2",
    title: "DIRECT BONUS",
    description: "Depending on your Franchise, earn up to 12%",
  },
  {
    number: "3",
    title: "INDIRECT BONUS",
    description: "Depending on your Franchise, earn up to 6%",
  },
  {
    number: "4",
    title: "BINARY BONUS",
    description:
      "Depending on your membership, earn up to 12% of your minor leg.",
  },
  {
    number: "5",
    title: "RENEWAL BONUS",
    description:
      "You earn again like the first time every time your referrals buy or renew their franchises.",
  },
  {
    number: "6",
    title: "RANK BONUS",
    description:
      "We have a great career plan for anyone who takes our business very seriously",
  },
];

function RevenueCard({ number, title, description }: RevenueStream) {
  return (
    <div className="revenue-card">
      <div className="card-icon">
        <span>{number}</span>
      </div>
      <div className="card-content">
        <h4 className="card-title">{title}</h4>
        <p className="card-description">{description}</p>
      </div>
      <style jsx>{`
        .revenue-card {
          display: flex;
          align-items: flex-start;
          gap: 1rem;
          margin-bottom: 2rem;
          text-align: left;
        }

        .card-icon {
          width: 50px;
          height: 50px;
          border: 2px solid var(--color-primary);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          font-family: var(--font-montserrat);
          font-weight: bold;
          color: var(--color-primary);
        }

        .card-title {
          font-family: var(--font-montserrat);
          font-weight: 700;
          margin-bottom: 0.5rem;
          color: #3e3e3e;
        }

        .card-description {
          color: #666;
          line-height: 1.5;
        }
      `}</style>
    </div>
  );
}

export default function RevenueStreams() {
  return (
    <section className="revenue-section">
      <Container>
        <h2 className="section-main-title">6 WAYS TO WIN</h2>

        <div className="revenue-grid">
          <div className="revenue-column">
            {revenueStreams.slice(0, 3).map((stream, index) => (
              <RevenueCard key={index} {...stream} />
            ))}
          </div>

          <div className="revenue-image">
            <img
              src="https://content.app-sources.com/s/884611405913545541/uploads/Imágenes/Ofertas_Irresistibles-7864979.png?format=webp"
              alt="Ofertas Irresistibles"
            />
          </div>

          <div className="revenue-column">
            {revenueStreams.slice(3).map((stream, index) => (
              <RevenueCard key={index} {...stream} />
            ))}
          </div>
        </div>
      </Container>

      <style jsx>{`
        .revenue-section {
          padding: 5% 0;
          background: white;
        }

        .section-main-title {
          text-align: center;
          font-size: 3.5rem;
          margin-bottom: 3rem;
          font-family: var(--font-montserrat);
          font-weight: 900;
        }

        .revenue-grid {
          display: grid;
          grid-template-columns: 1fr auto 1fr;
          gap: 3rem;
          align-items: start;
        }

        .revenue-image img {
          max-width: 300px;
          height: auto;
        }

        .revenue-column {
          display: flex;
          flex-direction: column;
        }

        @media (max-width: 1024px) {
          .revenue-grid {
            grid-template-columns: 1fr;
            gap: 2rem;
          }

          .revenue-image {
            order: -1;
            text-align: center;
          }

          .revenue-image img {
            max-width: 250px;
          }
        }

        @media (max-width: 768px) {
          .section-main-title {
            font-size: 2.5rem;
          }
        }
      `}</style>
    </section>
  );
}
