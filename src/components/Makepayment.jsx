import React, { useState } from 'react'
import { useLocation } from 'react-router-dom'
import axios from 'axios'

const Makepayment = () => {
  const{product} =useLocation().state|| {}
    const img_url="https://dumaelvis.alwaysdata.net/static/images/"
    const[phone, setPhone]=useState("")
    const[message,setMessage]=useState("")
    const[error,setError]=useState("")
    
    // function to makepayment with mpesa
    const submit=async (e)=>{
        // preventing default loading behaviour of a form
        e.preventDefault()
        // set message
        setMessage("Please wait while we process....")

        // connecting axios to the flask endpoint
        try {
            const data = new FormData()
            // attaching user inputs to the data variable
            data.append("phone",phone)
            data.append("amount",product.product_cost)

            const response = await axios.post("https://dumaelvis.alwaysdata.net/api/mpesa_payment",data)

            // update the message
            setMessage("Please complete payment on your phone")

        
        } catch (error) {
            setMessage("")
            setError(error.message)
        }
    }


  return (
    <div className='row justify-content-center mt-4 '>
        <div className='col-md-6 card shadow p-4 bg-dark text-light text-italic'>
          <a href="/" className='btn btn-info mb-4'>back to products</a>
      <h1>Makepayment -lipa na Mpesa</h1>
      <img src={img_url + product.product_photo}alt="" />
      <p>{product.product_name}</p>
      <p>{product.product_description}</p>
      <p>{product.product_cost}</p>
      <form action="" onSubmit={submit}>
        {message}
        {error}
        <input type="tel" placeholder='Enter phone 254XXX' value={phone} onChange={(e)=>setPhone(e.target.value)} required/>
        <button type='submit' className='btn btn-success form-control'>Makepayment</button>
      </form>
      </div>
    </div>
  )
}

export default Makepayment
