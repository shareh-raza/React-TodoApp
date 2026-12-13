import { AiOutlineDelete } from "react-icons/ai";
import { TfiReload } from "react-icons/tfi";
import { MdEdit } from "react-icons/md";
import { useState } from "react";

function Works({work,setTask2,id,completed,toggleTask}){
    
    const [isDelete,setIsDelete] = useState(false);

    function DeleteTask(){
        setIsDelete(true);
        setTask2((prev) => prev.filter((task) => task.id !== id))

        setIsDelete(false)
    }

    return (
        <>
         

           <div className=' flex justify-between bg-[#171C3B] rounded-lg items-center'>

             <div className='flex gap-5 p-4'>
                <input checked={completed} onChange={
                  (e) => {
                    toggleTask(id, e.target.checked)
                  }
                } type="checkbox" className='scale-150 accent-indigo-500'/>
                <h1 className={`text-lg ${completed ? "line-through" : "" }`}>{work}</h1>
              </div>

              <div className='p-4 flex gap-3'>
                <button className='text-lg bg-[#25294F] p-2 rounded-lg'>{completed?<TfiReload />:<MdEdit />}</button>
                <button onClick={DeleteTask} className='text-xl p-2 bg-[#292447] text-red-500 rounded-lg'><AiOutlineDelete /></button>
              </div>

           </div>
          
        
        </>
    )
}

export default Works