import React, { useState } from 'react'
import styled from 'styled-components'
import { FaTrash } from "react-icons/fa";
const Content = () => {
   
  let [items , setItems]= useState([{id:1,label:"html and css",checked:true,},
    {id:2,label:"html and css",checked:true},{id:3,label:"html and css",checked:false} ])
    
    let[newitem ,setNewitem]=useState("")
    let handlechange=(id)=>{
      let newlistitem = items.map((item)=>{
        
        return(
          item.id==id?{ ...item,checked:!item.checked}:item)})
      setItems(newlistitem)
    }
   
    /* const style={backgroundColor:"red" ,color:"white",boxShadow:"10px 10px 5px black" ,width:"100%"}
    let  Button = styled.button
    `
    background-color:blue;
     color:white;
     width:100px;
     height:50px;

    `
    let NewButton = styled(Button)
    `box-Shadow:10px 10px 10px black;
    `
    function event(){
      console.log("hello")
    }
    function event1(){
      console.log("bye")
}
 const name = "varun"; */

  return (
    <>
    <main>
{/*         <h1 style={style} >Main content {name}</h1>
        <Button onClick={event}>click</Button>
        <NewButton onClick={event1}> click</NewButton> */}
        <div>
        <input type="text" value={newitem} placeholder='Add new task' onChange={(e)=>{setNewitem(e.target.value)}}></input><button>add</button>
        </div>
      <ul>
        {
          items.map((items)=>{
            
            return(
          
              <li key={items.id} className='items'>
                <input type="checkbox" checked={items.checked} onChange={()=>{handlechange(items.id)}} />
                <label>{items.label}</label>
                <FaTrash className='trash' role="button" tabIndex={0} />
              </li>
            )
          })
        }
      </ul>
       
    </main>
 
    </>
  )
}

export default Content