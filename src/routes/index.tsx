import { createFileRoute, useLoaderData } from '@tanstack/react-router'
export const Route = createFileRoute('/')({
    loader : ()=> getquiz(),
    component: Home 
  })

import { getquiz, type question } from '#/utils/quiz'
import { QuizCard } from '#/components/QuizCard'

function Home() {
  const questions:question[] = Route.useLoaderData()
  let currindex:number = 0;
  const data = {
    que : questions,
    ind : currindex,
    correct : 0
  }
  return (
    <div>
      <QuizCard {...data} />
    </div>
  )
}
