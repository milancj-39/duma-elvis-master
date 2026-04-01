import React, { useState } from 'react'
import axios from 'axios'

const Addproduct = () => {
  const[productname,setProductname]=useState("")
  const[description,setDescription]=useState("")
  const[cost,setCost]=useState("")
  const[productphoto,setProductphoto]=useState("")
  const[loading,setLoading]=useState("")
  const[error,setError]=useState("")
  const[success,setSuccess]=useState("")
  // creating the function
  const submit=async(e)=>{

    e.preventDefault()
    setLoading('Please wait while we add the product')
    try {
      const data= new FormData()
      data.append("product_name",productname)
      data.append("product_description",description)
      data.append("product_cost",cost)
      data.append("product_photo",productphoto)

      const response = await axios.post("https://dumaelvis.alwaysdata.net/api/add_product",data)
      setLoading("")
      setSuccess(response.data.Message)
      // clearing the input
      setProductname("")
      setDescription("")
      setCost("")
      setProductphoto("")
    } catch (error) {
      setLoading("")
      setError(error.message)
      
    }
  }



  return (
    <div className='row mt-4 justify-content-center'>
      <div className='col-md-6 card shadow p-4 bg-dark text-light' >
        <form action="" onSubmit={submit}>
          {loading}
          {error}
          {success}
          <h1 >Ⓐⓥⓐⓘⓛⓐⓑⓛⓔ Ⓟⓡⓞⓓⓤⓒⓣⓢ</h1>
          <p className='text-start'>Product Name</p> 
          <input type="text" className='form-control' value={productname} onChange={(e)=>setProductname(e.target.value)} required/>
          
          <p className='text-start'>Description</p>
          <textarea name="" id="" rows="2" cols="50" className='form-control' value={description} onChange={(e)=>setDescription(e.target.value)} required></textarea>
          
          <p className='text-start'>Cost(Ksh)</p>
           <input type="currency" className='form-control' value={cost}onChange={(e)=>setCost(e.target.value)} required/> 
        
          <p className='text-start'>Product Photo</p>
          <input type="file" accept="image/*" onChange={(e)=>setProductphoto(e.target.files[0])} className='form-control' required/> <br />
          <button type='submit' className='btn btn-primary form-control'>Add Product</button>
        </form>
      </div>
      
    </div>
  )
}

export default Addproduct
