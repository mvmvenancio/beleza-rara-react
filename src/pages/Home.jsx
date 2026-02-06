import About from "../components/About"
import Footer from "../components/Footer"
import Gallery from "../components/Gallery"
import Header from "../components/Header"
import Hero from "../components/Hero"
import InstagramFeed from "../components/InstagramFeed"
import LocationMap from "../components/LocationMap"
import Services from "../components/Services"
import Testimonials from "../components/Testimonials"
import WhatsAppButton from "../components/WhatsAppButton"


const Home = () => {
  return (
    <>
      <Header />
      <Hero />
      <Services />
      <About />
      <Gallery />
      <Testimonials />
      <InstagramFeed />
      <LocationMap />
      <Footer />
      <WhatsAppButton />
    </>
  )
}

export default Home
