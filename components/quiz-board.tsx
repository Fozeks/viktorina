"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { QuestionModal } from "@/components/question-modal"
import { quizData } from "@/lib/quiz-data"
import type { Team } from "@/app/page"

type QuizBoardProps = {
  teams: Team[]
  onUpdateScore: (teamId: number, points: number) => void
}

export function QuizBoard({ teams, onUpdateScore }: QuizBoardProps) {
  const [selectedQuestion, setSelectedQuestion] = useState<{
    category: string
    points: number
    question: any
  } | null>(null)
  const [answeredQuestions, setAnsweredQuestions] = useState<Set<string>>(new Set())

  const handleQuestionClick = (category: string, points: number, question: any) => {
    const key = `${category}-${points}`
    if (!answeredQuestions.has(key)) {
      setSelectedQuestion({ category, points, question })
    }
  }

  const handleQuestionComplete = (teamId: number | null, isCorrect: boolean) => {
    if (selectedQuestion && teamId !== null) {
      const points = isCorrect ? selectedQuestion.points : 0
      onUpdateScore(teamId, points)
    }

    if (selectedQuestion) {
      const key = `${selectedQuestion.category}-${selectedQuestion.points}`
      setAnsweredQuestions(new Set([...answeredQuestions, key]))
    }

    setSelectedQuestion(null)
  }

  return (
    <>
      <div className="overflow-x-auto">
        <div className="min-w-[800px]">
          <div className="grid grid-cols-5 gap-3">
            {quizData.categories.map((category) => (
              <Card key={category.name} className="bg-primary p-4 text-center shadow-lg">
                <h3 className="text-lg font-bold text-primary-foreground text-balance leading-tight">
                  {category.name}
                </h3>
              </Card>
            ))}
          </div>

          <div className="mt-3 grid grid-cols-5 gap-3">
            {quizData.categories.map((category) => (
              <div key={category.name} className="space-y-3">
                {category.questions.map((question) => {
                  const key = `${category.name}-${question.points}`
                  const isAnswered = answeredQuestions.has(key)

                  return (
                    <Card
                      key={question.points}
                      className={`cursor-pointer p-6 text-center transition-all hover:scale-105 ${
                        isAnswered ? "bg-muted text-muted-foreground opacity-50" : "bg-accent shadow-md hover:shadow-lg"
                      }`}
                      onClick={() => handleQuestionClick(category.name, question.points, question)}
                    >
                      <div className={`text-3xl font-bold ${isAnswered ? "" : "text-accent-foreground"}`}>
                        {question.points}
                      </div>
                    </Card>
                  )
                })}
              </div>
            ))}
          </div>
        </div>
      </div>

      {selectedQuestion && (
        <QuestionModal
          question={selectedQuestion.question}
          points={selectedQuestion.points}
          category={selectedQuestion.category}
          teams={teams}
          onComplete={handleQuestionComplete}
        />
      )}
    </>
  )
}
