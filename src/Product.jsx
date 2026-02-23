import React,{useState} from 'react'

function Product() {
    const [input,setInput] = useState({
        name : " ",
        price : " ",
        quantity : " "
    })
    const handleChange = (e) =>{
        const {name,value} = e.target;
        setInput({...input,[name]:value})
    }
  return (
    <>
    <h1>Product</h1>
    <p>Name : <input type="text" name="name" value={input.name} onChange={handleChange}/></p>
    <p>Price : <input type="text" name="price" value={input.price} onChange={handleChange}/></p>
    <p>Quantity : <input type="text" name="quantity" value={input.quantity} onChange={handleChange}/></p>
    <h1>Name : {input.name}</h1>
    <h1>Price : {input.price}</h1>
    <h1>Quantity : {input.quantity}</h1>
    </>
  )
}

export default Product