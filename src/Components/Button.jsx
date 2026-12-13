import { IoMdCheckmark } from "react-icons/io";

function Button({butt,onClick, active,total,completedCount,pendingCount}){

    let count = 0;
    if(butt === 'All')
        count = total
    else if(butt === 'Completed')
        count = completedCount
    else if(butt === 'Pending')
        count = pendingCount
    

    return (
        <>
         

         <button onClick={onClick}
            className={`text-white px-5 py-3 rounded-full items-center transition-all
            ${active ? "bg-[#6366F1]" : "bg-[#252D4A]"}`} >

                {butt}: {count}
            </button>

        
        </>
    )
}

export default Button