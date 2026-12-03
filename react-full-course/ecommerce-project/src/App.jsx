import './App.css';
import HomePage from './pages/home-page/HomePage';
import CheckoutPage from './pages/checkout/CheckoutPage';
import OrdersPage from './pages/orders/OrdersPage';
import TrackingPage from './pages/tracking/TrackingPage';
import ErrorPage from './pages/error/ErrorPage';
import {Routes, Route} from 'react-router';
function App() {
  return (
    <>
    <Routes>
      <Route index element={<HomePage />}/>
      <Route path='/checkout' element={<CheckoutPage />}/>
      <Route path='/orders' element={<OrdersPage />}/>
      <Route path='/tracking' element={<TrackingPage />}/>
      <Route path='*' element={<ErrorPage />}/>
    </Routes>
    </>
  )
  }

export default App;
