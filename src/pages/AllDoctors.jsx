import React, { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'

function AllDoctors() {
    let[doctors, setdoctors] = useState([])
    useEffect(()=>{
        let fetchDoctors = async()=>{
            try{
              let resp = await fetch(`http://localhost:5000/doctor/allDoctors`)
                let data = await resp.json()
                if(resp.ok){
                  // console.log('The doctors are ',data.data)
                  setdoctors(data.data)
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
    <section className=' mt-7 pb-7'>
        <p className='pt-9 text-center font-extrabold text-5xl'>All Doctors</p>
        <div className='grid grid-cols-1 md:grid-cols-3 gap-4 max-w-6xl mx-auto'>
          {doctors.map((doc)=>{
            return(
              <>
                <div className='bg-white rounded-lg shadow-lg m-5 text-center mt-12 p-4' key={doc._id}>
                   <Link to={`/doctorDetails/${doc._id}`}>
                    <img src={`http://localhost:5000/uploads/doctors/${doc.image}`} alt={doc.name}
                   className='w-40 h-40 rounded-full object-cover mx-auto border-2 p-2' />

                  <p className='text-xl font-extrabold mt-2'>DR. {doc.name}</p>
                  <p className='text-xl mt-2'>{doc.specality}</p>
                  <p className='text-xl mt-2'>{doc.experienceYears} years of experience</p>
                  <p className='text-xl mt-2'>{doc.description}</p>
                   </Link> 
                </div>
              </>
            )
          })}
        </div>
        </section>
  )
}

export default AllDoctors