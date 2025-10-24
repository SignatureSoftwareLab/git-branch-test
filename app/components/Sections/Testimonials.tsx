import { Testimonial } from "@/app/types";
import Container from "../ui/Container";

const testimonials: Testimonial[] = [
  {
    name: "Angel Castillo",
    content:
      "En menos de 2 meses he recibido ganancias por más de 12 mil dólares, comenzando con una franquicia de $300 USD y e invitando a nuevos franquiciados a conocer nuestro modelo de negocio. Estoy muy contento con Shiba Eats.",
    rating: 5,
  },
  {
    name: "Jeickson Martinez",
    content:
      "He comenzado con una franquicia de $6.000 USD y veo como a diario me llegan $30 USD a mi Billetera Coinbase en moneda Shiba Inú la cual puedo cambiar fácilmente a USDT y convertirla a mi moneda local sin problemas. Ya me estoy animando a compartir la oportunidad.",
    rating: 5,
  },
  {
    name: "Sergio Mora",
    content:
      "Muy contento con la oportunidad y viendo como a diario y con diferentes estrategias puedo incrementar mis ingresos casi de forma exponencial. Trato de desarrollar todas las líneas de negocio y estoy apuntando a rangos dentro de la empresa.",
    rating: 5,
  },
];

function TestimonialCard({ name, content, rating }: Testimonial) {
  const stars = "★".repeat(rating);

  return (
    <div className="testimonial-card">
      <div className="stars">{stars}</div>
      <p className="testimonial-content">"{content}"</p>
      <p className="testimonial-author">- {name}</p>
      <style jsx>{`
        .testimonial-card {
          background: white;
          padding: 2rem;
          border-radius: 10px;
          box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
          text-align: center;
          height: 100%;
          display: flex;
          flex-direction: column;
        }

        .stars {
          color: #ffd700;
          font-size: 1.5rem;
          margin-bottom: 1rem;
        }

        .testimonial-content {
          flex: 1;
          font-style: italic;
          margin-bottom: 1.5rem;
          line-height: 1.6;
        }

        .testimonial-author {
          font-weight: bold;
          color: var(--color-primary);
          margin-top: auto;
        }
      `}</style>
    </div>
  );
}

export default function Testimonials() {
  return (
    <section className="testimonials-section bg-color-secondary4">
      <Container>
        <div className="section-header">
          <h2 className="section-title">
            CIENTOS DE PERSONAS GANANDO A DIARIO
          </h2>
        </div>

        <div className="testimonials-grid">
          {testimonials.map((testimonial, index) => (
            <TestimonialCard key={index} {...testimonial} />
          ))}
        </div>

        <div className="shiba-image">
          <img
            src="https://content.app-sources.com/s/884611405913545541/uploads/Imágenes/shiba_dron-7817698.png?format=webp"
            alt="Shiba Eats Delivery"
          />
        </div>
      </Container>

      <style jsx>{`
        .testimonials-section {
          padding: 5% 0;
        }

        .section-header {
          text-align: center;
          margin-bottom: 3rem;
        }

        .section-title {
          font-family: var(--font-montserrat);
          font-size: 2.5rem;
          color: #3e3e3e;
        }

        .testimonials-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 2rem;
          margin-bottom: 3rem;
        }

        .shiba-image {
          text-align: center;
        }

        .shiba-image img {
          max-width: 300px;
          height: auto;
        }

        @media (max-width: 768px) {
          .section-title {
            font-size: 2rem;
          }

          .testimonials-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
}
