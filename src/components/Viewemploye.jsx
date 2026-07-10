import React, { useState } from 'react'
import NavigationBar from './NavigationBar'

const Viewemploye = () => {
  const[data,changeData]=useState
  (
    [
      {"name":"appu","employeeid":7,"phone number":"1234567890","desigination":"HR"},
      {"name":"avany","employeeid":6,"phone number":"1236547890","desigination":"Coder"},
      {"name":"arathy","employeeid":5,"phone number":"98764567890","desigination":"Tester"},
      {"name":"sandra","employeeid":4,"phone number":"09876567890","desigination":"CEO"},
      {"name":"shivani","employeeid":3,"phone number":"3454567890","desigination":"Manager"},
      {"name":"manu","employeeid":2,"phone number":"3434567890","desigination":"Staff"},
    ]
  )
  
  return (
    
    <div>
<NavigationBar />
        <table class="table">
  <thead>
    <tr>
      <th scope="col">Name</th>
      <th scope="col">Employee code</th>
      <th scope="col">Phone NO</th>
      <th scope="col">Designation</th>
    </tr>
  </thead>
  {data.map(
    (Value,index) => {return(<tbody>
    <tr>
      <th scope="row">{Value.name}</th>
      <td>{Value.employeeid}</td>
      <td>{Value['phone number']}</td>
      <td>{Value.desigination}</td>
    </tr>
  
  
    
    
    
   
   
    
   
  </tbody>
</table>
    </div>
  )
}

export default Viewemploye