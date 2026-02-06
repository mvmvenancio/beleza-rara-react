  import testimonials from "../data/testimonials"

  const Testimonials = () => {
    return (
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">
            O que dizem nossas <span className="text-secondary">Clientes</span>
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map(item => (
              <div key={item.id} className="bg-white p-6 rounded-2xl shadow-md">
                <p className="text-gray-600 mb-4">
                  “{item.comment}”
                </p>
                <span className="font-semibold">{item.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    )
  }

  export default Testimonials
