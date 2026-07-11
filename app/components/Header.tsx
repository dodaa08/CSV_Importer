"use client";
import { MoonIcon,SunIcon, Menu, User2Icon, Search, BellIcon } from "lucide-react";
import { useTheme } from "next-themes";

const Header = ()=>{
    const { theme, setTheme} = useTheme();

    return (
        <>
        <div className="flex flex-col justify-center w-full px-50 py-10">
            <div className="flex justify-between w-full">
                
            <div className="flex gap-4">
                <Menu />
                <Search />
            </div>

            <div className="flex gap-4">
              <button onClick={()=>setTheme(theme === "dark" ? "light" : "dark")}>
                {
                    theme == "light" ? <MoonIcon /> : <SunIcon />
                }                
             </button>
              <BellIcon />
              <User2Icon />
            </div>
            </div>
        </div>   
        </>
    )
};

export default Header;
