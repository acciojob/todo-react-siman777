
import React, { useRef, useState } from "react";
import './../styles/App.css';
import Card from '../components/Card.jsx'

const App = () => {
  const [todo, SetTodo] = useState([]);
  const inputRef=useRef(null);

  function addTodo() {
    if(inputRef.current.value==="") return;
    const newId = crypto.randomUUID();
    const newObj={
      id:newId,
      info:inputRef.current.value
    }
    SetTodo(prev=>[...prev,newObj])
    inputRef.current.value="";
  }

  function deleteTodo(id) {
    const updateTodo = todo.filter((ele, index) => {
      return ele.id !== id;
    })
    SetTodo(updateTodo);
  }
  return (
    <div>
      <input type="text" placeholder="add the todo" ref={inputRef}/>
      <button className="btn-todo" onClick={addTodo}>Add Todo</button>
      <ul>
        {
          todo.map((ele) => {
            return <Card key={ele.id} todo={ele} deleteTodo={deleteTodo} />
          })
        }
      </ul>
    </div>
  )
}

export default App
