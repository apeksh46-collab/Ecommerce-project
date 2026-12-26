import { Routes,Route } from 'react-router';
import './App.css'
import { HomePage } from './pages/Homepage'

function App() {
 

  return (
    <Routes>

<Route path="/" element={ <HomePage/>}></Route>
<Route path="/checkout" element={<div>Testing</div>}></Route>
    </Routes>
   
  );
}

export default App
