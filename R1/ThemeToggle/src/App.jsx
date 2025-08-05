import React from "react";
import ReactDom from "react-dom";

export default class App extends React.Component{

  constructor(){
    super();
    this.state={
      isDarkMode:false
    }
  }
  changeTheme=()=>{
    this.setState({isDarkMode:!this.state.isDarkMode});
  }
  render(){
    return <>
    <div className={this.state.isDarkMode ? 'app dark':'app light'}>
    <h1> {this.state.isDarkMode ? "It is Dark mode theme ":"It is light mode theme "}</h1>

    <button onClick={this.changeTheme}>Switch To{this.state.isDarkMode ? ' light ':'dark'} Mode</button>

    </div>
    </>
  }
}