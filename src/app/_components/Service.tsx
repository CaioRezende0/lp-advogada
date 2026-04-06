"use client";

import useEmblaCarousel from "embla-carousel-react";
import {
  ChevronLeft,
  ChevronRight,
  FileText,
  Scale,
  AlertTriangle,
  Briefcase,
  MessageCircle,
} from "lucide-react";

const services = [
  {
    title: "Rescisão Trabalhista",
    description:
      "Análise completa da sua rescisão para garantir que todos os valores foram pagos corretamente.",
    icon: <FileText />,
    linkText:
      "Olá, vi no site sobre Rescisão Trabalhista e gostaria de falar com um advogado.",
  },
  {
    title: "Horas Extras",
    description:
      "Verificação de horas extras não pagas e cálculo correto dos valores devidos ao trabalhador.",
    icon: <Scale />,
    linkText:
      "Olá, vi no site sobre Horas Extras e gostaria de tirar uma dúvida.",
  },
  {
    title: "Assédio Moral",
    description:
      "Atendimento especializado para casos de assédio moral e pressão indevida no ambiente de trabalho.",
    icon: <AlertTriangle />,
    linkText:
      "Olá, vi no site sobre Assédio Moral e gostaria de falar com um advogado.",
  },
  {
    title: "FGTS e Verbas Rescisórias",
    description:
      "Conferência de FGTS, férias, 13º salário e demais direitos trabalhistas não pagos corretamente.",
    icon: <Briefcase />,
    linkText:
      "Olá, vi no site sobre FGTS e Verbas Rescisórias e gostaria de mais informações.",
  },
];

export function Service() {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: false,
    align: "start",
    slidesToScroll: 1,
    breakpoints: {
      "(min-width: 768px)": { slidesToScroll: 3 },
    },
  });

  function scrollPrev() {
    emblaApi?.scrollPrev();
  }

  function scrollNext() {
    emblaApi?.scrollNext();
  }

  return (
    <section
      className="bg-[#0B1F3A] py-20 text-white"
      aria-labelledby="services-heading"
    >
      <div className="container mx-auto px-4">
        {/* Cabeçalho */}
        <div className="text-center mb-14">
          <span className="text-[#C9A227] uppercase tracking-widest text-sm">
            Áreas de Atuação
          </span>

          <h2 id="services-heading" className="text-4xl font-bold mt-2">
            Como Podemos Ajudar Você
          </h2>

          <p className="text-gray-300 mt-4 max-w-2xl mx-auto">
            Atuamos com foco em direito trabalhista, oferecendo suporte
            especializado para trabalhadores que tiveram seus direitos
            desrespeitados.
          </p>
        </div>

        <div className="relative">
          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex">
              {services.map((item, index) => (
                <div
                  key={index}
                  className="flex-[0_0_100%] min-w-0 md:flex-[0_0_calc(100%/3)] px-3"
                >
                  <article
                    className="
                      bg-[#1E3A5F] 
                      rounded-2xl 
                      p-6 
                      space-y-5 
                      h-full 
                      flex 
                      flex-col 
                      border 
                      border-[#27496D]
                      hover:border-[#C9A227] 
                      transition
                    "
                  >
                    <div className="flex items-start gap-4">
                      <span className="text-[#C9A227]">{item.icon}</span>

                      <div>
                        <h3 className="font-bold text-xl">{item.title}</h3>

                        <p className="text-gray-300 text-sm mt-1">
                          {item.description}
                        </p>
                      </div>
                    </div>

                    <div
                      className="
                      border-t 
                      border-[#27496D] 
                      pt-4 
                      flex 
                      items-center 
                      justify-end 
                      mt-auto
                    "
                    >
                      <a
                        href={`https://wa.me/5599999999999?text=${encodeURIComponent(
                          item.linkText,
                        )}`}
                        target="_blank"
                        className="
                          flex 
                          items-center 
                          gap-2 
                          text-[#C9A227] 
                          hover:text-white 
                          transition
                        "
                      >
                        <MessageCircle className="w-5 h-5" />
                        Falar com Advogado
                      </a>
                    </div>
                  </article>
                </div>
              ))}
            </div>
          </div>

          {/* Botão anterior */}
          <button
            onClick={scrollPrev}
            className="
              bg-[#1E3A5F] 
              flex 
              items-center 
              justify-center 
              rounded-full 
              shadow-lg 
              w-10 
              h-10 
              absolute 
              top-1/2 
              left-1 
              -translate-y-1/2 
              -translate-x-1/2 
              z-10
              border 
              border-[#C9A227]
              hover:bg-[#C9A227]
              hover:text-[#0B1F3A]
              transition
            "
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          {/* Botão próximo */}
          <button
            onClick={scrollNext}
            className="
              bg-[#1E3A5F] 
              flex 
              items-center 
              justify-center 
              rounded-full 
              shadow-lg 
              w-10 
              h-10 
              absolute 
              top-1/2 
              right-1 
              -translate-y-1/2 
              translate-x-1/2 
              z-10
              border 
              border-[#C9A227]
              hover:bg-[#C9A227]
              hover:text-[#0B1F3A]
              transition
            "
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>
      </div>
    </section>
  );
}
