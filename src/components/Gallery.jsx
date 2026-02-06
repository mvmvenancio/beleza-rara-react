const Gallery = () => {
  return (
    <section id="galeria" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-12">
          Nosso <span className="text-secondary">Espaço</span>
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[1,2,3,4].map(item => (
            <img
              key={item}
              src={`/src/assets/galeria-${item}.jpg`}
              className="rounded-xl object-cover h-56 w-full hover:scale-105 transition"
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Gallery
