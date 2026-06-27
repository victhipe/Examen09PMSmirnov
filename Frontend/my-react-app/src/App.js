import logo from './logo.svg';
import './App.css';
import { useEffect, useState } from 'react';
import Catalog from './Pages/Catalog';
import Header from './Comps/Header';
import Register from './Pages/Register';
import Auth from './Pages/Auth';
import Profile from './Pages/Profile';
import Cart from './Pages/Cart';
import AdminPanel from './Pages/AdminPanel';
import AboutUs from './Pages/AboutUs';
import Contact from './Pages/Contact';
import Footer from './Comps/Footer';
import Sales from './Pages/Sales';

function App() {
  const [page, setPage] = useState("catalog");
  const [token] = useState(localStorage.getItem('token') || "");
  const [userid,setUserid] = useState('');
  const [role,setRole] = useState('');
  useEffect(()=>{
    if(!token){
      return
    }else{
      const payload = token.split(".")[1];
      const decode = JSON.parse(atob(payload));
      setUserid(decode.id);
      setRole(decode.role);
    }
  },[token])
  const Pages = {
    "catalog": <Catalog/>,
    "register": <Register/>,
    "auth": <Auth/>,
    "profile": <Profile userid={userid}/>,
    "cart": <Cart userid={userid}/>,
    "adminpanel": <AdminPanel/>,
    "aboutus": <AboutUs/>,
    "contact": <Contact/>,
    "sales": <Sales/>
  }
  return (
    <div className="App">
      <Header token={token} role={role} setPage={setPage}/>
     {Pages[page]}
     <Footer/>
    </div>
  );
}

export default App;
