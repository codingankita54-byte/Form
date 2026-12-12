import React, { useState } from 'react'

function Form() {
     const[name, setName]=useState("")
     const[mail,setMail]=useState("")
     const[password, setPassword]=useState("")
     const[mobile, setMobile]=useState("")
     const[confirm, setConfirm]=useState("")
     const[showPassword, setShowPassword]=useState(false)
      const loginkro=(e)=>{
        e.preventDefault();
        if(name ==="" || mail ==="" || password ==="" || mobile ==="" || confirm ===""){
            alert("Please fill all the fields");
        }
        else if(password !==  confirm){
            alert("Passwords match nahi ho raha");
        }
        else{
            alert("login ho gaya "+name);
            console.log(name);
            console.log(mail);
            console.log(password);
            console.log(mobile);
            console.log(confirm);
            console.log(setShowPassword);
        
        }
      }
      const resetkro=()=>{
        setName("");
        setMail("");
        setPassword("");
        setMobile("");
        setConfirm("");
        setShowPassword(false);
      }
  return (
    
      <div style={{width:'350px', margin:'30px auto', padding:'20px', background:'#85beef', borderRadius:'10px'}}>
      <form onSubmit={loginkro}>
      <h2>Registration Form</h2>

        <label> First name</label>
        <input type='text' value={name} placeholder='enter your name' onChange={(e)=>setName(e.target.value)}/>
                <br/><br/>

        <label> Email</label>
        <input type='text' value={mail} placeholder='enter your mail' onChange={(e)=>setMail(e.target.value)}/>
                <br/><br/>

<label>mobile</label>
<input type="text" value={mobile} placeholder='enter your mobile no' onChange={(e)=>setMobile(e.target.value)}/>
        <br/><br/>

        <label>Password</label>
        <input type={showPassword ? "text" : "password"}
 placeholder="12345" onChange={(e)=>setPassword(e.target.value)}/>
        <br/><br/>


       <label>Confirm Password</label>
     <input type={showPassword?"text":password} value={confirm} placeholder='confirm password' onChange={(e)=>setConfirm(e.target.value)}/>
<button type='button' onClick={() => setShowPassword(!showPassword)} style={{backgroundColor:"red", color:'white',padding:'8px', borderRadius:"5px",marginRight:'15px'}}> 
            {showPassword ? "Hide Password" : "Show Password"} </button>

        <button type='submit' style={{backgroundColor:"red", color:'white',padding:'8px', borderRadius:"5px"}}> Login </button>
                <button type='button' onClick={resetkro} style={{backgroundColor:"red", color:'white',padding:'8px', borderRadius:"5px", marginLeft:'15px'}}> Reset </button>

      </form>
    </div>
    
  )
}

export default Form;
