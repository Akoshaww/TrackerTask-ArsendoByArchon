
import { Button } from "./ui/button";
interface HeaderProps{
  theme: "light" | "dark";
  toggleTheme: () => void;
//   focusMode:()=> void
}

export const Header: React.FC<HeaderProps>=({ theme, toggleTheme })=>{
    return(
        <>
            <div className="flex justify-around items-center w-full p-3">  
            
            <h1><span className="sm:text-3xl font-extrabold bg-linear-to-r from-blue-400 to-blue-500 bg-clip-text text-transparent">Ascendo</span>
            <span className="sm:text-3xl font-extrabold bg-linear-to-r from-blue-500 to-blue-700 bg-clip-text text-transparent">By</span>
            <span className="sm:text-3xl font-extrabold bg-linear-to-r from-blue-700 to-blue-600 bg-clip-text text-transparent">Archon</span></h1>
            
            <div className="flex items-center flex-col gap-2">
            <p className="text-blue-600  ml-3 text-[12px] sm:text-[20px] font-bold">рекомендуем темную тему!</p>
            <Button onClick={toggleTheme} variant="gradient" className="text-nowrap ">
            {theme === 'light' ? 'Dark Mode🌚' : 'Light Mode🌞'}
            </Button>
            </div>
            {/* <Button variant="gradient" onClick={focusMode}>Focus Mode</Button> */}
        </div>

        <h1 className="text-blue-400 my-4 text-center">Сделано для тренировки практических навыков</h1>
        </>
        
    )
}