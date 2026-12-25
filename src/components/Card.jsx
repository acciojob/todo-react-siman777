import React from 'react'
import '../styles/Card.css'
const Card = (props) => {
    const {id,info}=props.todo
    const handleClick=()=>{
        props.deleteTodo(id);
    }
  return (
    <li>
      <h3>{info}</h3>
      <button onClick={handleClick}>Delete</button>
    </li>
  )
}

export default Card
