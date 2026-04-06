import {
  ShieldCheck,
  Clock,
  Scale,
  Lock,
  Laptop,
  Users,
  MessageCircle,
} from "lucide-react";

const benefits = [
  {
    title: "Atendimento Rápido",
    description:
      "Retorno ágil para análise do seu caso e orientação inicial sem demora.",
    icon: <Clock />,
  },
  {
    title: "Sigilo Absoluto",
    description:
      "Todas as informações do seu caso são tratadas com total confidencialidade.",
    icon: <Lock />,
  },
  {
    title: "Especialista em Direito Trabalhista",
    description:
      "Atuação focada em direito trabalhista, com conhecimento atualizado da legislação.",
    icon: <Scale />,
  },
  {
    title: "Análise Personalizada",
    description:
      "Cada caso é analisado individualmente para encontrar a melhor estratégia jurídica.",
    icon: <ShieldCheck />,
  },
  {
    title: "Atendimento Online",
    description:
      "Facilidade para atendimento remoto, sem necessidade de deslocamento.",
    icon: <Laptop />,
  },
  {
    title: "Suporte Humanizado",
    description: "Acompanhamento próximo durante todas as etapas do processo.",
    icon: <Users />,
  },
];

export function Benefits() {
  return (
    <section
      className="bg-[#F8FAFC] py-20 text-[#0B1F3A]"
      aria-labelledby="benefits-heading"
    >
      <div className="container mx-auto px-4">
        {/* Cabeçalho */}
        <header className="text-center mb-14">
          <span className="text-[#C9A227] uppercase tracking-widest text-sm">
            Nossos Diferenciais
          </span>

          <h2
            id="benefits-heading"
            className="text-3xl md:text-4xl lg:text-5xl font-bold mt-2"
          >
            Por que escolher nosso escritório?
          </h2>

          <p className="text-[#475569] mt-4 max-w-2xl mx-auto">
            Trabalhamos com dedicação e compromisso para garantir que seus
            direitos trabalhistas sejam respeitados e defendidos.
          </p>
        </header>

        {/* Grid de benefícios */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((item, index) => (
            <article
              key={index}
              className="
                bg-white 
                rounded-2xl 
                p-6 
                space-y-5 
                border 
                border-[#E2E8F0]
                hover:border-[#C9A227] 
                hover:shadow-lg
                transition 
                duration-300
              "
            >
              <div className="flex items-start gap-4">
                <span className="text-[#C9A227]">{item.icon}</span>

                <div>
                  <h3 className="text-lg font-semibold">{item.title}</h3>

                  <p className="text-[#475569] text-sm mt-1">
                    {item.description}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* CTA */}
        <div className="flex justify-center mt-14">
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
