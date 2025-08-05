import React from "react";
import ReactDom from "react-dom";
import NavBar from "./NavBar.jsx";
import Reg from "./Reg.jsx";
class App extends React.Component{
    render (){
        return <>
        <NavBar/>
        <Reg/>
         <NavBar/>

        </>
    }
}
export default App;
