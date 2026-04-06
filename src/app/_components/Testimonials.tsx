"use client";

import useEmblaCarousel from "embla-carousel-react";
import Image from "next/image";

import cliente1 from "../../../public/images/lawyer.png";
import cliente2 from "../../../public/images/lawyer.png";
import cliente3 from "../../../public/images/lawyer.png";

import { ChevronLeft, ChevronRight, Star, Quote } from "lucide-react";

const testimonials = [
  {
    content:
      "Fui atendido com muita clareza e profissionalismo. Meu caso foi resolvido com rapidez e sempre tive suporte durante todo o processo.",
    author: "Carlos Henrique",
    role: "Cliente atendido em Direito Trabalhista",
    image: cliente1,
  },
  {
    content:
      "Excelente atendimento! O advogado explicou todos os detalhes do meu processo e me deixou muito seguro em cada etapa.",
    author: "Rafael Mendes",
    role: "Cliente atendido em Direito Previdenciário",
    image: cliente2,
  },
  {
    content:
      "Profissional extremamente competente e atencioso. Recomendo para quem precisa de um atendimento jurídico sério e eficiente.",
    author: "Lucas Oliveira",
    role: "Cliente atendido em Direito Civil",
    image: cliente3,
  },
];

export function Testimonials() {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
  });

  function scrollPrev() {
    emblaApi?.scrollPrev();
  }

  function scrollNext() {
    emblaApi?.scrollNext();
  }

  return (
    <section className="bg-[#0B1F3A] py-24 text-white" id="depoimentos">
      <div className="container mx-auto px-4">
        {/* Cabeçalho */}
        <div className="text-center mb-16">
          <span className="text-[#C9A227] uppercase tracking-widest text-sm">
            Depoimentos
          </span>

          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mt-2">
            Veja o que nossos clientes dizem
          </h2>

          <p className="text-[#94A3B8] mt-4 max-w-2xl mx-auto">
            Atendimento jurídico com seriedade, transparência e compromisso com
            resultados reais para nossos clientes.
          </p>
        </div>

        {/* Carousel */}
        <div className="max-w-4xl mx-auto relative">
          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex">
              {testimonials.map((item, index) => (
                <div key={index} className="flex-[0_0_100%] min-w-0 px-3">
                  <article
                    className="
                      bg-[#0F2A4A]
                      rounded-2xl
                      p-10
                      space-y-6
                      flex
                      flex-col
                      items-center
                      text-center
                      border
                      border-transparent
                      hover:border-[#C9A227]
                      hover:shadow-xl
                      transition
                    "
                  >
                    {/* Avatar */}
                    <div className="relative w-20 h-20">
                      <Image
                        src={item.image}
                        alt={`Foto do cliente ${item.author}`}
                        fill
                        sizes="80px"
                        className="
                          object-cover
                          rounded-full
                          border-2
                          border-[#C9A227]
                        "
                      />
                    </div>

                    {/* Stars */}
                    <div className="flex gap-1 text-[#C9A227]">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-[#C9A227]" />
                      ))}
                    </div>

                    {/* Depoimento */}
                    <p className="text-[#E2E8F0] leading-relaxed max-w-xl text-lg">
                      "{item.content}"
                    </p>

                    {/* Autor */}
                    <div>
                      <p className="font-bold text-lg">{item.author}</p>

                      <p className="text-[#94A3B8] text-sm">{item.role}</p>
                    </div>
                  </article>
                </div>
              ))}
            </div>
          </div>

          {/* Botões */}
          <button
            onClick={scrollPrev}
            className="
              bg-white
              flex
              items-center
              justify-center
              rounded-full
              shadow-lg
              w-11
              h-11
              absolute
              top-1/2
              left-0
              -translate-y-1/2
              -translate-x-1/2
              z-10
              hover:scale-110
              transition
            "
          >
            <ChevronLeft className="w-6 h-6 text-gray-700" />
          </button>

          <button
            onClick={scrollNext}
            className="
              bg-white
              flex
              items-center
              justify-center
              rounded-full
              shadow-lg
              w-11
              h-11
              absolute
              top-1/2
              right-0
              -translate-y-1/2
              translate-x-1/2
              z-10
              hover:scale-110
              transition
            "
          >
            <ChevronRight className="w-6 h-6 text-gray-700" />
          </button>
        </div>
      </div>
    </section>
  );
}
