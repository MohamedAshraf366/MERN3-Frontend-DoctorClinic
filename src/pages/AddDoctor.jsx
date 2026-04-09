import React, { useContext, useState } from 'react'
import { AuthContext } from '../context/AuthContext'
import avatarImage from '../assets/images/image-1754131493134-851803676.png'

function AddDoctor() {
    let {user, login} = useContext(AuthContext)
    let[preview, setpreview] = useState(null)
    let[error, seterror] = useState(null)
    let[form, setform] = useState({
        name:'', specality:'', description:'', experienceYears:'',
        image:null
    })
    let handleChange = (e)=>{
        // 
        let{name, value, files} = e.target
        if(files){
            let file = files[0]
            setform({...form, image:file})
            //to check the uploaded photo
            setpreview(URL.createObjectURL(file))
        }
        else{
            setform({...form,[name]:value})
        }
    }
    let handleSubmit = async(e)=>{
        e.preventDefault()
        seterror(null)
        try{
            let token = localStorage.getItem('token')
            let formData  = new FormData()
            formData.append('name', form.name)
            formData.append('specality', form.specality)
            formData.append('description', form.description)
            formData.append('experienceYears', form.experienceYears)
            if(form.image) formData.append('image', form.image)
            
                seterror(null)
            let resp = await fetch('http://localhost:5000/doctor/addDoctor', 
                {
                method:'POST',
                headers:{
                        'Authorization': `Bearer ${localStorage.getItem('token')}`
                    },
                    body:formData,//send data inside form as JSON String
                }
            )
            let data = await resp.json()
            console.log('Add Doctor Page',data.data)
            if(!resp.ok){
                seterror(data.data)
            }
            else if(resp.ok){
                alert('Doctor added succefully')
            setform({name:'', specality:'', description:'', experienceYears:'',image:null})
            }
            
        }
        catch (err) {
    console.error("Error adding doctor:", err);
    seterror("Something went wrong, please try again.");
}
    }
    if(!user || user.role !== 'admin'){
        return(
            <div className='text-red-500 font-extrabold text-6xl text-center mt-10'>Only admin can access this page</div>
        )
    }
  return (
    <>
        <div className='flex flex-col justify-center items-center p-6 h-screen mb-40'>
        <p className='text-3xl mb-0 font-bold text-center mt-30 text-blue-500 '>Add Doctor</p>

    <form className=" mt-8 gap-10  rounded-lg shadow-lg bg-gray-100 p-10 flex flex-col lg:flex-row lg:items-center" onSubmit={handleSubmit}
        encType='multipart/form-data'>
        <div className='lg:w-1/3 w-full  flex flex-col justify-center items-center'>
            <div className='border-2 rounded-full w-32 h-32 overflow-hidden'>
                <img src={preview || avatarImage} className='w-full h-full' />      
            </div>   
            <button type="button"  onClick={()=>document.getElementById('file_input').click()} className="bg-blue-500 rounded-3xl p-3 text-white mt-3 cursor-pointer">
            Choose Image
            </button>
            <input  id="file_input" type="file"  accept="image/*"  onChange={handleChange} className="hidden"  />
        </div>
        
       <div className='w-2/3'>
             <div className="mb-5 w-90">
            <label  className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Doctor Name</label>
            <input type="text" name='name' value={form.name} onChange={handleChange} id="name" className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"  />
            </div>

            <div className="mb-5 w-90">
                <label  className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">specality</label>
                <input type="text" name='specality' value={form.specality} onChange={handleChange} id="specality" className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"  />
            </div>

            <div className="mb-5 w-90">
                <label  className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">description</label>
                <input type="text" name='description' value={form.description} onChange={handleChange} id="description" className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"  />
            </div>

            <div className="mb-5 w-90">
                <label  className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Experience years</label>
                <input type="number" name='experienceYears' value={form.experienceYears} onChange={handleChange} id="experienceYears" className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"  />
            </div>
            <button type="submit" className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm w-full sm:w-auto px-5 py-2.5 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800">Submit</button>
            {error && <p className='text-red-500 mt-5 text-center font-bold'>{error}</p>}

       </div>
    </form>
        
        </div>
    </>
  )
}

export default AddDoctor