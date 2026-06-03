import Burger from './burger.jsx'
import Pizza from './pizza.jsx'
import Chikken from './chikken.jsx'
import Hotdog from './hotdog.jsx'
import Drinks from './drinks.jsx'
import { Routes, Route, Link } from 'react-router-dom'
import './App.css'

function App() {
  return (
    <div className="App">
      <div className="box">
        <Link to="/burger">Burger</Link>
        <Link to="/pizza">Pizza</Link>
        <Link to="/chikken">Chikken</Link>
        <Link to="/hotdog">Hotdog</Link>
        <Link to="/drinks">Drinks</Link>
      </div>

      <Routes>
        <Route path="/burger" element={<Burger />} />
        <Route path="/pizza" element={<Pizza />} />
        <Route path="/chikken" element={<Chikken />} />
        <Route path="/hotdog" element={<Hotdog />} />
        <Route path="/drinks" element={<Drinks />} />
      </Routes>

    </div>
  )
}

export default App