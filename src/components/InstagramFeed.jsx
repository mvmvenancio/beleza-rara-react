const InstagramFeed = () => {
  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <h2 className="text-3xl font-bold mb-8">
          Siga nosso <span className="text-secondary">Instagram</span>
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          {[1,2,3,4].map(item => (
            <div
              key={item}
              className="h-48 bg-gray-200 rounded-xl flex items-center justify-center"
            >
              <span className="text-gray-500">Post {item}</span>
            </div>
          ))}
        </div>

        <a
          href="https://instagram.com"
          target="_blank"
          className="text-secondary font-semibold hover:underline"
        >
          @belezarara
        </a>
      </div>
    </section>
  )
}

export default InstagramFeed
