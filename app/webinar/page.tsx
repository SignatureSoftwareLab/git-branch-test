import Container from "../components/ui/Container";

export default function WebinarPage() {
  return (
    <main>
      <section className="webinar-hero bg-color-primary text-white">
        <Container>
          <div className="webinar-content">
            <h1>Webinar Informativo</h1>
            <p>Conoce a fondo nuestra oportunidad de negocio</p>
            {/* Add webinar content here */}
          </div>
        </Container>
      </section>
    </main>
  );
}
