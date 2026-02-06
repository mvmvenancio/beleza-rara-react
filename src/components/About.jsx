// Importação correta da imagem para evitar erro de "caminho não encontrado"
import salaoImg from '../assets/salao-interior.jpg';

const About = () => {
  return (
    <section id="sobre" className="py-24 bg-[#FAF9F6]"> {/* Usei um bege bem clarinho em vez de primary para evitar erros */}
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
        
        {/* Coluna da Imagem com Decorativo */}
        <div className="relative">
          <div className="relative z-10 overflow-hidden rounded-[2.5rem] shadow-2xl">
            <img
              src={salaoImg}
              alt="Interior do Salão Beleza Rara"
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
            />
          </div>
          {/* Quadrado decorativo atrás da foto (estilo Oka Floripa) */}
          <div className="absolute -bottom-6 -right-6 w-48 h-48 border-2 border-[#C9A24D] rounded-[2.5rem] -z-0 hidden md:block"></div>
        </div>
        
        {/* Coluna do Texto */}
        <div className="space-y-6">
          <span className="text-[#C9A24D] font-medium tracking-[0.2em] uppercase text-sm block italic">
            Nossa Essência
          </span>
          
          <h2 className="text-4xl md:text-5xl font-serif text-dark leading-tight">
            Sobre o <span className="italic font-light">Beleza Rara</span>
          </h2>
          
          <div className="space-y-4 text-gray-600 text-lg font-light leading-relaxed">
            <p>
              O Beleza Rara nasceu com o propósito de valorizar a beleza única
              de cada cliente, oferecendo experiências exclusivas e atendimento
              personalizado.
            </p>
            <p>
              Nosso espaço une sofisticação, conforto e profissionais
              altamente qualificados para transformar cada visita em um
              momento especial.
            </p>
          </div>

          <div className="pt-4">
            <a 
              href="#servicos" 
              className="inline-block border-b-2 border-[#C9A24D] pb-1 text-dark font-medium hover:text-[#C9A24D] transition-colors"
            >
              Conheça nossos rituais →
            </a>
          </div>
        </div>
        
      </div>
    </section>
  );
};

export default About;