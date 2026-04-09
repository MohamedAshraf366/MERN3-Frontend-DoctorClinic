import React, { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'

function DoctorDetails() {
    let[doctors, setdoctors] = useState([])
    let[relatedDoctor, setrelatedDoctor] = useState([])
    let{id} = useParams()
    useEffect(()=>{
        let fetchDoctors = async()=>{
            try{
              let resp = await fetch(`http://localhost:5000/doctor/${id}`)
                let data = await resp.json()
                if(resp.ok){
                  data = data.data
                  console.log('The doctors are ',data)
                  setdoctors(data)
                  fetchRelatedDoctor(data?.specality.toLowerCase(), data?._id)

                }
                else if(!resp.ok){
    
                }
            }
            catch(error){
              console.log(error.data)
            }
        }
        fetchDoctors()
      },[id])

      let fetchRelatedDoctor = async(specality, currentId)=>{
        try{
            let resp = await fetch(`http://localhost:5000/doctor/bySpecality/${specality}`)
                let data = await resp.json()
                if(resp.ok){
                  data = data.data
                  let filteredDoctor = data.filter((doc)=>doc._id !== currentId 
                  && doc.specality.toLowerCase() === specality)
                  setrelatedDoctor(filteredDoctor)
                  console.log('the related filter:' ,filteredDoctor)
                }
                if(!resp.ok)
                  console.log(data.data || '\Failed to fetch data')
        }
        catch(error){
              console.log(error.data)
            }
      }

  return (
    <section className=' mt-7 pb-7'>
        <p className='pt-9 text-center font-extrabold text-5xl text-blue-400'>Dr.{doctors.name}</p>
        <div className=" mx-auto  mt-10 flex flex-col items-center bg-white rounded-lg shadow-sm md:flex-row md:max-w-xl max-w-xl p-4">
            <img className="object-contain w-full h-80  rounded-t-lg md:h-auto md:w-48 md:rounded-none md:rounded-s-lg" src={`http://localhost:5000/uploads/doctors/${doctors.image}`} alt="" />
            <div className="flex flex-col justify-between p-4 leading-normal">
              <p className='text-xl font-extrabold mt-4'>{doctors.name}</p>
              <p className='text-xl mt-4'>{doctors.specality}</p>
              <p className='text-xl mt-4'>{doctors.experienceYears} years of experience</p>
              <p className='text-xl mt-4'>{doctors.description}</p>    
            </div>
        </div>

        {/* related specality//////////////////////////////////////////////////////////////////////////// */}
          
          <p className='mt-10 text-center font-extrabold text-5xl text-blue-400'>Other {doctors.specality} Doctors</p>
          {relatedDoctor.length >0 ?(
            <div className='grid grid-cols-1 md:grid-cols-3 gap-4 w-3/4 mx-auto'>
            {relatedDoctor?.map((doc)=>(
             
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
            )
          )} </div> 
          
          ):(
            <>
              <p className='text-center mt-10 font-bold text-3xl'>No Similar doctor in this specality</p>
            </>
          )}
          
        </section>
  )
}

export default DoctorDetails