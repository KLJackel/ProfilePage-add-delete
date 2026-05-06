import React from 'react'
import {useState} from 'react'

function AddShopping() {

const [shopItems, setShopItems] = useState([ 
    {id:1, item: "Laptop", price: 300.00, color: "white"},
    {id:2, item: "Phone", price: 699.99, color: "Space-Grey"},
    {id:3, item: "TV", price: 279.00, color: "Black"},
    {id:4, item: "Tablet", price: 100.00, color: "Grey"}
])



function handleDelete(id) {
    const updatedShopping = shopItems.filter((_, id) => id !== shopItems.id)
    setShopItems(updatedShopping)
}

  return (
    <>
     <p>Shopping list</p>
     <ul>
        {shopItems.map(shopItem => 
            <li key={shopItem.id}>
                <span>{shopItem.item} £{shopItem.price}</span>
                <button onClick={handleDelete}>
                    delete
                </button>
            </li>
        )}
     </ul>
    </>
  )
}

export default AddShopping