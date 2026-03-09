import Image from "next/image";
import {
  Facebook,
  Instagram,
  MapPin,
  Phone,
  MessageCircle,
} from "lucide-react";

const brands = [
  { name: "Uppercut Deluxe" },
  { name: "Layrite" },
  { name: "Reuzel" },
  { name: "American Crew" },
  { name: "Barber Mind" },
  { name: "Don Alcides" },
];

export function Footer() {
  return (
    <section className="bg-[#0F0F0F] py-16 text-white">
      <div className="container mx-auto px-4">
        {/* Marcas */}
        <div className="border-b border-white/10 pb-10">
          <h4 className="text-3xl font-bold mb-10 text-center">
            Produtos que Utilizamos
          </h4>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {brands.map((item, index) => (
              <div
                key={index}
                className="bg-[#1A1A1A] border border-gray-800 rounded-xl py-6 flex items-center justify-center text-sm font-semibold text-gray-300 hover:border-[#C59D5F] hover:text-white transition"
              >
                {item.name}
              </div>
            ))}
          </div>
        </div>

        {/* Conteúdo */}
        <footer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 mt-12">
          {/* Marca */}
          <div>
            <h3 className="text-2xl font-bold mb-3">Barbearia Prime</h3>

            <p className="text-gray-400 mb-5 leading-relaxed">
              Estilo, tradição e precisão em cada corte. Oferecemos uma
              experiência completa de cuidado masculino em um ambiente moderno e
              profissional.
            </p>

            <a
              href="#"
              className="inline-flex items-center gap-2 bg-[#C59D5F] text-black px-5 py-3 rounded-lg font-semibold hover:scale-105 transition"
            >
              <MessageCircle className="w-5 h-5" />
              Agendar no WhatsApp
            </a>
          </div>

          {/* Contatos */}
          <div>
            <h3 className="text-2xl font-bold mb-4">Contato</h3>

            <div className="space-y-3 text-gray-400">
              <p className="flex items-center gap-2">
                <Phone className="w-4 h-4" />
                (11) 99999-9999
              </p>

              <p className="flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                Rua Exemplo, 123 - Centro
              </p>

              <p>atendimento@barbeariaprime.com</p>
            </div>
          </div>

          {/* Redes sociais */}
          <div>
            <h3 className="text-2xl font-bold mb-4">Redes Sociais</h3>

            <p className="text-gray-400 mb-4">
              Acompanhe nosso trabalho e novidades.
            </p>

            <div className="flex gap-4">
              <a
                href="#"
                className="bg-[#1A1A1A] p-3 rounded-full hover:bg-[#C59D5F] hover:text-black transition"
              >
                <Facebook className="w-5 h-5" />
              </a>

              <a
                href="#"
                className="bg-[#1A1A1A] p-3 rounded-full hover:bg-[#C59D5F] hover:text-black transition"
              >
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>
        </footer>

        {/* Copyright */}
        <div className="border-t border-white/10 mt-12 pt-6 text-center text-gray-500 text-sm">
          © {new Date().getFullYear()} Barbearia Prime — Todos os direitos
          reservados.
        </div>
      </div>
    </section>
  );
}
