import React from 'react'
import { useState} from 'react'
import { useNavigate } from 'react-router-dom'
import './auth.css'
import { auth } from '../../Services/firebase'
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from 'firebase/auth'
function Auth() {
  const [email,setEmail]=useState('')
  const[password,setPassword]=useState('')
  const[isLogin,setIsLogin]=useState(true)
  const navigate = useNavigate()
  const handleSubmit= async(e)=>{
    e.preventDefault()
    try {
      if(isLogin){
        await signInWithEmailAndPassword(auth,email,password)
        alert('Login successfull')
      }else{
        await createUserWithEmailAndPassword(auth,email,password)
        alert("Account created successfullyt")
        
      }
      navigate('/home')
      
    } catch (error) {
      alert(error.message)
      
    }
  }
  
  return (
    <div className='auth-container'>
      <form onSubmit={handleSubmit}>
        <input type="email" placeholder='Enter your email' value={email} onChange={(e)=>setEmail(e.target.value)} required/>
        <input type="password" placeholder='Enter your password' value={password} onChange={(e)=>setPassword(e.target.value)} required minLength={6} />
        <button type='submit'>{isLogin? 'Sign In':'Sign Out'}</button>
        <p>{isLogin ? 'New to netflix':'Already have an account?'}
        <span onClick={()=>setIsLogin(!isLogin)}>{isLogin ? 'Sign Up now' :'Sign In'}</span>
        </p>
      </form>
      
    </div>
  )
}

export default Auth
