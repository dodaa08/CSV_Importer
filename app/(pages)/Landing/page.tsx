import { Header } from "@/app/components/Index";
import CardC from "@/app/components/Card";
import Hero from "@/app/components/Hero";

const Landing = ()=>{
    return (
        <>
        <div className="min-h-screen flex flex-col">
            <div className="flex justify-center border-2 border-b">
            <Header />
            </div>

            <div className="flex-1 flex flex-col justify-center items-center gap-50">
         
            <div className="flex justify-center">
            <Hero />
            </div>


            <div className="flex justify-center items-center">
              <CardC />
            </div>
            </div>
        </div>        
        </>
    )
}

export default Landing;
