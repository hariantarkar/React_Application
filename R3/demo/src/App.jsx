// import React from "react";
// import ReactDom from "react-dom";
// class App extends React.Component{
//    constructor(){
//       super();
//       this.state={
//         count:0
//       }
//    }
//    handleEvent=()=>{
       
//     this.setState({count:this.state.count+1})
         
//    }
//    render(){
//     return   <>
//         <input type='text'  name='name' value=''   className="control" /><br/><br/>
//         <input type='text'  name='email' value=''   className="control" /> <br/><br/>
//         <input type='text'  name='contact' value=''  className="control" /><br/><br/>
//         <input type="button" name="s" value="Increment count"  onClick={this.handleEvent}
//          className="control" />
//     </>
//    }
// }
// export default App;

// import React from "react";
// import ReactDom from "react-dom";
// class App extends React.Component{
//    constructor(){
//       super();
//       this.state={
//         name:"",
//         email:"",
//         contact:""
//       }
//    }
//   updateName=(e)=>{
//       this.setState({name:e.target.value});
//   }
//   updateEmail=(e)=>{
//     this.setState({email:e.target.value});
//   }
//   updateContact=(e)=>{
//     this.setState({contact:e.target.value});
//   }
//    render(){
//     return   <>
//         <input type='text'  name='name' value={this.state.name}   className="control"
//         onChange={(e)=>this.updateName(e)}/><br/><br/>
//         <input type='text'  name='email' value={this.state.email}  
//          className="control" onChange={(e)=>this.updateEmail(e)} /> <br/><br/>


//         <input type='text'  name='contact' value={this.state.contact}  
//          className="control" onChange={(e)=>this.updateContact(e)}/><br/><br/>
//         <input type="button" name="s" value="Increment count"  onClick={this.handleEvent}
//          className="control" />
//     </>
//    }
// }
// export default App;


import React from "react";
import ReactDom from "react-dom";
import 'bootstrap/dist/css/bootstrap.min.css'; // ✅ Make sure this is included

class App extends React.Component{
  constructor(){
    super();
    this.state={
      first:0,
      second:0,
      result:0
    }
  }
  render(){
    return <>
          <div className="container mt-5 p-5 bg-dark">
              <div className="form-group">
                 <input type="text" name="first" value={this.state.first}className="form-control"
                  placeholder="Enter first value" onChange={(e)=>this.setState({first:e.target.value})}/>
              </div>
          
              <div className="form-group">
                 <input type="text" name="second" value={this.state.second}className="form-control"
                  placeholder="Enter second  value" onChange={(e)=>this.setState({second:e.target.value})}/>
              </div>

              <div className="form-group">
                <h1 className="text-white">Result is {this.state.result}</h1>
                 </div>
                <div className="abc">
                <div className="form-group">
                 <input type="button" name="add" value="Addition"className="form-control control"
                  onClick={(e)=>this.setState({result:parseInt(this.state.first)+parseInt(this.state.second)})}/>
                </div> <br></br>
                 <div className="form-group">
                 <input type="button" name="mul" value="multilication"className="form-control control ml-3"
                  onClick={(e)=>this.setState({result:parseInt(this.state.first)*parseInt(this.state.second)})}/>
                </div> 
                <div className="form-group">
                 <input type="button" name="sub" value="subtraction"
                  onClick={(e)=>this.setState({result:parseInt(this.state.first)-parseInt(this.state.second)})}/>
                </div>
                <div className="form-group">
                 <input type="button" name="div" value="division"className="form-control control ml-3"
                  onClick={(e)=>this.setState({result:parseInt(this.state.first)/parseInt(this.state.second)})}/>
                </div> 
             </div>
          </div>
    
    </>
  }
}
export default App;
