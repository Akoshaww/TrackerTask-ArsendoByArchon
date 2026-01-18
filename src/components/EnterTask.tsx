import type {Priority}  from "../App";
import { Button } from "./ui/button";

interface EnterTaskProps {
  handleInputChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  inputValue: string;
  priority: Priority;
  setPriority: React.Dispatch<React.SetStateAction<Priority>>;
  addTodo: () => void;
}

export default function enterTask({ 
                    handleInputChange, 
                    inputValue, 
                    priority, 
                    setPriority, 
                    addTodo 
                    }: EnterTaskProps){
    return(
        <>
            <div className="relative w-full max-w-md group ">

              <div className="absolute -inset-0.5 bg-linear-to-r from-blue-600 to-cyan-500 rounded-lg blur opacity-25 group-focus-within:opacity-100 transition duration-1000 group-focus-within:duration-200"></div>
  
              <div className="relative flex items-center">
                <input 
                type="text" 
                placeholder="не забудьте выбрать категорию важности!" onChange={handleInputChange} value={inputValue}
                className="w-full bg-white dark:bg-slate-900 border border-blue-100 dark:border-blue-800 rounded-lg py-4 pl-12 pr-4 text-blue-900 dark:text-blue-100 placeholder-blue-300 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-300"
                />
                <div className="absolute left-4 text-blue-500">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"></path></svg>
              </div>
            </div>
            </div>
          <div className=" flex justify-around gap-4 my-4">
            <select className=" ring-1 ring-blue-500 py-3 font-bold font-mono px-6 rounded-2xl" value={priority} onChange={(e)=>setPriority(e.target.value as Priority)}>
            <option className="text-black font-bold font-mono" value="easy">Easy</option>
            <option className="text-black font-bold font-mono" value="medium">Medium</option>
            <option className="text-black font-bold font-mono" value="focus mode">Focus mode</option>
            </select>

            <Button variant="gradient" type='submit' onClick={addTodo}>+add todo</Button>
          </div>
          
        </>
    )
}