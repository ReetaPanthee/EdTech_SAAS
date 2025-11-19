"use client"

import { useAppDispatch } from "@/lib/store/hooks"
import { createInstitute } from "@/lib/store/institute/instituteSlice"
import { IInstitute } from "@/lib/store/institute/instituteSlice.types"
import { ChangeEvent, FormEvent, useState } from "react"


function becomeInstitute(){
  const dispatch = useAppDispatch()
  const [instituteData,setInstituteData] = useState<IInstitute>({
instituteAddress: "",
instituteEmail:"",
instituteName: "",
institutePhoneNumber: "",
institutePanNumber: "",
instituteVatNumber: ""
  })

const handleChange = (e:ChangeEvent<HTMLInputElement>)=>{
const {name, value}= e.target
setInstituteData({
  ...instituteData,
  [name]: value
})
}

const handleInstituteCreateSubmission = (e:FormEvent<HTMLFormElement>)=>{
e.preventDefault()
//api call
dispatch(createInstitute(instituteData))
}


  return (
   <>
 <div className="flex items-center justify-center h-screen">
  <div className="w-full max-w-md bg-white p-6 rounded-lg shadow-lg">
   
    <div className="text-center">
      <h1 className="text-2xl font-semibold text-green-600 flex items-center justify-center">
        <span className="mr-1 text-3xl font-bold">Create</span>
        Institute
      </h1>
      <p className="text-gray-500 text-sm mt-1">
      Do you wanna be institute?
      </p>
    </div>

    <div className="my-6 border-t border-gray-300 relative">
      <span className="absolute -top-2.5 bg-white left-1/2 transform -translate-x-1/2 px-3 text-gray-500">
    Create
      </span>
    </div>

    <form onSubmit={handleInstituteCreateSubmission} className="space-y-4">

      <div>
        <input type="text" placeholder="Institute Name" name="instituteName" className="w-full px-4 py-2 border border-gray-300 rounded-lg text-gray-700 focus:outline-none focus:ring focus:ring-blue-100" onChange={handleChange} />
      </div>
   
      <div>
        <input type="text" placeholder="Phone Number" name="institutePhonenumber" className="w-full px-4 py-2 border border-gray-300 rounded-lg text-gray-700 focus:outline-none focus:ring focus:ring-blue-100" onChange={handleChange}/>
      </div>

      <div>
        <input type="email" placeholder="Email" name="instituteEmail" className="w-full px-4 py-2 border border-gray-300 rounded-lg text-gray-700 focus:outline-none focus:ring focus:ring-blue-100" onChange={handleChange}/>
      </div>
     
      <div className="relative">
        <input type="text" placeholder="Address" name="instituteAddress" className="w-full px-4 py-2 border border-gray-300 rounded-lg text-gray-700 focus:outline-none focus:ring focus:ring-blue-100" onChange={handleChange}/>
      </div>
   
      <div className="relative">
        <input type="text" placeholder="Pan No" name="institutePanNumber" className="w-full px-4 py-2 border border-gray-300 rounded-lg text-gray-700 focus:outline-none focus:ring focus:ring-blue-100" onChange={handleChange}/>
    
      </div>
      <div className="relative">
        <input type="text" placeholder="Vat No" name="instituteVatNumber" className="w-full px-4 py-2 border border-gray-300 rounded-lg text-gray-700 focus:outline-none focus:ring focus:ring-blue-100" onChange={handleChange}/>
      
      </div>
     
      <button type="submit" className="w-full bg-gradient-to-r  from-green-600 to-emerald-400 text-white py-2 rounded-lg hover:from-green-600 hover:to-green-700 transition">
        Create
      </button>
    </form>
  </div>
</div>


   </>
  )
}

export default becomeInstitute