import React from "react";
import ReactDom from "react-dom";
class NavBar extends React.Component{
    render(){
        return <>
        <div className="first">
            <ul>
                <li><a href="">Home</a></li>
                <li><a href="">About</a></li>
                 <li><a href="">Contact</a></li>
                <li><a href="">Address</a></li>

            </ul>
        </div>
        </>
    }
}
export default NavBar;
