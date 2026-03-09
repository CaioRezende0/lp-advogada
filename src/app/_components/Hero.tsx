import barberImg from "../../../public/images/barber.png";
import Image from "next/image";
import { MessageCircle } from "lucide-react";

export function Hero() {
  return (
    <section className="relative bg-[#0F0F0F] text-white overflow-hidden">
      {/* Background mobile */}
      <div className="lg:hidden absolute inset-0">
        <Image
          src={barberImg}
          alt="Barbeiro realizando corte"
          fill
          sizes="100vw"
          quality={100}
          priority
          className="object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-black/70"></div>
      </div>

      <div className="container mx-auto px-4 pt-20 pb-20 relative">
        <article className="grid grid-cols-1 lg:grid-cols-2 items-center gap-12">
          {/* Texto */}
          <div className="space-y-6 max-w-xl">
            <span className="text-[#C59D5F] font-semibold tracking-widest uppercase text-sm">
              Barbearia Premium
            </span>

            <h1
              className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight"
              data-aos="fade-down"
            >
              Corte Masculino <br />
              <span className="text-[#C59D5F]">Com Estilo e Precisão</span>
            </h1>

            <p
              className="text-gray-300 text-lg leading-relaxed"
              data-aos="fade-right"
            >
              Experimente um atendimento profissional em um ambiente moderno.
              Cortes clássicos e modernos para valorizar seu visual.
            </p>

            {/* CTA */}
            <a
              target="_blank"
              href="#"
              className="inline-flex items-center gap-2 bg-[#C59D5F] text-black px-6 py-3 rounded-lg font-semibold hover:scale-105 hover:shadow-lg transition-all duration-300"
            >
              <MessageCircle className="w-5 h-5" />
              Agendar pelo WhatsApp
            </a>

            {/* Oferta */}
            <div className="flex items-center gap-3 pt-2">
              <span className="bg-[#C59D5F] text-black text-xs font-bold px-3 py-1 rounded-full">
                NOVO CLIENTE
              </span>

              <p className="text-sm text-gray-300">
                Ganhe <b>5% de desconto</b> no primeiro corte
              </p>
            </div>
          </div>

          {/* Imagem desktop */}
          <div className="hidden lg:block relative h-[500px]">
            <Image
              src={barberImg}
              alt="Barbeiro realizando corte"
              fill
              sizes="50vw"
              quality={100}
              priority
              className="object-contain"
            />
          </div>
        </article>
      </div>
    </section>
  );
}
