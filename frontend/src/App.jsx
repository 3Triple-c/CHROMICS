import Navbar from "./components/Navbar";
import Kind from "./components/Kind";
import Gallery from "./components/Gallery";
import Team from "./components/Team";
import Community from "./components/Community";
import Whitepaper from "./components/Whitepaper";
import Begin from "./components/Begin";
import "./App.css";

function App() {
  return (
    <div>
      <Navbar />
      <Begin />
      <Kind />
      <Gallery />
      <Team />
      <Community />
      <Whitepaper />
    </div>
  );
}

export default App;
