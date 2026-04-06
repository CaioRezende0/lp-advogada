"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "Como funciona o primeiro atendimento jurídico?",
    answer:
      "O primeiro atendimento é utilizado para entender o seu caso, analisar documentos e orientar sobre as melhores possibilidades jurídicas disponíveis.",
  },
  {
    question: "Preciso ir até o escritório para ser atendido?",
    answer:
      "Não necessariamente. Muitos atendimentos podem ser realizados de forma online, garantindo praticidade e agilidade no início do seu atendimento.",
  },
  {
    question: "Quanto custa contratar um advogado?",
    answer:
      "Os valores variam de acordo com o tipo de caso e sua complexidade. Após a análise inicial, é apresentado um orçamento transparente e adequado ao seu caso.",
  },
  {
    question: "Quanto tempo demora um processo?",
    answer:
      "O tempo pode variar conforme o tipo de processo e o tribunal responsável. Durante o atendimento, fornecemos uma estimativa baseada no seu caso específico.",
  },
  {
    question: "Quais documentos preciso para iniciar meu caso?",
    answer:
      "Os documentos variam conforme o tipo de ação, mas normalmente incluem documentos pessoais, comprovantes e registros relacionados ao seu problema jurídico.",
  },
];

export function FAQ() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  function toggleFAQ(index: number) {
    setActiveIndex(activeIndex === index ? null : index);
  }

  return (
    <section className="bg-[#F8FAFC] py-24 text-[#0B1F3A]" id="faq">
      <div className="container mx-auto px-4 max-w-4xl">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-[#C9A227] uppercase tracking-widest text-sm">
            Perguntas Frequentes
          </span>

          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mt-2">
            Tire suas dúvidas jurídicas
          </h2>

          <p className="text-[#475569] mt-4 max-w-2xl mx-auto">
            Respondemos as principais dúvidas para que você tenha mais segurança
            antes de iniciar seu atendimento jurídico.
          </p>
        </div>

        {/* FAQ Items */}
        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isActive = activeIndex === index;

            return (
              <div
                key={index}
                className={`
                  bg-white
                  rounded-2xl
                  border
                  overflow-hidden
                  transition
                  duration-300
                  ${
                    isActive ? "border-[#C9A227] shadow-md" : "border-[#E2E8F0]"
                  }
                `}
              >
                {/* Question */}
                <button
                  onClick={() => toggleFAQ(index)}
                  className="
                    w-full
                    flex
                    items-center
                    justify-between
                    p-6
                    text-left
                    hover:bg-[#F1F5F9]
                    transition
                  "
                >
                  <span className="font-semibold text-lg">{faq.question}</span>

                  <ChevronDown
                    className={`
                      w-5 h-5
                      transition-transform
                      duration-300
                      ${
                        isActive
                          ? "rotate-180 text-[#C9A227]"
                          : "text-[#475569]"
                      }
                    `}
                  />
                </button>

                {/* Answer */}
                <div
                  className={`
                    px-6
                    overflow-hidden
                    transition-all
                    duration-300
                    ${
                      isActive
                        ? "max-h-40 pb-6 opacity-100"
                        : "max-h-0 opacity-0"
                    }
                  `}
                >
                  <p className="text-[#475569] leading-relaxed">{faq.answer}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
