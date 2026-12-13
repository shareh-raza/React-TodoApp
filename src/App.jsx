import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import { IoMdCheckmark } from "react-icons/io";
import { GoPlus } from "react-icons/go";
import { IoMdCheckbox } from "react-icons/io";
import Button from './Components/Button';
import { AiOutlineDelete } from "react-icons/ai";
import { RxHamburgerMenu } from "react-icons/rx";

import Works from './Components/Works';
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const [activeButton, setActiveButton] = useState('ALL')

  let butt = ['All', 'Pending', 'Completed']
  // const tasks = ["Complete React Todo App", "Study React Hooks", "Build weather App", "Exercide for 30 min","Complete React Todo App"]

  const [task1,setTask1] = useState("");
  const [task2,setTask2] = useState([]);

   // tasks based on condition ya to pending 
  //  ya to completed ya phir All ye sare task ko filter karega jab hmm kis bhi botton par click karenge tab
   
   const filteredTasks = task2.filter(task => {

    if (activeButton === "Pending") {
        return !task.completed;
    }

    if (activeButton === "Completed") {
        return task.completed;
    }

    return true;
});



  const [com,setCom] = useState(0);
  const total = task2.length
  const completedCount = task2.filter(task => task.completed).length;
  const pendingCount = task2.filter(task=> !task.completed).length

  function addTask(){
      if(task1.trim() === "") return;
    
    const newTask = {
    id: crypto.randomUUID(),
    title: task1,
    completed: false
  };

      setTask2((prev) => [...prev,newTask])
      
      setTask1("")
  }
  
  function toggleTask(id, value){
    setTask2(prev => prev.map(task => 
         task.id === id ? {...task, completed: value} :task
    ))

    

  }




  console.log(task2.length)
  return (
    <>
        <div className='w-screen h-screen bg-[#0B1020] flex justify-center items-center'>

          <div className='text-white w-300 bg-[#0D1230] border border-[#252B5A]  shadow-[0_10px_40px_rgba(99,102,241,0.15)] rounded-2xl overflow-hidden'>

            <div className='bg-[#0D1230] p-3 w-full flex flex-row justify-between items-center'>

          <div className='flex ml-5 gap-15'>

            <div className=' max-[483px]:hidden text-4xl font-bold py-3 px-4 bg-[#6366F1] rounded-xl'>
              <IoMdCheckmark />
            </div>
               

                 <div>
                    <h1 className='text-4xl font-bold'>Todo <span className='text-[#6366F1]'>List</span></h1>
                    <p className='text-[#B0B9EF]'>Plan. Organize.Get Things Done </p>
                 </div>


            </div> 

             <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" className="sr-only peer" />

              <div className="w-16 h-8 rounded-full bg-[#252D4A] border border-[#3B4775] shadow-inner transition-all duration-300 peer-checked:bg-[#6366F1]">

                <div className="absolute top-1 left-1 w-6 h-6 rounded-full bg-[#F8FAFC] shadow-md flex items-center justify-center transition-transform duration-300 peer-checked:translate-x-8">

                  <span className="text-[#252D4A] text-sm"></span>

                </div>

              </div>
            </label>
                 
            </div>

            <div className='text-white w-[100%] flex justify-between p-5 gap-10'>
              <input value={task1} onChange={(e) => setTask1(e.target.value)} type="text" placeholder='Add new Task...' className="w-full px-6 py-4 rounded-2xl
              bg-[#171C35] border border-[#303A80]
              text-[#F8FAFC] placeholder:text-[#A0A9D6]
              outline-none
              focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20
              transition-all duration-300"/>
              <button onClick={addTask} className="bg-[#1067FE] hover:bg-[#0057E8] px-8 py-3 whitespace-nowrap rounded-xl">
                <div className='flex items-center gap-2'>
                <GoPlus className='text-2xl font-bold'/>
                Add Task
                </div>
              </button>
          </div>


          <div className='p-5 flex gap-3'>
              {
                butt.map((items) => {
                    return <Button total={total} completedCount={completedCount}
                    pendingCount={pendingCount}
                     key={items} butt={items}  active={activeButton === items}
                   onClick={() => setActiveButton(items)} />
                })
              }
          </div>

          
          
          <div className='flex flex-col gap-3 px-5'>
              {
                  filteredTasks.map((work) => {
                    return  <Works toggleTask={toggleTask} completed={work.completed} id={work.id} key={work.id} setTask2={setTask2} work={work.title}/>
                  })
              }

              <hr className="border-t border-[#303A80] " />
            
            
            {/* //bottom */}
            <div  className='flex max-[483px]:grid max-[483px]:grid-cols-1 justify-between items-center rounded-lg p-4'>

              <div className='flex   gap-5 items-center '>

                <div className='flex gap-2 items-center'>
                  <RxHamburgerMenu /> 
                  <p>Total : {total}</p>
                </div>
                <p>Completed: {completedCount}</p>
                <p>Pending: {pendingCount}</p>

              </div>

              <button onClick={() => setTask2([])} className="max-[483px]:justify-self-center w-fit max-[483px]:px-4
              max-[483px]:mt-4 flex items-center gap-2 py-2 px-4 text-red-500 rounded-full border-2">
                  <AiOutlineDelete className='text-lg'/>
                  Clear All
              </button>


             </div>
            

          </div>

          

          


           


          

          
         
               
          </div>

          
             
        </div>
    </>
  )
}

export default App
