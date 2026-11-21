import Header from "./components/Header";
import About from "./components/About";
import Gallery from "./components/Gallery";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  return (
    <>
      <Header/>
      <main>
        <About/>
        <Gallery/>
        <Contact/>
      </main>
      <Footer/>
    </>
  );
}