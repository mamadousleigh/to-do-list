import React, { useState } from 'react'

const ToDoList = () => {
  const [tasks,setTask]=useState([])
  const [newTask,setNewTask]=useState("")

  const handleTaskChange=(e)=>{
   setNewTask(e.target.value)
    
  }

  const addTask=()=>{
   if(newTask.trim() !==''){
    setTask(t=>[...t,newTask]);
   setNewTask("")
   }
  }

  const moveTaskUp=(index)=>{
      if(index>0){
        const updatedTask=[...tasks];
      [updatedTask[index],updatedTask[index-1]]=
      [updatedTask[index-1],updatedTask[index]]

     setTask(updatedTask)
      }
  }
  const moveTaskDown=(index)=>{
     if(index<tasks.length-1){
       const updatedTask=[...tasks];
      [updatedTask[index+1],updatedTask[index]]=
      [updatedTask[index],updatedTask[index+1]]

     setTask(updatedTask)
     }
  }
 
 const deleteTask=(index)=>{
  const updatedTask=tasks.filter((_,i)=>i !==index)
  setTask(updatedTask)
 }
  return (
    <div className='to-do-list'>
      <h1>To Do List</h1>
      <input type="text" placeholder='Enter task.....' value={newTask} onChange={handleTaskChange} />
      <button onClick={addTask} className='add-btn'>add task</button>

      <ol>
        {tasks.map((task,index)=><li key={index}><span className='text'>{task}</span>
        
        <button className='delete-btn' onClick={()=>deleteTask(index)}>delete</button>
        <button className='move-up' onClick={()=>moveTaskUp(index)}>move up</button>
        <button className='move-down' onClick={()=>moveTaskDown(index)}>move down</button>
        </li>)}
        
      </ol>

    </div>
  )
}

export default ToDoList