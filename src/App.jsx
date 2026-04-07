import Expeditions from "./components/Expeditions";
import Conservation from "./components/Conservation";
import Hero from "./components/Hero";
import MarineLife from "./components/MarineLife";
import NavBar from "./components/NavBar";
import Stories from "./components/Stories";
import About from "./components/About";
import Subscribe from "./components/Subscribe";
import Footer from "./components/Footer";

function App() {
  return (
    <>
      <NavBar />
      <Hero />
      <Stories />
      <MarineLife />
      <Conservation />
      <Expeditions />
      <About />
      <Subscribe />
      <Footer />
    </>
  );
}

export default App;
