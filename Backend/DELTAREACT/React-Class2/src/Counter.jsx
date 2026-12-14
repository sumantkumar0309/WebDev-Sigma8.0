import {useState, useEffect} from 'react';

export default function Counter() {
    const [countx, setCountx] = useState(0);
    const [county, setCounty] = useState(0);
 
    let inCountx = () => {
        setCountx((currCount) => currCount +1 );
    }
    let inCounty = () => {
        setCounty((currCount) => currCount +1 );
    }

    useEffect(function printSomething() {
        console.log("This is sideEffect" );
    },
    [countx ]); 

    return (
        <div>
            <h1>Counter X: {countx}</h1>   
            <button onClick={inCountx}>Increment</button>
            <h1>Counter Y: {county}</h1>   
            <button onClick={inCounty}>Increment</button>
            </div>
    );
}