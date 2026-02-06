const LocationMap = () => {
  return (
    <section id="contato" className="py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-8">
          Onde <span className="text-secondary">Estamos</span>
        </h2>

        <div className="rounded-2xl overflow-hidden shadow-lg">
          <iframe
            src="https://www.google.com/maps?q=Florianópolis&output=embed"
            width="100%"
            height="400"
            loading="lazy"
          ></iframe>
        </div>
      </div>
    </section>
  )
}

export default LocationMap
