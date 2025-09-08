import {useState} from 'react';
import CounterDisplay from './CounterDisplay';
function Counter() {
    const [count, setCount] = useState(0);
    return (
        <div style={{textAlign: "left",marginTop: "50px",paddingLeft: "20px"}}>
            <CounterDisplay value={count}/>
            <button onClick={() => setCount(count - 1)}>-</button>
            <button onClick={() => setCount(count + 1)}>+</button>
        </div>
    );
}
export default Counter;