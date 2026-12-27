import { Routes, Route } from 'react-router';
import './App.css'
import { HomePage } from './pages/Homepage'
import { CheckoutPage } from './pages/CheckoutPage';
import { Orders } from './pages/orders';
import { Tracking } from './pages/Tracking';



function App() {


  return(
    <Routes>

      <Route path="/" element={<HomePage />}></Route>
      <Route path="/checkout" element={<CheckoutPage />}></Route>
      <Route path="/orders" element={<Orders />}> </Route>
      <Route path="/tracking" element={<Tracking/>}> </Route>
    </Routes>

  );
}

export default App
