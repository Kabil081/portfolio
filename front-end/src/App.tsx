import { BrowserRouter as Router,Routes,Route} from "react-router-dom"

import FluidCursor from "./components/FluidCursor"
import Home from "./pages/Home"
import Navbar from "./pages/Navbar"
import Projects from "./pages/Projects"
import About from "./pages/About"
import Skills from "./pages/Skills"
import Contact from "./pages/Contact"
function App() {
  return (
    <Router>
      <Navbar/>
      <FluidCursor/>
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/projects" element={<Projects/>}/>
        <Route path="/about_me" element={<About/>}/>
        <Route path="/skills" element={<Skills/>}/>
        <Route path="/contact_me" element={<Contact/>}/>
      </Routes>
    </Router>
  )
}

export default App
