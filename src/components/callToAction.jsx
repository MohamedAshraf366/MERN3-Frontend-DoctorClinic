import React from 'react'

export default function CallToAction() {
  return (
    <>
        <section className=' mt-12 flex flex-col justify-center items-center text-center'>
            <p className='text-3xl font-bold capitalize'> in an emergrncy ? need help now?</p>
            <p className='mt-4'>Our team is avaliable 24/7, to provide urgent care and immediate medical assistance whenever you need it.</p>
            <button className='mt-8 text-white bg-blue-700 hover:bg-blue-800 cursor-pointer px-6 py-3 rounded-2xl transition duration-300'>
                Make An Appoimtment
            </button>
        </section>
    </>
  )
}

