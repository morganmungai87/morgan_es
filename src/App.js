import { BrowserRouter, Route, Routes } from 'react-router-dom';
import './App.css';
import GetProductsComponent from './components/GetProductsComponent';
import AddProductComponent from './components/AddProductComponent';
import SignInComponent from './components/SignInComponent';
import SignUpComponent from './components/SignUpComponent';
import NavbarComponent from './components/NavbarComponent';
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.min.js";    
import MakePaymentComponent from './components/MakePaymentComponent';

function App() {
  return (
    <BrowserRouter>
      <div className="container-fluid">
        <div className="App">
          <NavbarComponent/>
          <header className="App-header">
            <h1>Elite soles - Buy & Sell Online</h1>
          </header>

          <Routes>
            <Route path='/' element={<GetProductsComponent/>}/>
            <Route path='/addproduct' element={<AddProductComponent/>}/>
            <Route path='/signin' element={<SignInComponent/>}/>
            <Route path='/signup' element={<SignUpComponent/>}/>
            <Route path='/makepayment' element={<MakePaymentComponent/>}/>
           </Routes> 
          
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;
