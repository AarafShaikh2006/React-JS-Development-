//Import Area
import C from "./C";

import { Component } from "react";
//2.class component
// class Child extands Parent{}

//2. class defination
export class B extends Component{
    //1. properties/Variable
  
    name='Aaraf'
  
    //2. constuctor
    
    constructor(){
        super()
        this.address='Afraz'
    }

    
  
    //3. method
    render(){
      // Every function/method should  return something
      // In order to access any number of a class you have to use this.member
      return <span>B-{this.name} {this.props.surname}   <C>Shaikh</C>  {this.address}</span>
    }
  
  }


//3. Export Area

