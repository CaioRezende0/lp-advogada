import Link from "next/link";
import { MessageCircle, ShieldCheck, Clock, Lock } from "lucide-react";

export function CTA() {
  return (
    <section
      className="
        bg-[#0B1F3A] 
        py-24 
        text-white 
        relative 
        overflow-hidden
      "
      id="contato"
    >
      {/* Glow decorativo */}
      <div
        className="
          absolute 
          inset-0 
          bg-gradient-to-r 
          from-[#C9A227]/10 
          via-transparent 
          to-[#C9A227]/10
          pointer-events-none
        "
      />

      <div className="container mx-auto px-4 relative">
        {/* Card central */}
        <div
          className="
            bg-[#0F2A4A]
            border
            border-[#1E3A5F]
            rounded-3xl
            p-10
            md:p-14
            text-center
            max-w-4xl
            mx-auto
            relative
            shadow-xl
          "
        >
          {/* Tag superior */}
          <span className="text-[#C9A227] uppercase tracking-widest text-sm">
            Atendimento Jurídico Especializado
          </span>

          {/* Headline forte */}
          <h2
            className="
              text-3xl 
              md:text-4xl 
              lg:text-5xl 
              font-bold 
              mt-4 
              leading-tight
            "
          >
            Fale agora com um advogado e
            <span className="text-[#C9A227]"> defenda seus direitos</span>
          </h2>

          {/* Texto */}
          <p
            className="
              text-[#94A3B8] 
              mt-6 
              max-w-2xl 
              mx-auto 
              leading-relaxed
              text-lg
            "
          >
            Receba orientação jurídica profissional, com análise detalhada do
            seu caso e total transparência em cada etapa do atendimento.
          </p>

          {/* Botões */}
          <div
            className="
              mt-10 
              flex 
              flex-col 
              sm:flex-row 
              items-center 
              justify-center 
              gap-4
            "
          >
            {/* WhatsApp principal */}
            <Link
              href="https://wa.me/5511999999999"
              target="_blank"
              className="
                flex 
                items-center 
                gap-3 
                bg-[#C9A227] 
                hover:bg-[#B8961F] 
                text-[#0B1F3A] 
                font-semibold 
                px-10 
                py-5 
                rounded-xl 
                transition-all 
                duration-300 
                shadow-lg 
                hover:scale-105
              "
            >
              <MessageCircle className="w-5 h-5" />
              Falar com um advogado agora
            </Link>

            {/* Botão secundário */}
            <Link
              href="#servicos"
              className="
                border 
                border-[#1E3A5F] 
                hover:border-[#C9A227] 
                text-white 
                px-8 
                py-5 
                rounded-xl 
                transition-all 
                duration-300 
                hover:text-[#C9A227]
              "
            >
              Ver áreas de atuação
            </Link>
          </div>

          {/* Prova social visual */}
          <div
            className="
              flex 
              flex-wrap 
              items-center 
              justify-center 
              gap-6 
              mt-10 
              text-sm 
              text-[#94A3B8]
            "
          >
            <span className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-[#C9A227]" />
              Atendimento rápido
            </span>

            <span className="flex items-center gap-2">
              <Lock className="w-4 h-4 text-[#C9A227]" />
              Sigilo absoluto
            </span>

            <span className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#C9A227]" />
              Análise profissional
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
