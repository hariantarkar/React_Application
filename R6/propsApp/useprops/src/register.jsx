import React from "react";
import ReactDom from "react-dom";
class Register extends React.Component{
    constructor(props){
        super(this.props);

    }
    render(){
        return <>
        <h1>{this.props.name}</h1>
        <h1>{this.props.email}</h1>
        <h1>{this.props.contact}</h1>
        </>
    }
}
export default Register;
