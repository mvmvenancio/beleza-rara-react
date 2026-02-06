import services from "../data/services";
import ServiceCard from "./ServiceCard";

const Services = () => {
  return (
    <section id="servicos" className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <span className="text-[#C9A24D] uppercase tracking-[0.3em] text-sm italic">Experiências</span>
          <h2 className="text-5xl font-serif mt-4">Nossos <span className="italic font-light">Serviços</span></h2>
          <div className="w-24 h-[1px] bg-[#C9A24D] mx-auto mt-6"></div>
        </div>

        <div className="grid gap-12 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {services.map(service => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;