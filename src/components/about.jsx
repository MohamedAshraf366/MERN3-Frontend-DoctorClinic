import React from 'react'
import aboutImg from '../assets/images/about.jpg'
export default function About() {
  return (
    <section className='mt-10 py-16 bg-gray-100 flex flex-col justify-center items-center text-center'>
        <div className='  w-8/12'>
            <p className='font-black text-3xl mb-3'>About us</p>
            <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Recusandae odio ab accusamus laboriosam, quo aperiam dolorum quam illo provident quaerat non id doloremque aliquam eos praesentium quidem nobis sunt maxime.</p>
            <div className='grid md:grid-cols-2 sm:grid-cols-1 mt-5 gap-8'>
                <div>
                    <img src={aboutImg} alt='about' className='h-full w-full object-cover' />
                </div>
                <div className='text-left'>
                    <p className='font-black'>
                        We are committed With is to providing compassionate, patient-centered healthcare with modern facilities and highly qualified doctors.
                    </p>
                    <p className='text-cyan-500 mt-4 '>
                        Our mission is to ensure accessible, affordable, and advanced treatment across multiple specialties, empowering healthier communities every day.
                    </p>
                    
                </div>

            </div>
        </div>
    </section>
  )
}
