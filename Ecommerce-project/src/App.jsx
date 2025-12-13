import HomePage from './pages/HomePage'
import {Routes , Route} from 'react-router'
import './App.css'

function App() {
  
  return (
    <Routes>

      <Route path="/" element={<HomePage />} />
      <Route path="/checkout" element={<div> Hey I created my first route using react </div>} />

    </Routes>
    
  )
}

export default App;
