import { motion } from "framer-motion"
import diavolina from './assets/pizzas/diavolina.jpeg'
import carbonaraTrufada from './assets/pizzas/carbonara-trufada.jpeg'
import pancetta from './assets/pizzas/pancetta.jpeg'
import kitchen1 from './assets/kitchen/kitchen-1.jpg'
import kitchen2 from './assets/kitchen/kitchen-2.jpg'
import kitchen3 from './assets/kitchen/kitchen-3.jpg'
import kitchen4 from './assets/kitchen/kitchen-4.jpg'


const pizzas = [
  {
    name: "Carbonara Trufada",
    desc: "Pizza blanca mozzarella, scamorza, provolone, pancetta, huevo, crema tartufada, parmesano. White pizza, mozzarella, scamorza, provolone, bacon, egg, truffle sauce, parmesan.",
    img: carbonaraTrufada
  },
  {
    name: "Diavolina",
    desc: "Tomate, mozzarella, salami picante. Tomato, mozzarella, spicy salami.",
    img: diavolina
  },
  {
    name: "Pancetta",
    desc: "Base blanca, mozzarella, pancetta, parmesano. White base, mozzarella, bacon, parmesan.",
    img: pancetta
  }
]

const galleryImages = [
  kitchen1,
  kitchen2,
  kitchen3,
  kitchen4
]

export default function App() {
  return (
    <div className="bg-red-600 text-white overflow-x-hidden">

      {/* HERO */}
      <motion.section
        className="h-screen flex flex-col justify-center items-center text-center px-6 relative "
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        <h1 className="text-7xl md:text-[9rem] font-black tracking-tight">Peppe</h1>
        <h1 className="text-7xl md:text-[9rem] font-black text-black">e Pizza</h1>
        <p className="mt-6 text-xl max-w-xl">
          La pizzeria del barrio. Simple. Brutal. Italiana.
        </p>
      </motion.section>

      {/* SLOGAN */}
      <motion.section
        className="bg-black py-40 px-6 text-center "
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 1 }}
      >
        <h2 className="text-5xl md:text-7xl font-black leading-tight">
          NO HACEMOS<br/>FAST FOOD
        </h2>
        <p className="mt-8 text-xl text-gray-400">
          Hacemos pizza de verdad.
        </p>
      </motion.section>

      {/* PIZZAS */}
      <section className="py-40 px-6 bg-red-600">
        <h2 className="text-5xl font-black mb-20 text-center">Nuestras pizzas</h2>
        <div className="grid md:grid-cols-3 gap-12 max-w-6xl mx-auto">
          {pizzas.map((pizza, i) => (
            <motion.div
              key={i}
              className="bg-black rounded-xl overflow-hidden"
              initial={{ opacity: 0, y: 80 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, delay: i * 0.2 }}
            >
              <img
                src={pizza.img}
                className="h-72 w-full object-cover"
              />
              <div className="p-6">
                <h3 className="text-3xl font-bold">{pizza.name}</h3>
                <p className="text-gray-400">{pizza.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* GALERIA */}
      <section className="bg-black py-40 px-6">
        <h2 className="text-5xl font-black mb-16 text-center">La cocina</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-6xl mx-auto">
          {galleryImages.map((img, i) => (
            <motion.img
              key={i}
              src={img}
              className="rounded-lg object-cover h-60 w-full"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, delay: i * 0.2 }}
            />
          ))}
        </div>
      </section>

      {/* RESTAURANTES */}
      <section className="py-40 text-center">
        <h2 className="text-5xl font-black mb-20">Restaurantes</h2>
        <div className="flex flex-col md:flex-row justify-center gap-32">
          <motion.div
            className=""
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h3 className="text-4xl font-bold">Mahón</h3>
            <p className="text-red-200">Menorca</p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h3 className="text-4xl font-bold">Barcelona</h3>
            <p className="text-red-200">Cataluña</p>
          </motion.div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-black text-center py-10">
        <h3 className="text-2xl font-bold">Peppe e Pizza</h3>
        <p className="text-gray-400">© 2026</p>
      </footer>

    </div>
  )
}