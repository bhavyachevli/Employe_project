import React from 'react'

const CreateTask = () => {
  return (
    <>
            <div className="p-5 bg-[#1c1c1c] mt-10 rounded">
          <form className="flex flex-wrap w-full items-start justify-around  gap-5">
            <div className="w-1/2 flex flex-col justify-start items-center">
              <div>
                <h3 className="mt-5 font-bold text-2xl">Task Title</h3>
                <input type="text" placeholder="Enter Your Task.." className="border-1 border-gray-400 bg-transparent w-[40vw] h-[5vh] rounded-xl mt-1 py-5 px-5 outline-none" />
              </div>
              <div>
                <h3 className="mt-5 font-bold text-2xl">Date</h3>
                <input type="date" placeholder="PLease select Your Date" className="border-1 border-gray-400 bg-transparent w-[40vw] h-[5vh] rounded-xl mt-1 py-5 px-5 outline-none" />
              </div>
              <div>
                <h3 className="mt-5 font-bold text-2xl">Assign To</h3>
                <input type="text" placeholder="Employe name.." className=" w-[40vw] h-[5vh] border-1 border-gray-400 bg-transparent rounded-xl mt-1 py-5 px-5 outline-none" />
              </div>
              <div>
                <h3 className="mt-5 font-bold text-2xl">Categories</h3>
                <input type="text" placeholder="write categorie. i.e. Devloper , accountant , etc.." className="w-[40vw] h-[5vh] rounded-xl mt-1 py-5 px-5 border-1 border-gray-400 bg-transparent outline-none" />
              </div>
            </div>

            <div className="flex flex-col justify-start mt-10">
              <h3 className="mb-2 font-bold text-2xl">Description</h3>
              <textarea
                name="description"
                id=""
                cols="100"
                rows="12"
                className="border-1 border-gray-400 bg-transparent rounded-xl p-4 outline-none"
              ></textarea>
              <button className="border-2 border-emerald-500 bg-emerald-300 rounded-full p-2 mt-5 gap-3 text-black font-bold text-xl rounded-xl">Create Task</button>
            </div>
          </form>
        </div>
      
    </>
  )
}

export default CreateTask
