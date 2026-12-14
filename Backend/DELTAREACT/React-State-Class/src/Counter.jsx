import { useState } from 'react'
export default function Counter() { 
    
    let [count, setCount] = useState(0) 
console.log("Component is re-executed");
console.log("Current count value:", count);

    let inCount = () => {
        setCount(count + 1);
        console.log("Count after incrementing:", count + 1);
    };

    return (
        <div>
            <h2>Count  = {count}</h2>
            <button onClick={inCount}>Increment</button>
        </div>
    )
}