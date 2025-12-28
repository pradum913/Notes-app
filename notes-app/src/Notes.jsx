import React, { useState } from 'react'

const Notes = () => {

    const [title, setTitle] = useState()
    const [detail, setDetail] = useState()
    const [task, setTask] = useState([])

    const prevent = (e) => {
        e.preventDefault();


        const copytask = [...task]
        copytask.push({title, detail})
        setTask(copytask);

        setTitle("")
        setDetail("")
        
    }

    const remove = (idx) => {
        const copyTask = [...task]
        copyTask.splice(idx,1)
        setTask(copyTask)
    }


  return (
    <div className='h-screen w-full lg:flex'>
        <form 
        onSubmit={(e)=>{
            prevent(e)
        }}
        className='lg:w-1/2  bg-red-300 flex flex-col gap-10 p-10'>
            <h1 className='text-black text-2xl  font-bold'>Write Your Notes :</h1>
            <input 
            onChange={(e)=>{
                setTitle(e.target.value);              
            }}
            value={title}
            className='h-20 w-full border-2 text-white p-3 outline-none text-2xl'
            type="text"
             placeholder='Enter your title'/>

            <textarea
            onChange={(e)=>{
                setDetail(e.target.value);               
            }}
            value={detail}
            className='h-20 w-full border-2 text-white p-3 outline-none text-2xl'
             placeholder='Enter your details'>
             </textarea>
            <button 
            className='bg-white text-black text-2xl h-20 active:scale-95'
            >Submit</button>
        </form>
        <div className='lg:w-1/2 bg-cyan-300 p-10 '>
        <h1 className='text-black text-2xl font-bold'>Your Notes :</h1>
        <div className='mt-10 flex flex-wrap gap-10 overflow-auto h-[90%]'>
            {task.map(function(elem, idx){

                return <div key={idx} className='h-50 w-46 bg-white rounded-2xl py-2 px-5 flex flex-col justify-between items-center  '>
                    <div className='overflow-auto'>
                    <h1 className='text-xl font-bold'>{elem.title}</h1>
                    <p>{elem.detail}</p>
                    </div>
                    <button
                    onClick={(idx)=>{
                        remove(idx)  
                    }}
                     className='bg-red-500 px-1 w-20 rounded-3xl mb-0 active:scale-95 text-white font-bold'>Delete</button>
                </div>
            })}

        </div>
        </div>
    </div>
  )
}

export default Notes