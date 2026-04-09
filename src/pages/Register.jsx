import React, { useContext, useState } from 'react'
import { AuthContext } from '../context/AuthContext'
import { useNavigate  } from "react-router-dom";

function Register() {
    let navigate = useNavigate()
    let {login} = useContext(AuthContext)
    let[form, setForm] = useState({name:'', email:'',password:''})
        let[error, seterror] = useState(null)
    
    let handleSubmit = async(e)=>{
        e.preventDefault()
        seterror(null)
        let resp = await fetch('http://localhost:5000/user/register', 
        {
          method:'POST',
          headers:{
            'Content-Type': 'application/json',
                'Authorization': `Bearer ${localStorage.getItem('token')}`
            },
            body:JSON.stringify(form),//send data inside form as JSON String
        }
      )
      let data = await resp.json()
      if(data.data.token){
        login(data.data.token)
        navigate('/')
      }
      if(!data.data.token){
        seterror(data.data)
    }
      
    }

    let handleChange = (e)=>{
        setForm({...form,[e.target.name]:e.target.value})
    }
  return (
    <div className='flex flex-col justify-center items-center p-6 lg:h-150 md:h-100'>
    <form className=" mt-12  rounded-lg shadow-md p-10" onSubmit={handleSubmit}>
        <p className='text-3xl mb-8 font-bold text-center'>Register</p>
        <div className="mb-5 w-120">
        <label  className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Name</label>
        <input type="text" name='name' onChange={handleChange} id="name" className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" placeholder="Mohamed Ashraf"  required />
      </div>
      <div className="mb-5 w-120">
        <label  className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Your email</label>
        <input type="email" name='email' onChange={handleChange} id="email" className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" placeholder="name@flowbite.com" required />
      </div>
      <div className="mb-5 w-120">
        <label  className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Your password</label>
        <input type="password" name='password' onChange={handleChange} id="password" className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" required />
      </div>
      <button type="submit" className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm w-full sm:w-auto px-5 py-2.5 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800">Submit</button>
        {error && <p className='text-red-500 mt-5 text-center font-bold'>{error}</p>}
    </form>
    </div>
  )
}

export default Register