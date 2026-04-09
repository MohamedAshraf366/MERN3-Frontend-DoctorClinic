import React, { useContext, useEffect, useState } from 'react'
import { AuthContext } from '../context/AuthContext'
import { Link } from 'react-router-dom'

function MyAppointment() {
    let{user} =  useContext(AuthContext)
    let[appointments, setappointments]= useState([])


    useEffect(()=>{
        let token = localStorage.getItem('token')
        let fetchMyAppoibtment = async()=>{
        try{
                let resp = await fetch('http://localhost:5000/appoinment/myappoinment', 
                {
                headers:{
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${localStorage.getItem('token')}`
                    }, 
                }
            )
            let data = await resp.json()
            if(resp.ok){
                console.log('My appointment are', data.data)
                setappointments(data.data)
            }
        }
        catch(error){
            console.log(error.data)
        }
        }
        fetchMyAppoibtment()
    },[])

    let deleteAppointment = async(id)=>{
        let resp = await fetch(`http://localhost:5000/appoinment/deleteAppoinment/${id}`,
            {method:'DELETE'}
        )
        let data = await resp.json()
        if(resp.ok){
            setappointments((prev) => prev.filter((a) => a._id !== id));
        }
    }
  return (
    <section className='bg-gray-100 w-3/4 mx-auto mt-12 p-4'>
        <p className='text-4xl text-center mt-12 font-bold gap-4'>My Appointments</p>
        {appointments.length > 0 ? (<>  
            {appointments.map((doct)=>(
                <div key={doct._id} className="mt-12 mb-10 mx-auto gap-4 flex flex-col items-center bg-white border border-gray-200 rounded-lg shadow-sm md:flex-row md:max-w-xl">
                <img src={`http://localhost:5000/uploads/doctors/${doct.doctor.image}`} alt="" className="object-cover w-full rounded-t-lg h-96 md:h-64 md:w-48 md:rounded-none md:rounded-s-lg"  />
                <div className="flex flex-col justify-between p-4 leading-normal">
                    <h5 className="mb-2 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">{doct.doctor.name}</h5>
                    <p className="mb-3 font-normal text-gray-700 dark:text-gray-400">{doct.reason}</p>
                    <p className="mb-3 font-normal text-gray-700 dark:text-gray-400">{doct.date}</p>
                    <button onClick={()=>{deleteAppointment(doct._id)}}
                    className='cursor-pointer bg-red-500 text-white p-3 rounded-xl'>Delete Appointment</button>
                </div>
            </div>
            ))}
        </>):(
            <>
                <p className='text-center mb-10 text-4xl mt-10'>No Appointment, <Link className='text-blue-500 font-bold' to='/addAppoinment'>Book your appointment now</Link></p>
            </>
        )}
    </section>
  )
}

export default MyAppointment