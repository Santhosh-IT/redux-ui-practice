import React, { useState } from 'react'
import { useDispatch } from 'react-redux';
import { setUsers } from '../slices/userSlice';

const Home = () => {
  const dispatch =useDispatch()
  const [forminput,setforminput]=useState({
    name:"",
    age:"",
    email:"",
    contact:""
  });
  const handleChange=(event)=>{
    const{name,value}=event.target;  
    setforminput((currInput)=>{
      return{
        ...currInput,
        [name]:value,
      }
    })
    
  }
  const adduser=(event)=>{
    event.preventDefault()
     dispatch(setUsers(forminput))
  }
  return (
    <>
    <div>
      <form action="">
        <label>name</label>
        <br />
        <input name="name" type='text' value={forminput.name} onChange={handleChange}/>
        <br />
        <label>age</label>
        <br />
        <input name="age" type='number' value={forminput.age}onChange={handleChange}/>
        <br />
        <label>email</label>
        <br />
        <input name="email"type='text' value={forminput.email} onChange={handleChange}/>
        <br />
        <label>contact</label>
        <br />
        <input name="contact"type='number' value={forminput.contact} onChange={handleChange}/>
        <br />
        <button onClick={adduser}>add</button>
      </form>
    </div>
    </>
    
  )
}

export default Home