import {useState} from 'react';
import TodoItem from './TodoItem';
function TodoList() {
    const [task, setTask] = useState("");
    const [tasks, setTasks] = useState([]);
    const addTask = () => {
        if(task.trim() !== "") {
            setTasks([...tasks, task]);
            setTask("");
        }
    };
    return (
      <div style={{ textAlign: "left", marginTop: "50px",paddingLeft: "20px" }}>
        <input
        type='text'
        value={task}
        onChange={(e) => setTask(e.target.value)}
        placeholder='nhập công việc...'></input>
        <button onClick={addTask}>Thêm</button>
        <ul style={{padding: "0"}}>
            {tasks.map((t, index) => (
                <TodoItem key={index} task={t}/>
            ))}
        </ul>
      </div>
    );
}
export default TodoList;