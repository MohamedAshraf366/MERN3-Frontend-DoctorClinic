import React, { useEffect, useState } from 'react'
import { FaArrowRight } from 'react-icons/fa6'
import { Link } from 'react-router-dom'

function ShowDoctors() {
  let[doctors, setdoctors] = useState([])
  
  useEffect(()=>{
    let fetchDoctors = async()=>{
        try{
          let resp = await fetch('http://localhost:5000/doctor/allDoctors')
            let data = await resp.json()
            if(resp.ok){
              // console.log('The doctors are ',data.data)
              setdoctors(data.data.sort(() => Math.random() - 0.5).slice(0,3))
            }
            else if(!resp.ok){

            }
        }
        catch(error){
          console.log(error.data)
        }
    }
    fetchDoctors()
  },[])
  return (
    <>
      <section className=' mt-7 pb-7'>
        <p className='pt-9 text-center font-extrabold text-5xl'>Our Doctors</p>
        <div className='grid grid-cols-1 md:grid-cols-3 gap-4 max-w-6xl mx-auto'>
          {doctors.map((doc)=>{
            return(
              <>
                <div className='bg-white rounded-lg shadow-lg m-5 text-center mt-12 p-4' key={doc._id}>
                   <img src={`http://localhost:5000/uploads/doctors/${doc.image}`} alt={doc.name}
                   className='w-40 h-40 rounded-full object-cover mx-auto border-2 p-2' />

                  <p className='text-xl font-extrabold mt-4'>{doc.name}</p>
                  <p className='text-xl mt-4'>{doc.specality}</p>
                  <p className='text-xl mt-4'>{doc.experienceYears} years of experience</p>
                  <p className='text-xl mt-4'>{doc.description}</p>
                </div>
              </>
            )
          })}
        </div>
        <div className="flex justify-center items-center mt-8">
  <Link 
    to="/allDoctors" 
    className="flex items-center gap-2 px-6 py-3 bg-blue-500 text-white rounded-xl hover:bg-blue-700 focus:bg-blue-800 transition"
  >
    <span className='pb-1'>See All Doctors</span>
    <FaArrowRight  />
  </Link>
</div>

      </section>
    </>
  )
}

export default ShowDoctors