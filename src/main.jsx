import {createRoot} from "react-dom/client";
import React from "react";
// let Header = () =>{
// return(
//   <div>
//     <img src="/vite.svg" alt="" />
//   </div>
// )
// }
// let Footer = () =>{
//   return(
//     <div>
//       <h5>HY</h5>
//     </div>
//   )
// }


let div = document.getElementById("root");

createRoot(div).render(
  <div>
  {/* < Footer /> */}
    <h1>hello world</h1>
    <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Dolores sapiente eius autem, omnis consequatur beatae ut quia unde numquam nostrum dolorem illo doloribus hic iusto tempora laborum, inventore quaerat! Aliquam.</p>
   {/* < Header /> */}
   <img src="vite.svg" alt="" />
   <h2>Shopping List (Unordered)</h2>
    <ul>
        <li>Milk</li>
        <li>Bread</li>
        <li>Eggs</li>
        <li>Butter</li>
    </ul>


    <h2>To-Do List (Ordered)</h2>
    <ol>
        <li>Wake up early</li>
        <li>Practice React coding</li>
        <li>Go for a walk</li>
        <li>Read a book</li>
    </ol>
    <table border={3}>
  <thead>
    <tr>
      <th>Roll No</th>
      <th>Name</th>
      <th>Subject</th>
      <th>Marks</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>101</td>
      <td>Ali Khan</td>
      <td>React JS</td>
      <td>85</td>
    </tr>
    <tr>
      <td>102</td>
      <td>Sara Ahmed</td>
      <td>JavaScript</td>
      <td>92</td>
    </tr>
    <tr>
      <td>103</td>
      <td>Zain Malik</td>
      <td>HTML/CSS</td>
      <td>78</td>
    </tr>
  </tbody>
</table>
  </div>
)
// let Footer = () =>{
//   return(
//     <div>
//       <h5>HY</h5>
//     </div>
//   )
// } ye variable upar declare hoga niche nhi
