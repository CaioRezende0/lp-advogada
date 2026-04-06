import Image from "next/image";
import about1 from "../../../public/images/atemdimento.png";
import about2 from "../../../public/images/tribunal.png";
import { Check, MapPin, MessageCircle } from "lucide-react";

export function About() {
  return (
    <section
      className="bg-[#1E3A5F] py-20 text-white"
      aria-labelledby="about-heading"
    >
      <div className="container px-4 mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
          {/* Imagens */}
          <div className="relative">
            <div
              className="relative w-full h-[550px] rounded-2xl overflow-hidden shadow-lg"
              data-aos="fade-right"
            >
              <Image
                src={about2}
                alt="Advogado trabalhista atendendo cliente"
                fill
                quality={100}
                className="object-cover
                object-[center_top]
                hover:scale-105 
                duration-300"
                priority
              />
            </div>

            <div
              className="
                absolute 
                w-44 
                h-44 
                right-6 
                -bottom-10 
                border-4 
                border-[#0B1F3A] 
                rounded-xl 
                overflow-hidden 
                shadow-xl
              "
              data-aos="fade-left"
            >
              <Image
                src={about1}
                alt="Advogado analisando documentos jurídicos"
                fill
                quality={100}
                className="object-cover"
                priority
              />
            </div>
          </div>

          {/* Texto */}
          <div className="space-y-6 mt-10 lg:mt-0 max-w-xl">
            <span className="text-[#C9A227] uppercase tracking-widest text-sm font-semibold">
              Sobre o Advogado
            </span>

            <h2
              id="about-heading"
              className="text-4xl lg:text-5xl font-bold leading-tight"
            >
              Especialista em{" "}
              <span className="text-[#C9A227]">Direito Trabalhista</span>
            </h2>

            <p className="text-gray-200 leading-relaxed">
              Atuamos com foco em <strong>direito trabalhista</strong>,
              oferecendo atendimento especializado para trabalhadores que
              tiveram seus <strong>direitos trabalhistas violados</strong>.
              Nosso objetivo é garantir que cada cliente receba tudo o que é seu
              por lei.
            </p>

            <p className="text-gray-200 leading-relaxed">
              Com atendimento humanizado e análise detalhada de cada caso,
              buscamos sempre as melhores soluções jurídicas para proteger seus
              direitos e oferecer segurança durante todo o processo.
            </p>

            {/* Benefícios */}
            <ul className="space-y-4 pt-2">
              <li className="flex items-center gap-3">
                <Check className="text-[#C9A227] w-5 h-5" />
                Mais de 10 anos de experiência em direito trabalhista
              </li>

              <li className="flex items-center gap-3">
                <Check className="text-[#C9A227] w-5 h-5" />
                Atendimento rápido e totalmente sigiloso
              </li>

              <li className="flex items-center gap-3">
                <Check className="text-[#C9A227] w-5 h-5" />
                Registro ativo na OAB e atuação especializada
              </li>
            </ul>

            {/* Botões */}
            <div className="flex flex-wrap gap-4 pt-4">
              <a
                href="#"
                target="_blank"
                className="
                  bg-[#C9A227] 
                  text-[#0B1F3A] 
                  flex 
                  items-center 
                  gap-2 
                  px-6 
                  py-3 
                  rounded-lg 
                  font-semibold 
                  hover:bg-[#B8961F]
                  hover:scale-105 
                  transition
                "
              >
                <MessageCircle className="w-5 h-5" />
                Falar com Advogado
              </a>

              <a
                href="#"
                className="
                  border 
                  border-[#C9A227] 
                  text-[#C9A227] 
                  flex 
                  items-center 
                  gap-2 
                  px-6 
                  py-3 
                  rounded-lg 
                  font-semibold 
                  hover:bg-[#C9A227] 
                  hover:text-[#0B1F3A] 
                  transition
                "
              >
                <MapPin className="w-5 h-5" />
                Ver Localização
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
