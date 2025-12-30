import { BackgroundLines } from "@/components/ui/background-lines"
import OrbitingSkills from "@/components/OrbitingSkills";
const Skills=()=>{
    return(
        <BackgroundLines>
            <div className="min-h-screen flex items-center justify-center bg-gray-900">
                    <OrbitingSkills />
            </div>
        </BackgroundLines>
    )
}

export default Skills;