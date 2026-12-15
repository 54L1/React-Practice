
import {useState,useEffect} from 'react';

function Counter(){
    const [count,setCount] = useState(0);

    function increase(){
        setCount(count +1);
    }

    useEffect(() => {
        console.log("Count is Changed",count)
    },[count]);

    return (
        <div>
            <h1>Counter : {count}</h1>
            <button onClick = {increase}>Increase</button>
        </div>
    );
}
export default Counter;