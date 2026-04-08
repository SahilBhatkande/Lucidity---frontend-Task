import { useEffect, useState } from 'react'
import './App.css'
// import mock from './Mock.jsx'

const mock_data = [
  {
    "id": 1,
    "name": "Bluetooth Speaker",
    "category": "Electronic",
    "quantity": 5,
    "price": 30
  },
  {
    "id": 2,
    "name": "Edifier M43560",
    "category": "Electronic",
    "quantity": 0,
    "price": 0
  },
  {
    "id": 3,
    "name": "Sony 4K Ultra 55\" TV",
    "category": "Electronic",
    "quantity": 17,
    "price": 70
  },
  {
    "id": 4,
    "name": "Samsung 55\" TV",
    "category": "Electronic",
    "quantity": 50,
    "price": 12
  },
  {
    "id": 5,
    "name": "Samsung S24 Ultra",
    "category": "Electronic",
    "quantity": 0,
    "price": 0
  }
]


function App() {

  const [products, setProducts] = useState(mock_data)
  const [edit, setEdits] = useState(null)

const totalProducts = products.length

const totalValue = products.reduce(
  (acc, p) => acc + p.price * p.quantity,
  0
)



  const handleDelete = (id) => {

    setProducts(products.filter((p) => p.id !== id))
  }

  const handleEdit = (e) => {
    e.preventDefault()

    const formData = new FormData(e.target)
    
      const updatedPrice = formData.get('price')

    const updatedQuantity = formData.get('quantity')

    setProducts(products.map((p) => {
      if (p.id === edit.id)
      {
        return { ...p, 
          price: updatedPrice, quantity: updatedQuantity }
      }
      return p
    }))
  }

  // useEffect(() => {
  //   // handleEdit()
  // },[])

  return (
    <>
      <div style={{background: "#0B0F14", alignItems:"center"}}>
        <h1>Inventory Management App</h1>

        <div style={{display: "flex", paddingLeft: "20px", gap: "20px"}}>
          <h3 style={{background: "#14B8A6", color: "black"}}>Total Products: {totalProducts}</h3>
          <h3 style={{background: "#22C55E", color: "black"}} > Total value: {totalValue}</h3>
        </div>

        <table border={1} style={{background: "#111827", border: "#1F2937"}}>
          <thead>
            <tr style={{text: "#E5E7EB"}}>
              <th>Product Name</th>
              <th>category</th>
              <th>quantity</th>
              <th>Price</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody style={{text: "#9CA3AF"}}>
            {products.map((product) => (
              <tr key={product.id}>
             
                <td>{product.name}</td>
             
                <td>{product.category}</td>
                <td>{product.price}</td>

                <td>{product.quantity}</td>
                <td style={{padding:"10px", gap:"2"}}>
                  <button onClick={() => handleDelete(product.id)}>Delete</button>

                  <button onClick={() => handleEdit(product.id)}>Edit</button>
                
                </td>
              </tr>
            ))}
          </tbody>
        </table>

      </div>
    </>
  )
}

export default App



