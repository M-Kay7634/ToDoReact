import { useState } from "react";

const  ShowToDoList = ()=>{
    const [todo, setTodo] = useState([]);
    const [name, setName] = useState('');
    const [show, isShow] = useState(false);

    const NameChange = (e) => {
        setName(e.target.value)
    }
    function EditTask(index){
        // console.log("you are editing task.",index, todo[index])
        setName(todo[index]);
        DeleteTask(index);
    }
    function DeleteTask(index){
        // console.log("you are deleting task.",index, todo[index])
        const upd = todo.filter((item)=>item!==todo[index])
        setTodo(upd);
    }
    const AddTask = (task)=>{
        const upd = [...todo, task];
        // setTodo([...todo, task]);
        setTodo(upd);
        setName("");
        // console.log("Task : ",task,"TO_> ",todo);
    }
    const ShowTask =()=>{
        // console.log("You are in Show Task:");
        return(<div><ul>
            {
                todo.map((item, index, arr)=>{
                    return(<li id="index">
                        {item}&nbsp;&nbsp;&nbsp;
                        <button id="btn1" onClick ={()=> EditTask(index)}   >Edit</button>
                        &nbsp;&nbsp;
                        <button id="btn1" onClick={()=>DeleteTask(index)}>Delete</button>
                        <br/><br/>
                    </li>)
                })
            }
        </ul></div>)
    }
    return(<>
        <div>
        <div className="input-section">
            {/* <h1>You are in input task section.</h1> */}
            <input id="inpTodo" className="input-section" placeholder='Enter your name...' value={name} onChange= {NameChange}/> &nbsp;&nbsp;&nbsp;
            <button id="btn" onClick={()=>AddTask(name)}>Add</button>
            &nbsp;&nbsp;&nbsp;
            <button id="btn" onClick={()=>isShow(true)}>Show List</button>
            &nbsp;&nbsp;&nbsp;
            <button id="btn" onClick={()=>isShow(false)}>Hide List</button>
        </div>
        </div>
       {show && <ShowTask/>}
    </>)
}
export default ShowToDoList;