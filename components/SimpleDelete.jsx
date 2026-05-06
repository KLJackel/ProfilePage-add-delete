import React from 'react'
import { useState } from 'react'

function SimpleDelete() {
    const [fruits, setFruits] = useState(["apple", "strawberry", "grapefruit", "banana"])

    function handleDelete(index) {
        const updatedFruits = fruits.filter((_, i) => i !== fruits.index);
        setFruits(updatedFruits);
    }

return (
    <>
        <ul>
            {fruits.map(fruit => 
                <li key={fruit.index}>
                    {fruit}
                <button onClick={handleDelete}>Delete</button>
                </li>
                
            )}
        </ul>
        
    </>
  )
}

export default SimpleDelete