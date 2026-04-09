import React, { useContext, useEffect, useState } from 'react'
import { AuthContext } from '../context/AuthContext'

function AddAppointment() {
    let[doctors, setdoctors] = useState([])
    let[form, setform] = useState({doctor:'' , reason:'', date:''})
    let[error, setError] = useState(null)
    let{login} = useContext(AuthContext) 

    useEffect(()=>{
        let fetchDoctorData = async()=>{
            let resp = await fetch('http://localhost:5000/doctor/allDoctors')
            let data = await resp.json()
            setdoctors(data.data)
            console.log(data.data)
            if(!data.data){
                setError(data.data)
            }
        }
        fetchDoctorData()
        
    },[])
    let handleChange = (e)=>{
        setform({...form,[e.target.name]:e.target.value})
    }
    let handleSubmit = async(e)=>{
        e.preventDefault()
        let token = localStorage.getItem('token')
        let resp = await fetch('http://localhost:5000/appoinment/addAppoinment', 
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
      console.log('AddAppointment Page',data.data)
      if(data.data){
        
        alert('The appointment has been booked succefully')
        setform({doctor:'' , reason:'', date:''})
      }
      else{
        setError(data.data)
        alert(error)
      }
    }
    if(!login){
        alert('Thanks to login First')
    }
  return (
    <>
        <div className='flex flex-col justify-center items-center p-6 lg:h-150 md:h-100'>
        <form className=" mt-12  rounded-lg shadow-md p-10" onSubmit={handleSubmit}>
        <p className='text-3xl mb-8 font-bold text-center'>Add Appointment</p>
        <div className="mb-5 w-120">
            <label  className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Chhose Your Doctor</label>
            <select required name='doctor' value={form.doctor} onChange={handleChange}
            id="countries" className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500">
                <option  disabled value=''>Choose Your Doctor</option>
        
                {doctors?.map((doc)=>(
                    <option key={doc._id} value={doc._id}>{doc.name} - {doc.specality}</option>
                ))}    
                
            </select>

        </div>

         <div className="mb-5 w-120">
                <label  className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Date</label>
                <input type="date" name='date' value={form.date} onChange={handleChange} id="date" className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" required />
            </div>

        <div className="mb-5 w-120">
            <label  className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Reason</label>
            <textarea type="text" name='reason' value={form.reason} onChange={handleChange} id="reason" className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" required></textarea>
        </div>
        <button type="submit" className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm w-full sm:w-auto px-5 py-2.5 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800">Submit</button>
        {error && <p className='text-red-500 mt-5 text-center font-bold'>{error}</p>}
        </form>
        
        </div>
    </>
  )
}

export default AddAppointment