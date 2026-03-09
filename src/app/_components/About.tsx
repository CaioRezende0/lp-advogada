import Image from "next/image";
import about1 from "../../../public/images/about-1.png";
import about2 from "../../../public/images/about-2.png";
import { Check, MapPin, MessageCircle } from "lucide-react";

export function About() {
  return (
    <section className="bg-[#111111] py-20 text-white">
      <div className="container px-4 mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
          {/* Imagens */}
          <div className="relative">
            <div
              className="relative w-full h-[420px] rounded-2xl overflow-hidden"
              data-aos="fade-right"
            >
              <Image
                src={about2}
                alt="Barbeiro realizando corte"
                fill
                quality={100}
                className="object-cover hover:scale-105 duration-300"
                priority
              />
            </div>

            <div
              className="absolute w-44 h-44 right-6 -bottom-10 border-4 border-[#111111] rounded-xl overflow-hidden shadow-xl"
              data-aos="fade-left"
            >
              <Image
                src={about1}
                alt="Barbeiro modelando barba"
                fill
                quality={100}
                className="object-cover"
                priority
              />
            </div>
          </div>

          {/* Texto */}
          <div className="space-y-6 mt-10 lg:mt-0 max-w-xl">
            <span className="text-[#C59D5F] uppercase tracking-widest text-sm font-semibold">
              Sobre a Barbearia
            </span>

            <h2 className="text-4xl lg:text-5xl font-bold leading-tight">
              Tradição, Estilo e{" "}
              <span className="text-[#C59D5F]">Precisão</span>
            </h2>

            <p className="text-gray-300 leading-relaxed">
              Nossa barbearia oferece uma experiência completa de cuidado
              masculino. Unimos técnicas tradicionais de barbearia com um
              ambiente moderno e atendimento profissional para garantir cortes
              impecáveis e barbas perfeitamente alinhadas.
            </p>

            <p className="text-gray-300 leading-relaxed">
              Aqui cada cliente recebe atenção personalizada para sair com um
              visual renovado e confiança elevada.
            </p>

            {/* Benefícios */}
            <ul className="space-y-4 pt-2">
              <li className="flex items-center gap-3">
                <Check className="text-[#C59D5F] w-5 h-5" />
                Mais de 8 anos de experiência
              </li>

              <li className="flex items-center gap-3">
                <Check className="text-[#C59D5F] w-5 h-5" />
                Profissionais especializados
              </li>

              <li className="flex items-center gap-3">
                <Check className="text-[#C59D5F] w-5 h-5" />
                Produtos premium para cabelo e barba
              </li>
            </ul>

            {/* Botões */}
            <div className="flex flex-wrap gap-4 pt-4">
              <a
                href="#"
                className="bg-[#C59D5F] text-black flex items-center gap-2 px-6 py-3 rounded-lg font-semibold hover:scale-105 transition"
              >
                <MessageCircle className="w-5 h-5" />
                Agendar pelo WhatsApp
              </a>

              <a
                href="#"
                className="border border-[#C59D5F] text-[#C59D5F] flex items-center gap-2 px-6 py-3 rounded-lg font-semibold hover:bg-[#C59D5F] hover:text-black transition"
              >
                <MapPin className="w-5 h-5" />
                Ver localização
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
