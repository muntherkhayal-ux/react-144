import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import axios from 'axios'

function App() {
  
async function fetchData(){
try{
  const res= await axios.get('https://crudcrud.com/api/dc26793e2e244bbdb597056d26bf625c/products')
  console.log(res.data);

}catch(error){
  console.log(error)
}
}
async  function postData(){
    const newProduct={
                    "title" : "new resource",
                    "price": 12345,
                    "description":"this is new resource"
                }        
  
  try{             
            const resp = await axios.post('https://crudcrud.com/api/dc26793e2e244bbdb597056d26bf625c/products', newProduct);
            console.log("Product added ", resp.data);}catch(error){
                console.log(error);
            }
        }
        async  function modifyData(id){
    const upDatep={
                    "title" : "update resource",
                    "price": 22345,
                    "description":"this is update resource"
                } ;       
  
  try{             
            const resp = await axios.put(`https://crudcrud.com/api/dc26793e2e244bbdb597056d26bf625c/products/${id}`, upDatep);
            console.log("Product added ", resp.data);}catch(error){
                console.log(error);
            }};

        async  function deletedData(id){
           
  
  try{             
            const resp = await axios.delete(`https://crudcrud.com/api/dc26793e2e244bbdb597056d26bf625c/products/${id}`);
            console.log("Product deleted ");
          }catch(error){
                console.log(error);
            }}
  return (
    <>
      <button onClick={fetchData}>getdata</button>
      <button onClick={postData}>postdata</button>
      <button onClick={()=> modifyData("69179592d8450603e8be9692")}>modifydata</button>
      <button onClick={()=> deletedData("69179592d8450603e8be9692")}>delete</button>
    
    </>
  )
}

export default App
