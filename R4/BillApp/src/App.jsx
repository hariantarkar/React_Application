// import React from "react"
// import ReactDom from "react-dom";
// import "bootstrap/dist/css/bootstrap.min.css";
//  class App extends React.Component{
//   constructor(){
//     super();
//     this.state={
//       qty:"",
//       rate:"",
//       total:""

//     }
//   }
//   render()
//   {
//     return <>
//       <div className="container mt-5 p-5 bg-dark">
//           <div className="from-group">
//             <input type="text" name="qty" value={this.state.qty}
//               className="form-control" placeholder="Enter quantity" onChange={(e)=>this.setState({qty:e.target.value})}/>
//           </div><br></br>
//          <div className="from-group">
//             <input type="text" name="rate" value={this.state.rate}
//               className="form-control" placeholder="Enter Rate" onChange={(e)=>this.setState({rate:e.target.value})}/> 
//           </div><br></br>
//            <div className="from-group">
//           <input type="text" name="total"value={parseInt(this.state.qty)*parseInt(this.state.rate)||""}
//                   className="form-control" placeholder="Total Bill"/>
//            </div>

//       </div>

//     </>
//   }
//  }
//  export default App;
import React from "react";
import ReactDom from "react-dom";
import "bootstrap/dist/css/bootstrap.min.css";
class App  extends React.Component{
  constructor(){
    super();
    this.state={
      task:"",
      taskList:[]
    }
  }
    addTaskHandler=()=>{
      this.setState({taskList:[...this.state.taskList,this.state.task]})
    }
render(){
  return <>
        <div className="container mt-5 ">
            <div className="form-group" >
                <h1>Number of task{this.state.taskList.length}</h1>
                <input type="text" name="name" value={this.state.task} className="form-control" 
                      style={{width:"600px",height:"40px",float:"left"}} onChange={(e)=>this.setState({task:e.target.value})}/>
                      



              
              </div> 



        </div>
  
  </>
}
}