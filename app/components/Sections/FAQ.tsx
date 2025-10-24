// "use client";

// import { useState } from "react";
// import Container from "../ui/Container";

// interface FAQItemProps {
//   question: string;
//   answer: string;
// }

// const faqItems: FAQItemProps[] = [
//   {
//     question: "What exactly is Shiba Eats?",
//     answer:
//       "MShiba Eats is a platform food delivery designed for the new era. It is not just an application, but a community where entrepreneurs, investors and restaurant owners have a second chance to grow and win in the food delivery industry.",
//   },
//   {
//     question:
//       "What is the difference between Shiba Eats and other apps like Rappi or Uber Eats?",
//     answer:
//       "The main difference is our approach. While other apps favor large restaurant chains, Shiba Eats is the only platform designed specifically to drive restaurant growth Dark Kitchens and putting entrepreneurs first.",
//   },
//   {
//     question: "Do I need to own a restaurant to generate income?",
//     answer:
//       "No. The business model is designed for both entrepreneurs and investors looking to maximize their returns in an intelligent and automated way. You can generate income through our franchise model without having to operate a kitchen.",
//   },
//   {
//     question: "How does the Smart Franchise model work?",
//     answer:
//       "With the SHIBA EATS Smart Franchise model, each restaurant you add to the platform pays you a percentage of profit for each order you place. The more restaurants you and your team refer, the more income you can earn.",
//   },
//   {
//     question:
//       "What are Dark Kitchens and why are they so important in this model?",
//     answer:
//       "Dark Kitchens are kitchens that do not have a dining room service and are dedicated exclusively to preparing home orders. Our mission is to support this model, allowing entrepreneurs and chefs to operate from the comfort of their homes, reducing costs and without neglecting their family.",
//   },
//   {
//     question: "What are the different ways to make money on Shiba Eats?",
//     answer:
//       "There are multiple sources of income, including: ROI Bonus (return on investment), Direct Bonus (up to 12%), Indirect Bonus (up to 6%), Binary Bonus, Renewal and Rank Bonuses.",
//   },
// ];

// function FAQItemComponent({ question, answer }: FAQItemProps) {
//   const [isOpen, setIsOpen] = useState(false);

//   return (
//     <div className={`faq-item ${isOpen ? "open" : ""}`}>
//       <button className="faq-question" onClick={() => setIsOpen(!isOpen)}>
//         {question}
//         <span className="faq-icon">{isOpen ? "−" : "+"}</span>
//       </button>
//       {isOpen && (
//         <div className="faq-answer">
//           <p>{answer}</p>
//         </div>
//       )}
//       <style jsx>{`
//         .faq-item {
//           border-bottom: 1px solid #e0e0e0;
//           margin-bottom: 1rem;
//         }

//         .faq-question {
//           width: 100%;
//           text-align: left;
//           background: none;
//           border: none;
//           padding: 1.5rem 0;
//           font-size: 1.1rem;
//           font-weight: 600;
//           color: #444;
//           cursor: pointer;
//           display: flex;
//           justify-content: space-between;
//           align-items: center;
//           transition: color 0.3s ease;
//         }

//         .faq-question:hover {
//           color: var(--color-primary);
//         }

//         .faq-icon {
//           font-size: 1.5rem;
//           font-weight: 300;
//           color: var(--color-primary);
//         }

//         .faq-answer {
//           padding: 0 0 1.5rem 0;
//         }

//         .faq-answer p {
//           color: #666;
//           line-height: 1.6;
//           margin: 0;
//         }
//       `}</style>
//     </div>
//   );
// }

// export default function FAQ() {
//   return (
//     <section className="faq-section">
//       <Container>
//         <div className="faq-header">
//           <h2 className="faq-title">FREQUENTLY ASKED QUESTIONS</h2>
//         </div>

//         <div className="faq-grid">
//           <div className="faq-column">
//             {faqItems.slice(0, 3).map((item, index) => (
//               <FAQItemComponent key={index} {...item} />
//             ))}
//           </div>

//           <div className="faq-column">
//             {faqItems.slice(3).map((item, index) => (
//               <FAQItemComponent key={index} {...item} />
//             ))}
//           </div>
//         </div>
//       </Container>

//       <style jsx>{`
//         .faq-section {
//           padding: 5% 0;
//           background: white;
//         }

//         .faq-header {
//           text-align: center;
//           margin-bottom: 3rem;
//         }

//         .faq-title {
//           font-family: var(--font-montserrat);
//           font-size: 3rem;
//           color: #3e3e3e;
//         }

//         .faq-grid {
//           display: grid;
//           grid-template-columns: 1fr 1fr;
//           gap: 3rem;
//           max-width: 1000px;
//           margin: 0 auto;
//         }

//         @media (max-width: 768px) {
//           .faq-title {
//             font-size: 2.5rem;
//           }

//           .faq-grid {
//             grid-template-columns: 1fr;
//             gap: 1rem;
//           }
//         }
//       `}</style>
//     </section>
//   );
// }

"use client";
import React, { useState } from "react";

interface FAQItem {
  question: string;
  answer: string;
}

interface FAQSectionProps {
  title?: string;
  faqs?: FAQItem[];
}

export default function FAQSection({
  title = "FREQUENTLY ASKED QUESTIONS",
  faqs = [
    {
      question: "What exactly is Shiba Eats?",
      answer:
        "Shiba Eats is a platform food delivery designed for the new era. It is not just an application, but a community where entrepreneurs, investors and restaurant owners have a second chance to grow and win in the food delivery industry.",
    },
    // Add other FAQ items...
  ],
}: FAQSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section
      className="faq-section-editable"
      style={{ padding: "5% 0", background: "white" }}
    >
      <div
        className="container"
        style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 20px" }}
      >
        {/* FAQ Header */}
        <div
          className="faq-header"
          style={{ textAlign: "center", marginBottom: "3rem" }}
        >
          <h2
            style={{
              fontFamily: "Montserrat, sans-serif",
              fontSize: "3rem",
              color: "#3e3e3e",
              margin: 0,
            }}
          >
            {title}
          </h2>
        </div>

        <div
          className="faq-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "3rem",
            maxWidth: "1000px",
            margin: "0 auto",
          }}
        >
          {/* Left Column */}
          <div className="faq-column">
            {faqs.slice(0, Math.ceil(faqs.length / 2)).map((faq, index) => (
              <div key={index} className="faq-item-editable">
                <div
                  className="faq-question"
                  style={{
                    width: "100%",
                    textAlign: "left",
                    background: "none",
                    border: "none",
                    padding: "1.5rem 0",
                    fontSize: "1.1rem",
                    fontWeight: 600,
                    color: "#444",
                    cursor: "pointer",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    borderBottom: "1px solid #e0e0e0",
                  }}
                  onClick={() => toggleFAQ(index)}
                >
                  <span>{faq.question}</span>
                  <span
                    className="faq-icon"
                    style={{
                      fontSize: "1.5rem",
                      fontWeight: 300,
                      color: "#FF6B35",
                    }}
                  >
                    {openIndex === index ? "−" : "+"}
                  </span>
                </div>
                <div
                  className="faq-answer"
                  style={{
                    padding: "0 0 1.5rem 0",
                    display: openIndex === index ? "block" : "none",
                  }}
                >
                  <p style={{ color: "#666", lineHeight: 1.6, margin: 0 }}>
                    {faq.answer}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Right Column */}
          <div className="faq-column">
            {faqs.slice(Math.ceil(faqs.length / 2)).map((faq, index) => {
              const actualIndex = index + Math.ceil(faqs.length / 2);
              return (
                <div key={actualIndex} className="faq-item-editable">
                  <div
                    className="faq-question"
                    style={{
                      width: "100%",
                      textAlign: "left",
                      background: "none",
                      border: "none",
                      padding: "1.5rem 0",
                      fontSize: "1.1rem",
                      fontWeight: 600,
                      color: "#444",
                      cursor: "pointer",
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      borderBottom: "1px solid #e0e0e0",
                    }}
                    onClick={() => toggleFAQ(actualIndex)}
                  >
                    <span>{faq.question}</span>
                    <span
                      className="faq-icon"
                      style={{
                        fontSize: "1.5rem",
                        fontWeight: 300,
                        color: "#FF6B35",
                      }}
                    >
                      {openIndex === actualIndex ? "−" : "+"}
                    </span>
                  </div>
                  <div
                    className="faq-answer"
                    style={{
                      padding: "0 0 1.5rem 0",
                      display: openIndex === actualIndex ? "block" : "none",
                    }}
                  >
                    <p style={{ color: "#666", lineHeight: 1.6, margin: 0 }}>
                      {faq.answer}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
