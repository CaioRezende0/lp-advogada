"use client";

import useEmblaCarousel from "embla-carousel-react";
import Image from "next/image";
import cliente1 from "../../../public/images/cliente-1.jpg";
import cliente2 from "../../../public/images/cliente-2.jpg";
import cliente3 from "../../../public/images/cliente-3.jpg";

import { ChevronLeft, ChevronRight, Star } from "lucide-react";

const testimonials = [
  {
    content:
      "Melhor barbearia da região! Atendimento impecável e o corte ficou exatamente como eu queria. Ambiente muito profissional.",
    author: "Carlos Henrique",
    role: "Cliente",
    image: cliente1,
  },
  {
    content:
      "Sempre corto meu cabelo aqui. Os barbeiros são muito experientes e o atendimento é diferenciado. Recomendo para quem quer qualidade.",
    author: "Rafael Mendes",
    role: "Cliente",
    image: cliente2,
  },
  {
    content:
      "Experiência sensacional! Fiz o combo corte + barba e saí totalmente satisfeito. Ambiente moderno e atendimento top.",
    author: "Lucas Oliveira",
    role: "Cliente",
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
    <section className="bg-[#0F0F0F] py-20 text-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-14">
          <span className="text-[#C59D5F] uppercase tracking-widest text-sm">
            Depoimentos
          </span>

          <h2 className="text-4xl font-bold mt-2">
            O que nossos clientes dizem
          </h2>

          <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
            Veja a experiência de quem já passou pela nossa barbearia e aprovou
            nossos serviços.
          </p>
        </div>

        <div className="max-w-4xl mx-auto relative">
          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex">
              {testimonials.map((item, index) => (
                <div key={index} className="flex-[0_0_100%] min-w-0 px-3">
                  <article className="bg-[#1A1A1A] rounded-2xl p-8 space-y-6 flex flex-col items-center text-center">
                    {/* Avatar */}
                    <div className="relative w-20 h-20">
                      <Image
                        src={item.image}
                        alt={item.author}
                        fill
                        sizes="80px"
                        className="object-cover rounded-full border-2 border-[#C59D5F]"
                      />
                    </div>

                    {/* Stars */}
                    <div className="flex gap-1 text-[#C59D5F]">
                      <Star className="w-4 h-4 fill-[#C59D5F]" />
                      <Star className="w-4 h-4 fill-[#C59D5F]" />
                      <Star className="w-4 h-4 fill-[#C59D5F]" />
                      <Star className="w-4 h-4 fill-[#C59D5F]" />
                      <Star className="w-4 h-4 fill-[#C59D5F]" />
                    </div>

                    {/* Depoimento */}
                    <p className="text-gray-300 leading-relaxed max-w-xl">
                      "{item.content}"
                    </p>

                    {/* Autor */}
                    <div>
                      <p className="font-bold text-lg">{item.author}</p>
                      <p className="text-gray-400 text-sm">{item.role}</p>
                    </div>
                  </article>
                </div>
              ))}
            </div>
          </div>

          {/* Botões */}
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
