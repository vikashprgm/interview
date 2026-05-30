const data:question[] = [
    {
        id : "1234",
        ques : "What is a prime",
        correct : "1",
        options : ["A Number", "An Integer" , "3rd option" , " 4th option"]
    },
    {
        id : "1235",
        ques : "What are co-primes",
        correct : "1",
        options : ["Consecutive primes", "An Integer" , "3rd option" , " 4th option"]
    }
]

export type question= {
    id: string,
    ques : string,
    correct : "1" | "2" | "3" | "4",
    options : string[]
}

type answerprop = {
    opt : string,
    ques : question
}

export function getquiz() : question[] {
    return data
}

export function answerCheck ( prop : answerprop ) {
    const id:string  = prop.ques.id
    const chosen:string = prop.opt

    for(let i = 0; i<data.length ; i++){
        if(id===data[i].id){
            if(chosen===data[i].correct){
                return true
            }
            return false
        }
    }
}
export function getquizscore(score:number){

}