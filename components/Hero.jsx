export default function Hero() {
  return (
    <section className="relative h-96 md:h-screen bg-gradient-to-r from-primary-dark to-primary overflow-hidden">
      <div
        className="absolute inset-0 opacity-20 bg-cover bg-center"
        style={{
          backgroundImage: 'url(/placeholder.svg?height=600&width=1200&query=western-landscape)',
        }}
      />

      <div className="relative h-full flex flex-col items-center justify-center text-center text-neutral-light px-4">
        <h1 className="font-serif text-5xl md:text-7xl font-bold mb-4 text-balance">
          Heritage Crafted
        </h1>
        <p className="text-lg md:text-2xl mb-8 text-neutral max-w-2xl">
          Authentic western and outdoor clothing for the discerning adventurer
        </p>
        <button className="px-8 py-3 bg-accent hover:bg-accent-light text-neutral-light font-semibold rounded transition-colors">
          Explore Collection
        </button>
      </div>
    </section>
  )
}
