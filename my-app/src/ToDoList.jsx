import React, { use, useState } from 'react';

function ToDoList(){
    const [tasks, setTasks] =useState([]);
    const [newTask, setNewTask]= useState("");



    function handleInputChange(event){
        setNewTask(event.target.value);
        <button className="add-button" onClick={addTask}></button>

    }

    function addTask(){

        if(newTask.trim() !==""){

        setTasks(t=>[...t, newTask]);
        setNewTask("");
        }
    }

    function deleteTask(index){ 
        setTasks(t=>t.filter((_,i)=> i!==index));

    }

    function moveTaskUp(index){
        if(index===0) return;
        const updatedTasks=[...tasks];
        [updatedTasks[index], updatedTasks[index-1]]=
        [updatedTasks[index-1], updatedTasks[index]];

        setTasks(updatedTasks);



    }

    function moveTaskDown(index){
        if (index<tasks.length-1){
        const updatedTasks=[...tasks];
        [updatedTasks[index], updatedTasks[index+1]]=
        [updatedTasks[index+1], updatedTasks[index]];

        setTasks(updatedTasks);
        }

    }
    
    return (<div className='todo-list'>
        
        <h1>To-Do List</h1>
        <input type="text"value={newTask} onChange={handleInputChange}/> 
        <button className='add-button' onClick={addTask}>Add</button>

        <ol>
            {tasks.map((task, index)=> 
            <li key={index}>
                <span className='text'>{task} </span>
                <button className='delete-button' onClick={()=>deleteTask(index)}>Delete</button>
                <button className='move-button' onClick={()=>moveTaskUp(index)}>Up</button>
                <button className='move-button' onClick={()=>moveTaskDown(index)}>Down</button>

            </li>
            
        
        )}
 
          
    
        </ol>

        
           </div>)

}

export default ToDoList;