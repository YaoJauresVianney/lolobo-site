import Loader from "../components/Loader"
import Navbar from "../components/Navbar"
import Hero from "../components/Hero"
import ScrollStory from "../components/ScrollStory"
import History from "../components/History"
import Geography from "../components/Geography"
import Culture from "../components/Culture"
import Gallery from "../components/Gallery"
import Development from "../components/Development"
import Footer from "../components/Footer"

export default function Home() {
  const creationText = "La sous-préfecture de Lolobo, créée par le décret N° 2010-230 du 25 août 2010 portant création de 103 sous-préfectures et modification des décrets N°s 97-18 du 15 janvier 1998, 2005-315 du 06 octobre 2005, et 200-97 du 05 mars 2008, est issue du démembrement de la sous-préfecture de Bodokro, chef-lieu du canton Gôly. La sous-préfecture de Lolobo est constituée de 15 villages, rattachés à deux tribus Kouamékro-Anouan et sièhoulétiè, dont les chefs-lieux sont respectivement Lolobo et Ahounzè.";
  const secondText = "La sous-préfecture de Lolobo a été ouverte le vendredi 28 mars 2017, par Mademoiselle GOUE Rosine Prisca, nommée par décret n° 2016-208 du 28 décembre 2016, portant nomination dans les fonctions de Sous-préfet.";
  const thirdText = "Le chef-lieu de la sous-préfecture est un regroupement de quatre villages que sont Lolobo, N'zengouanou, Appani-Mangouakro et Alloko-Sakassou.";

  return (
    <>
      <Loader />
      <Navbar />
      <Hero />
      <ScrollStory steps={[
        { title: "La Création de la Sous-Préfecture", text: creationText },
        { title: "Ouverture de la Sous-Préfecture", text: secondText },
        { title: "Le Chef-Lieu", text: thirdText }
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
