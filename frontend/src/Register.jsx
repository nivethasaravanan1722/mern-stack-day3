import React from 'react';
import { useState } from 'react';
import "./Register.css";


function Register(){
  const [name,setName] = useState("");
  const [age,setAge] = useState("");
  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");

  const submitForm = () => {
    console.log("Name :", name);
    console.log("Age :", age);
    console.log("Email :", email);
    console.log("Password :", password);
  }

  return (
    <div className="register-container">
      <form className="register-form" onSubmit={submitForm}> 
        <fieldset>
          <legend>Register Form</legend>
          <div>
            <label htmlFor="username"></label>
            <input type="text" id="username" name="username" placeholder='Enter your username' onChange= {(e) =>{setName(e.target.value);}}/>
            <br></br>
            <label htmlFor="age"></label>
            <input type="number" id="age" name="age" placeholder='Enter your age' onChange= {(e) =>{setAge(e.target.value);}}/>
            <br></br>
            <label htmlFor="email"></label>
            <input type="email" id="email" name="email" placeholder='Enter your email' onChange= {(e) =>{setEmail(e.target.value);}}/>
            <br></br>
            <label htmlFor="password"></label>
            <input type="password" id="password" name="password" placeholder='Enter your password' onChange= {(e) =>{setPassword(e.target.value);}}/>
            <br></br>
           <button type="submit">Register</button>

          </div>
        </fieldset>
      </form>
    </div>
  )
}

export default Register