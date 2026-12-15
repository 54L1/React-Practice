
import {useState} from 'react';

function Counter(){
    const [count,setCount] = useState(0);

    function increase(){
        setCount(count +1);
    }
    function decrease(){
        if(count >0){
            setCount(count -1);
        }
    }

    return (
        <div>
            <h1>Counter : {count}</h1>
            <button onClick = {increase}>Increase</button>
            <button onClick = {decrease}>Decrease</button>
            <button onClick = {() => setCount(0)}>Reset</button>
        </div>
    );
}
export default Counter;