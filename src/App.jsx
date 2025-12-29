
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './Component/Home';
import About from './Component/About'
import Contact from './Component/Contact';
import Navpage from './Component/Navpage'
import CountryDetail from './Component/CountryDetail';
import Country from './Component/Country';
import './App.css'



function App() {


  return (
  
    <Router>
       <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route  path="/contact" element={<Contact/>}/>
        <Route path="/country" element={<Country/>}/>
        <Route path='/country/:id' element={<CountryDetail/>}/>
      </Routes>
    </Router>
  )
}

export default App
