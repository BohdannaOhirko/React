import React, { useState } from "react";
import Task from './components/Task'


function App() {
  const[title,setTitle]=useState('');
  const[description,setDescription]=useState('');
  const[isCompleted,setIsCompleted]=useState('');
  
  return (
    <>
    <div className="max-w-md mx-auto mt-6 p-6 bg-white rounded-xl shadow-md">
  <div className="mb-4">
    <label className="block mb-1 font-semibold">Task:</label>
    <input
      type="text"
      value={title}
      onChange={(e) => setTitle(e.target.value)}
      placeholder="Enter your task"
      className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
    />
  </div>

  <div className="mb-4">
    <label className="block mb-1 font-semibold">Description:</label>
    <textarea
      value={description}
      onChange={(e) => setDescription(e.target.value)}
      placeholder="Enter your description"
      className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
      rows={3}
    ></textarea>
  </div>

  <div>
    <label className="flex items-center gap-2">
      <input
        type="checkbox"
        checked={isCompleted}
        onChange={(e) => setIsCompleted(e.target.checked)}
        className="h-4 w-4"
      />
      Done
    </label>
  </div>
</div>
    <Task 
      title={title}
      description={description}
      isCompleted={isCompleted}/>
     
  </>
   
  )
}

export default App;