import Loader from "./components/Loader"
import Navbar from "./components/Navbar"
import Hero from "./components/Hero"
import ScrollStory from "./components/ScrollStory"
import History from "./components/History"
import Geography from "./components/Geography"
import Culture from "./components/Culture"
import Gallery from "./components/Gallery"
import Development from "./components/Development"
import Footer from "./components/Footer"

function App() {
  return (
    <>
      <Loader />
      <Navbar />
      <Hero />
      <ScrollStory steps={[
        { title: "Un village chargé d'histoire", text: "Lolobo possède une histoire riche liée aux traditions de la région de Gbêkê. Depuis des siècles, ses habitants perpétuent un héritage culturel unique." },
        { title: "Une culture vivante", text: "La danse Goli, les récoltes d'ignames et les cérémonies traditionnelles rythment la vie du village tout au long de l'année." },
        { title: "Un avenir prometteur", text: "De nombreux projets d'infrastructure — eau, éducation, énergie solaire — participent activement au développement et à la modernisation de la localité." }
      ]} />
      <History />
      <Geography />
      <Culture />
      <Gallery />
      <Development />
      <Footer />
    </>
  )
}

export default App
