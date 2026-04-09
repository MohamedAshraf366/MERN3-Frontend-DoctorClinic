import React, { useEffect, useState } from 'react'

function Departments() {
    let[departments, setdepartments] = useState([])
    let[activeTab, setactiveTab] = useState(null)
    useEffect(()=>{
        fetch('http://localhost:5000/department/allDepartments')
        .then((resp)=>resp.json())
        .then((data)=>{setdepartments(data.data)
            // console.log(data.data)
            if(data.data.length >0){// choose first tab if no tab choosen
            setactiveTab(data.data[0]._id)
        }
        })
        .catch((error)=>{
            console.log('failed to fetch department', error.data)
        })
    },[])
    let handleTabClick = (id)=>{
        setactiveTab(id)
    }
  return (
    <section className='bg-gray-100 mt-7 pb-7'>
        <p className='pt-9 text-center font-extrabold text-5xl'>Departments</p>
        <div className=' flex flex-col md:flex-row w-8/12 mx-auto mt-9 lg:space-x-4'>
            <ul className='w-full md:w-1/4  flex flex-row md:flex-col flex-wrap
               space-x-3 space-y-3 md:space-x-0 md:space-y-3 '>
            {departments.map((dep)=>{
                return(
                    <li key={dep._id} className='block'>
                    <button onClick={()=>handleTabClick(dep._id)}
                    className={` cursor-pointer w-full bg-cyan-500   p-2 rounded-[10px] border
                    hover:border-cyan-500 hover:text-cyan-500 hover:bg-white
                    transition duration-400 
                    ${activeTab === dep._id?'text-cyan-500 font-bold bg-white' :'text-black bg-cyan-500'}`}>
                        {dep.name}
                    </button>
                </li>
                )
            })}
        </ul>
        {/* Tab content */}
        <ul className='w-3/4 '>
        {departments.map((dep)=>(
           dep._id === activeTab ? (
            <li key={dep._id} className='bg-white h-fullrounded-2xl p-3 shadow-2xl' >
                <img src={`http://localhost:5000/uploads/department/${dep.image}`} 
            alt={dep.name} className="w-full h-[520px] object-fit rounded-xl"
            />
            <p className="mt-10 mb-3 font-extrabold text-2xl text-center">{dep.name}</p>
            <p className="mb-3 text-lg text-gray-600 text-center">{dep.description}</p>

            </li>
           ):null
                
                    
                
            
        ))}
        </ul>
        </div>
    </section>
  )
}

export default Departments