import { MessageCircle } from "lucide-react";

export function Problems() {
  return (
    <section
      className="bg-[#0B1F3A] text-white py-16 lg:py-24"
      aria-labelledby="problems-heading"
    >
      <div className="container mx-auto px-4">
        {/* Cabeçalho */}
        <header className="max-w-2xl mx-auto text-center space-y-4 mb-12">
          <span className="text-[#C9A227] font-semibold tracking-widest uppercase text-sm">
            Direitos Trabalhistas
          </span>

          <h2
            id="problems-heading"
            className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight"
          >
            Você passou por alguma dessas situações?
          </h2>

          <p className="text-gray-300 text-lg">
            Se você se identifica com algum dos casos abaixo, pode ter direito a
            receber valores que não foram pagos corretamente.
          </p>
        </header>

        {/* Lista de problemas */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {problemsList.map((problem, index) => (
            <article
              key={index}
              className="
                bg-[#1E3A5F] 
                border 
                border-[#27496D] 
                p-6 
                rounded-xl 
                hover:border-[#C9A227] 
                hover:scale-[1.02] 
                transition-all 
                duration-300
              "
            >
              <div className="flex items-start gap-3">
                {/* Ícone check */}
                <div
                  className="
                  min-w-[28px] 
                  h-[28px] 
                  rounded-full 
                  bg-[#C9A227] 
                  flex 
                  items-center 
                  justify-center 
                  text-[#0B1F3A] 
                  font-bold
                "
                >
                  ✓
                </div>

                <p className="text-gray-300 leading-relaxed">{problem}</p>
              </div>
            </article>
          ))}
        </div>

        {/* CTA */}
        <div className="flex justify-center mt-12">
          <a
            href="#"
            target="_blank"
            className="
              inline-flex 
              items-center 
              gap-2 
              bg-[#C9A227] 
              text-[#0B1F3A] 
              px-8 
              py-4 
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
            Falar com Advogado Agora
          </a>
        </div>
      </div>
    </section>
  );
}

/* Lista reutilizável */
const problemsList = [
  "Foi demitido sem receber todos os direitos trabalhistas corretamente.",
  "Trabalhou horas extras e não recebeu o pagamento devido.",
  "Não recebeu FGTS, férias ou 13º salário corretamente.",
  "Sofreu assédio moral ou pressão indevida no ambiente de trabalho.",
  "Foi demitido grávida ou durante estabilidade no emprego.",
  "Teve descontos indevidos no salário ou benefícios.",
];
