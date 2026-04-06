import lawyerImg from "../../../public/images/lawyer.png";
import Image from "next/image";
import { MessageCircle } from "lucide-react";

export function Hero() {
  return (
    <section className="relative bg-[#081a31] text-white overflow-hidden">
      {/* Background mobile */}
      <div className="lg:hidden absolute inset-0">
        <Image
          src={lawyerImg}
          alt="Advogado atendendo cliente"
          fill
          sizes="100vw"
          quality={100}
          priority
          className="object-cover opacity-40"
        />

        {/* Overlay azul escuro */}
        <div className="absolute inset-0 bg-[#0B1F3A]/80"></div>
      </div>

      <div className="container mx-auto px-4 pt-20 pb-20 relative">
        <article className="grid grid-cols-1 lg:grid-cols-2 items-center gap-12">
          {/* Texto */}
          <div className="space-y-6 max-w-xl">
            <span className="text-[#C9A227] font-semibold tracking-widest uppercase text-sm">
              Advogado Trabalhista Especialista
            </span>

            <h1
              className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight"
              data-aos="fade-down"
            >
              Seus Direitos Trabalhistas <br />
              <span className="text-[#C9A227]">Foram Violados?</span>
            </h1>

            <p
              className="text-gray-300 text-lg leading-relaxed"
              data-aos="fade-right"
            >
              Atendimento rápido e especializado para trabalhadores que tiveram
              seus direitos desrespeitados. Saiba como garantir o que é seu por
              lei.
            </p>

            {/* CTA */}
            <a
              target="_blank"
              href="#"
              className="
                inline-flex 
                items-center 
                gap-2 
                bg-[#C9A227] 
                text-[#0B1F3A]
                px-6 
                py-3 
                rounded-lg 
                font-semibold 
                hover:bg-[#B8961F]
                hover:scale-105 
                hover:shadow-lg 
                transition-all 
                duration-300
              "
            >
              <MessageCircle className="w-5 h-5" />
              Falar com Advogado no WhatsApp
            </a>

            {/* Oferta */}
            <div className="flex items-center gap-3 pt-2">
              <span
                className="
                bg-[#C9A227] 
                text-[#0B1F3A] 
                text-xs 
                font-bold 
                px-3 
                py-1 
                rounded-full
              "
              >
                CONSULTA INICIAL
              </span>

              <p className="text-sm text-gray-300">
                Atendimento rápido e sigiloso
              </p>
            </div>
          </div>

          {/* Imagem desktop */}
          <div className="hidden lg:block relative h-[600px]">
            <Image
              src={lawyerImg}
              alt="Advogado atendendo cliente"
              fill
              sizes="50vw"
              quality={100}
              priority
              className="object-contain bg-white rounded-2xl shadow-lg"
            />
          </div>
        </article>
      </div>
    </section>
  );
}
