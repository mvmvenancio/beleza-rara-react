import { motion } from "framer-motion";

const Hero = () => {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background com Overlay [cite: 460] */}
      <div className="absolute inset-0 z-0">
        <img src="/src/assets/hero.jpg" className="w-full h-full object-cover scale-105" alt="Salão" />
        <div className="absolute inset-0 bg-black/40"></div> {/* Escurece a imagem para leitura */}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2 }}
        className="relative z-10 text-center text-white px-4"
      >
        <h2 className="text-5xl md:text-7xl font-serif mb-6 leading-tight">
          Sua beleza é <span className="italic text-secondary font-light underline decoration-1 underline-offset-8">Rara</span>
        </h2>
        <p className="text-lg md:text-xl mb-10 max-w-2xl mx-auto font-light tracking-wide">
          Cuidado, elegância e sofisticação em cada detalhe
        </p>
        <a href="#contato" className="inline-block bg-white text-dark px-10 py-4 rounded-full font-medium hover:bg-secondary hover:text-white transition-all duration-500 shadow-2xl">
          Agendar Experiência
        </a>
      </motion.div>
    </section>
  );
};

export default Hero;