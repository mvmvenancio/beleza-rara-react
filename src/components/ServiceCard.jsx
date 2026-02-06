import { motion } from "framer-motion";

const ServiceCard = ({ service }) => {
  return (
    <motion.div
      whileHover={{ y: -10 }}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group bg-white rounded-[2rem] shadow-sm hover:shadow-2xl transition-all duration-500 overflow-hidden border border-gray-100"
    >
      <div className="overflow-hidden h-64 relative">
        <img src={service.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-4 py-1 rounded-full text-sm font-semibold text-dark italic">
          {service.price}
        </div>
      </div>
      <div className="p-8">
        <h3 className="text-2xl font-serif font-medium mb-3 group-hover:text-secondary transition-colors italic">
          {service.name}
        </h3>
        <p className="text-gray-500 font-light leading-relaxed">
          {service.description}
        </p>
      </div>
    </motion.div>
  );
};

export default ServiceCard;