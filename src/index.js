// Import Area
import React from 'react';
import ReactDOM from 'react-dom/client';

//import {somenamedImport} from somelocation/someLibrary
//import somedefaultImport from somelocation/someLibrary

import { B } from './components/B';



//you can define a react component using 2 technique
// 1. function Component

function A(props){ // we will recive a formal argument
  let name='Aaraf'
  let surname2='Shaikh'
  // Every function return something
  return <h1> A {name} {props.surname} -<B  surname={surname2}  /> </h1> // JSX 
}


const root = ReactDOM.createRoot(document.getElementById('root'));

let sn='Mohammed'

root.render(<A surname={sn} />);

