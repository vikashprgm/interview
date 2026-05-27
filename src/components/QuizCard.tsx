import { answerCheck, type question } from "#/utils/quiz"
import { useState } from "react"
import { toast } from "sonner"

export type correct  =  "1" | "2" | "3" | "4"
type quizprop = {
    que : question[],
    ind : number,
    correct : number
}

export const QuizCard = (prop : quizprop)=>{
    const [choose,setChoose] = useState<correct>("1")
    const [res,setRes] = useState<boolean>()
    const [ind,setInd]=useState<number>(prop.ind);
    const quesarr=prop.que;
    return (
        <div className="flex flex-col justify-center items-center">
            <div>
                {quesarr[ind].ques}
            </div>
            <div className="flex gap-3 flex-col pt-5" aria-invalid={res} >
                
                <RadioGroup className="w-fit">
                    <div className="flex items-center gap-3" onClick={()=>setChoose("1")}>
                        <RadioGroupItem value={quesarr[ind].options[0]} id="r1" />
                        <Label htmlFor="r1">{quesarr[ind].options[0]}</Label>
                    </div>
                    <div className="flex items-center gap-3" onClick={()=>setChoose("2")}>
                        <RadioGroupItem value={quesarr[ind].options[1]} id="r2" />
                        <Label htmlFor="r2">{quesarr[ind].options[1]}</Label>
                    </div>
                    <div className="flex items-center gap-3" onClick={()=>setChoose("3")}>
                        <RadioGroupItem value={quesarr[ind].options[2]} id="r3" />
                        <Label htmlFor="r3">{quesarr[ind].options[2]}</Label>
                    </div>
                    <div className="flex items-center gap-3" onClick={()=>setChoose("4")}>
                        <RadioGroupItem value={quesarr[ind].options[3]} id="r4" />
                        <Label htmlFor="r4">{quesarr[ind].options[3]}</Label>
                    </div>
                </RadioGroup>                
            
            <div className="flex items-center justify-center">
                Chosen Option : {choose}
            </div>
            <div className="flex items-center justify-center">
                <button className="rounded-md border bg-black text-white p-2" onClick={ 
                    async()=>{
                    const res = await answerCheck({opt:choose , ques:quesarr[ind] })
                    setRes(res)
                    if(res){
                        if(ind<quesarr.length-1){
                            setInd(ind+1)
                            toast.success("Correct answer")
                        } 
                        else {
                            toast.error("quiz ended")
                            // show a score
                        }
                    }
                    else toast.error("incorrect")
                }}>
                    Submit
                </button>
            </div>
            <div>
            </div>
            </div>
        </div>
    )
}


import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Link } from "@tanstack/react-router"