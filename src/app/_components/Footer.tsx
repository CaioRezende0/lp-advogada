import {
  Facebook,
  Instagram,
  MapPin,
  Phone,
  MessageCircle,
  Mail,
  Clock,
  ShieldCheck,
} from "lucide-react";

const practiceAreas = [
  { name: "Direito Trabalhista" },
  { name: "Direito Previdenciário" },
  { name: "Direito Civil" },
  { name: "Direito de Família" },
  { name: "Direito do Consumidor" },
  { name: "Direito Empresarial" },
];

export function Footer() {
  return (
    <section className="bg-[#0B1F3A] py-16 text-white">
      <div className="container mx-auto px-4">
        {/* Áreas de atuação */}
        <div className="border-b border-white/10 pb-10">
          <h4 className="text-3xl font-bold mb-10 text-center">
            Áreas de Atuação
          </h4>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {practiceAreas.map((item, index) => (
              <div
                key={index}
                className="
                  bg-[#0F2A4A]
                  border
                  border-[#1E3A5F]
                  rounded-xl
                  py-6
                  flex
                  items-center
                  justify-center
                  text-sm
                  font-semibold
                  text-[#94A3B8]
                  hover:border-[#C9A227]
                  hover:text-white
                  transition
                "
              >
                {item.name}
              </div>
            ))}
          </div>
        </div>

        {/* Conteúdo */}
        <footer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mt-12">
          {/* Marca */}
          <div>
            <h3 className="text-2xl font-bold mb-3">Escritório de Advocacia</h3>

            <p className="text-[#94A3B8] mb-5 leading-relaxed">
              Atuamos com responsabilidade, ética e comprometimento, oferecendo
              soluções jurídicas eficientes para proteger os direitos e
              interesses de nossos clientes.
            </p>

            <a
              href="https://wa.me/5511999999999"
              target="_blank"
              className="
                inline-flex
                items-center
                gap-2
                bg-[#C9A227]
                text-[#0B1F3A]
                px-5
                py-3
                rounded-lg
                font-semibold
                hover:scale-105
                transition
              "
            >
              <MessageCircle className="w-5 h-5" />
              Falar com um advogado
            </a>
          </div>

          {/* Contatos */}
          <div>
            <h3 className="text-2xl font-bold mb-4">Contato</h3>

            <div className="space-y-3 text-[#94A3B8]">
              <p className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#C9A227]" />
                (11) 99999-9999
              </p>

              <p className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#C9A227]" />
                Rua Exemplo, 123 - Centro
              </p>

              <p className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#C9A227]" />
                contato@advocacia.com
              </p>
            </div>
          </div>

          {/* Horário */}
          <div>
            <h3 className="text-2xl font-bold mb-4">Atendimento</h3>

            <div className="space-y-3 text-[#94A3B8]">
              <p className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#C9A227]" />
                Seg a Sex — 08:00 às 18:00
              </p>

              <p className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#C9A227]" />
                Sigilo e atendimento profissional
              </p>
            </div>
          </div>

          {/* Redes sociais */}
          <div>
            <h3 className="text-2xl font-bold mb-4">Redes Sociais</h3>

            <p className="text-[#94A3B8] mb-4">
              Acompanhe conteúdos jurídicos e atualizações.
            </p>

            <div className="flex gap-4">
              <a
                href="#"
                className="
                  bg-[#0F2A4A]
                  p-3
                  rounded-full
                  hover:bg-[#C9A227]
                  hover:text-[#0B1F3A]
                  transition
                "
              >
                <Facebook className="w-5 h-5" />
              </a>

              <a
                href="#"
                className="
                  bg-[#0F2A4A]
                  p-3
                  rounded-full
                  hover:bg-[#C9A227]
                  hover:text-[#0B1F3A]
                  transition
                "
              >
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>
        </footer>

        {/* Linha legal obrigatória */}
        <div
          className="
            border-t
            border-white/10
            mt-12
            pt-6
            text-center
            text-[#64748B]
            text-sm
            space-y-2
          "
        >
          <p>
            © {new Date().getFullYear()} Escritório de Advocacia — Todos os
            direitos reservados.
          </p>

          <p>Advogado Responsável: Nome do Advogado — OAB/SP 000000</p>

          <div className="flex justify-center gap-6">
            <a href="#" className="hover:text-[#C9A227] transition">
              Política de Privacidade
            </a>

            <a href="#" className="hover:text-[#C9A227] transition">
              Termos de Uso
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
