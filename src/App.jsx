import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Menu from "./components/Menu";
import About from "./components/About";
import WhyChoose from "./components/WhyChoose";
import FullMenu from "./components/FullMenu";
import Testimonials from "./components/Testimonials";
import Reserve from "./components/Reserve";
import Footer from "./components/Footer";
import "./App.css";

function App() {
  return (
    <>
      <Navbar />

      <main className="app-main">
        <Hero />
        <Menu />
        <About />
        <WhyChoose />
        <FullMenu />
        <Testimonials />
        <Reserve />
      </main>

      <Footer />
    </>
  );
}

export default App;