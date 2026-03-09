"use client";

import useEmblaCarousel from "embla-carousel-react";
import {
  ChevronLeft,
  ChevronRight,
  Scissors,
  Sparkles,
  User,
  Clock,
  MessageCircle,
} from "lucide-react";

const services = [
  {
    title: "Corte Masculino",
    description:
      "Cortes modernos e clássicos realizados com técnica e precisão para valorizar seu estilo.",
    duration: "40 min",
    icon: <Scissors />,
    linkText:
      "Olá, vi no site sobre Corte Masculino e gostaria de agendar um horário.",
  },
  {
    title: "Barba Completa",
    description:
      "Modelagem profissional com toalha quente, navalha e finalização com produtos premium.",
    duration: "30 min",
    icon: <User />,
    linkText:
      "Olá, vi no site sobre Barba Completa e gostaria de agendar um horário.",
  },
  {
    title: "Combo Corte + Barba",
    description:
      "Experiência completa para renovar seu visual com corte e barba perfeitamente alinhados.",
    duration: "1h",
    icon: <Sparkles />,
    linkText:
      "Olá, vi no site sobre Combo Corte + Barba e gostaria de agendar um horário.",
  },
  {
    title: "Acabamento",
    description:
      "Ajuste rápido para manter seu corte alinhado com acabamento na navalha.",
    duration: "20 min",
    icon: <Scissors />,
    linkText:
      "Olá, vi no site sobre Acabamento e gostaria de mais informações.",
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
    <section className="bg-[#0F0F0F] py-20 text-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-14">
          <span className="text-[#C59D5F] uppercase tracking-widest text-sm">
            Nossos Serviços
          </span>

          <h2 className="text-4xl font-bold mt-2">
            Serviços de Barbearia Premium
          </h2>

          <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
            Oferecemos serviços completos de barbearia para garantir estilo,
            cuidado e confiança em cada atendimento.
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
                  <article className="bg-[#1A1A1A] rounded-2xl p-6 space-y-5 h-full flex flex-col hover:border hover:border-[#C59D5F] transition">
                    <div className="flex items-start gap-4">
                      <span className="text-[#C59D5F]">{item.icon}</span>

                      <div>
                        <h3 className="font-bold text-xl">{item.title}</h3>

                        <p className="text-gray-400 text-sm mt-1">
                          {item.description}
                        </p>
                      </div>
                    </div>

                    <div className="border-t border-gray-700 pt-4 flex items-center justify-between mt-auto">
                      <div className="flex items-center gap-2 text-sm text-gray-300">
                        <Clock className="w-4 h-4" />
                        <span>{item.duration}</span>
                      </div>

                      <a
                        href={`https://wa.me/5599999999999?text=${encodeURIComponent(
                          item.linkText,
                        )}`}
                        target="_blank"
                        className="flex items-center gap-2 text-[#C59D5F] hover:text-white transition"
                      >
                        <MessageCircle className="w-5 h-5" />
                        Agendar
                      </a>
                    </div>
                  </article>
                </div>
              ))}
            </div>
          </div>

          <button
            onClick={scrollPrev}
            className="bg-white flex items-center justify-center rounded-full shadow-lg w-10 h-10 absolute top-1/2 left-1 -translate-y-1/2 -translate-x-1/2 z-10"
          >
            <ChevronLeft className="w-6 h-6 text-gray-700" />
          </button>

          <button
            onClick={scrollNext}
            className="bg-white flex items-center justify-center rounded-full shadow-lg w-10 h-10 absolute top-1/2 right-1 -translate-y-1/2 translate-x-1/2 z-10"
          >
            <ChevronRight className="w-6 h-6 text-gray-700" />
          </button>
        </div>
      </div>
    </section>
  );
}
