import React from "react";
import ReactDom from "react-dom";
import Home from "./home.jsx";
import Contact from "./contact.jsx";
import { BrowserRouter,Routes,Route,NavLink,Link } from "react-router-dom";
class App extends React.Component{
  render(){
    return <>
      <BrowserRouter>
         <ul>
           <li><NavLink to="/" className="navlink">Home</NavLink></li>
           <li><NavLink to="/contact" className="navlink">Contact Page</NavLink></li>
         </ul>
         <Routes>
            <Route path="/" element={<Home/>} />
            <Route path="/contact" element={<Contact/>} />
             
         </Routes>

      </BrowserRouter>
    </>
  }
}
export default App;
