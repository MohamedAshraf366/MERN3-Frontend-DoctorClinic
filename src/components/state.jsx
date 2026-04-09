import React, { useEffect, useState } from 'react'
import { FaUserDoctor } from "react-icons/fa6";
import { FaHospital } from "react-icons/fa";
import { FaFlask } from "react-icons/fa";
import { FaAward } from "react-icons/fa6";
import { CountUp } from 'countup.js';


export default function State() {
    let[doctorsCount, setdoctorsCount] = useState(0)
    let[departmentCount, setdepartmentCount] = useState(0)
    useEffect(()=>{
        let fetchData = async()=>{
            try{
                let doctorsState = await fetch('http://localhost:5000/doctor/count',)
                let doctorsData = await doctorsState.json()
                setdoctorsCount(doctorsData.data)
                console.log(doctorsData.data)
                
                let departmentState = await fetch('http://localhost:5000/department/count')
                let departmentData = await departmentState.json()
                setdepartmentCount(departmentData.data)
                console.log(departmentData.data)
            }
            catch(err){
                console.log(err)
            }

        }
        fetchData()
    },[])

    let stats = [
        {id:1, icon:<FaUserDoctor /> , countDocuments:doctorsCount, label:'Doctors'},
        {id:2, icon:<FaHospital /> , countDocuments:departmentCount, label:'Departments'},
        {id:3, icon:<FaFlask /> , countDocuments:8, label:'Research Labs'},
        {id:4, icon:<FaAward /> , countDocuments:16, label:'Awards'},
    ]


// window.onload = function() {
//   var countUp = new CountUp('target', 2000);
//   countUp.start();
// }
useEffect(() => {
    stats.forEach((stat) => {
        const counter = new CountUp(`count-${stat.id}`, stat.countDocuments, { duration: 3 });
        if (!counter.error) counter.start();
          else console.error(counter.error);
      
    });
  }, [stats]);

  return (
    <section className='w-8/12 mx-auto mt-9'>
        <div className='grid lg:grid-cols-4 md:grid-cols-2 sm:grid-cols-1'>
           {stats.map((stat) => (
            <div
                key={stat.id}
                className="group flex flex-col items-center justify-center space-y-4
                        bg-white rounded-2xl p-6 m-3 shadow-2xl 
                        hover:text-white hover:bg-cyan-500 transition duration-300"
            >
                <p className="text-cyan-500 text-3xl group-hover:text-white transition duration-300">
                {stat.icon}
                </p>
                <p id={`count-${stat.id}`} className="mt-3 mb-3 font-black text-2xl">0</p>
                <p className="text-lg">{stat.label}</p>
            </div>
            ))}


        </div>
    </section>
  )
}

