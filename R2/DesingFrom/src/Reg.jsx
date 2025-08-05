import React from "react";
import ReactDom from "react-dom";
class Register extends React.Component{
    render(){
        return <>
         <div className="first">
        <input type="text" name="name" value=""/><br></br><br></br>
        <input type="text" name="email" value=""/><br></br><br></br>
         <input type="number" name="contact" value=""/><br></br><br></br>
          <input type="submit" name="s" value="Register"/><br></br><br></br>
         </div>
        </>
    }
}
export default Register;

