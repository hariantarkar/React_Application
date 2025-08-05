import React from "react";
import ReactDom from "react-dom";
import Login from "./login";
import Register from "./register";

class App extends React.Component{
  render(){
    return <>
          <Register name="ram"email="ram@gmail.com"contact="12345"/>
          <Login/>
          </>

  }
}
export default App;