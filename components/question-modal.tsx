"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { Check, X } from "lucide-react"
import type { Team } from "@/app/page"

type QuestionModalProps = {
  question: any
  points: number
  category: string
  teams: Team[]
  onComplete: (teamId: number | null, isCorrect: boolean) => void
}

export function QuestionModal({ question, points, category, teams, onComplete }: QuestionModalProps) {
  const [selectedTeam, setSelectedTeam] = useState<string>("")
  const [selectedAnswer, setSelectedAnswer] = useState<string>("")
  const [showAnswer, setShowAnswer] = useState(false)

  const handleSubmit = () => {
    if (!selectedTeam) return

    const isCorrect = question.type === "multiple-choice" ? selectedAnswer === question.correctAnswer : true

    setShowAnswer(true)
  }

  const handleComplete = (isCorrect: boolean) => {
    onComplete(selectedTeam ? Number.parseInt(selectedTeam) : null, isCorrect)
  }

  return (
    <Dialog open={true} onOpenChange={() => onComplete(null, false)}>
      <DialogContent className="max-w-3xl">
        <DialogHeader>
          <DialogTitle className="text-2xl text-balance">
            {category} - {points} баллов
          </DialogTitle>
          <DialogDescription>
            {question.type === "multiple-choice" ? "Выберите правильный ответ" : "Ответьте на вопрос"}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {question.image && (
            <div className="flex justify-center">
              <div className="relative h-48 w-full overflow-hidden rounded-lg bg-muted">
                <img src={question.image || "/placeholder.svg"} alt="Вопрос" className="h-full w-full object-cover" />
              </div>
            </div>
          )}

          <div className="rounded-lg bg-secondary/20 p-6">
            <p className="text-lg font-medium text-balance leading-relaxed">{question.question}</p>
          </div>

          {question.type === "multiple-choice" && !showAnswer && (
            <RadioGroup value={selectedAnswer} onValueChange={setSelectedAnswer}>
              <div className="space-y-3">
                {question.options.map((option: string, index: number) => (
                  <div
                    key={index}
                    className="flex items-center space-x-3 rounded-lg border-2 p-4 transition-colors hover:bg-accent/10"
                  >
                    <RadioGroupItem value={option} id={`option-${index}`} />
                    <Label htmlFor={`option-${index}`} className="flex-1 cursor-pointer text-base">
                      {option}
                    </Label>
                  </div>
                ))}
              </div>
            </RadioGroup>
          )}

          {showAnswer && (
            <div className="rounded-lg border-2 border-primary bg-primary/10 p-6">
              <p className="mb-2 font-semibold text-primary">Правильный ответ:</p>
              <p className="text-lg leading-relaxed">{question.answer}</p>
              {question.explanation && (
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{question.explanation}</p>
              )}
            </div>
          )}

          <div className="space-y-4">
            <div>
              <Label className="mb-2 block text-sm font-medium">Какая команда отвечает?</Label>
              <RadioGroup value={selectedTeam} onValueChange={setSelectedTeam}>
                <div className="grid gap-2 md:grid-cols-2">
                  {teams.map((team) => (
                    <div
                      key={team.id}
                      className="flex items-center space-x-3 rounded-lg border-2 p-3 transition-colors hover:bg-accent/10"
                    >
                      <RadioGroupItem value={team.id.toString()} id={`team-${team.id}`} />
                      <Label htmlFor={`team-${team.id}`} className="flex flex-1 cursor-pointer items-center gap-2">
                        <div className={`h-4 w-4 rounded ${team.color}`} />
                        <span>{team.name}</span>
                      </Label>
                    </div>
                  ))}
                </div>
              </RadioGroup>
            </div>

            {!showAnswer ? (
              <Button
                onClick={handleSubmit}
                disabled={!selectedTeam || (question.type === "multiple-choice" && !selectedAnswer)}
                className="w-full"
                size="lg"
              >
                Показать ответ
              </Button>
            ) : (
              <div className="flex gap-3">
                <Button
                  onClick={() => handleComplete(true)}
                  className="flex-1 bg-green-600 hover:bg-green-700"
                  size="lg"
                >
                  <Check className="mr-2 h-5 w-5" />
                  Правильно
                </Button>
                <Button onClick={() => handleComplete(false)} variant="destructive" className="flex-1" size="lg">
                  <X className="mr-2 h-5 w-5" />
                  Неправильно
                </Button>
              </div>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
