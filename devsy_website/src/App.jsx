import "./app.css";
import Hero from "./components/Hero.jsx";
import Nav from "./components/Nav.jsx";
import Card from "./components/Card.jsx";
import Stats from "./components/Stats.jsx";
import About from "./components/About.jsx";
import Advantage from "./components/Advantage.jsx";

const App = () => {

  return (
    <div className="app-container">
      <Nav />
      <Hero />
      <Card />
      <Stats />
      <About />
      <Advantage />
    </div>
  )
}

export default App;