import { BackgroundLines } from "@/components/ui/background-lines";
import { Globe } from "@/components/ui/globe";
const About=()=>{
    return(
        <BackgroundLines className="flex h-screeen w-screen">
            <div>
                <h1>About me!</h1>
            </div>
            <Globe/>
        </BackgroundLines>
    )
}

export default About;