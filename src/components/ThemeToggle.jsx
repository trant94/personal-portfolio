import { Moon, Sun } from "lucide-react"; 
import { useState } from "react"; 
import { cn } from "@/lib/utils";

export const ThemeToggle = ()  => {
    const[isDarkMode, setIsDarkMode] = useState(false); /*Set to True if you want dark mode as a default theme */ 
    const toggleTheme = () => {
        if(isDarkMode){
            document.documentElement.classList.remove("dark");
            setIsDarkMode(false); 
        }
        else{
            document.documentElement.classList.add("dark");
            setIsDarkMode(true); 
        }
    };


    return (
    <button onClick ={toggleTheme}
    className = {cn("fixed max-sm:hidden top-4 right-1 z-50 p-2 rounded-full transition-colors duration-300", 
                        "focus:outline-hidden"



    )}
    
    > 
    {" "}
    {isDarkMode ? (<Sun className = "h-6 w-6 text-yellow-300" /> ): (<Moon className = "h-6 w-6 text-blue-900" />) }
    </button>
    );

};