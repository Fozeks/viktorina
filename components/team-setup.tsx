"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Plus, Minus, Play } from "lucide-react"
import type { Team } from "@/app/page"

const TEAM_COLORS = [
  "bg-red-500",
  "bg-blue-500",
  "bg-green-500",
  "bg-yellow-500",
  "bg-purple-500",
  "bg-pink-500",
  "bg-orange-500",
  "bg-teal-500",
]

type TeamSetupProps = {
  onStartGame: (teams: Team[]) => void
}

export function TeamSetup({ onStartGame }: TeamSetupProps) {
  const [teamCount, setTeamCount] = useState(2)
  const [teamNames, setTeamNames] = useState<string[]>(["Команда 1", "Команда 2"])

  const handleTeamCountChange = (delta: number) => {
    const newCount = Math.max(1, Math.min(8, teamCount + delta))
    setTeamCount(newCount)

    const newNames = [...teamNames]
    if (newCount > teamNames.length) {
      for (let i = teamNames.length; i < newCount; i++) {
        newNames.push(`Команда ${i + 1}`)
      }
    } else {
      newNames.splice(newCount)
    }
    setTeamNames(newNames)
  }

  const handleNameChange = (index: number, name: string) => {
    const newNames = [...teamNames]
    newNames[index] = name
    setTeamNames(newNames)
  }

  const handleStart = () => {
    const teams: Team[] = teamNames.map((name, index) => ({
      id: index,
      name: name || `Команда ${index + 1}`,
      score: 0,
      color: TEAM_COLORS[index % TEAM_COLORS.length],
    }))
    onStartGame(teams)
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/10 p-4">
      <Card className="w-full max-w-2xl shadow-2xl">
        <CardHeader className="space-y-2 text-center">
          <CardTitle className="text-4xl font-bold text-balance">
            Викторина: Традиции и Культура Народов России
          </CardTitle>
          <CardDescription className="text-lg">Настройте команды и начните игру</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-lg font-semibold">Количество команд:</span>
              <div className="flex items-center gap-3">
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => handleTeamCountChange(-1)}
                  disabled={teamCount <= 1}
                >
                  <Minus className="h-4 w-4" />
                </Button>
                <span className="w-12 text-center text-2xl font-bold">{teamCount}</span>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => handleTeamCountChange(1)}
                  disabled={teamCount >= 8}
                >
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
            </div>

            <div className="space-y-3">
              {teamNames.map((name, index) => (
                <div key={index} className="flex items-center gap-3">
                  <div className={`h-10 w-10 rounded-lg ${TEAM_COLORS[index % TEAM_COLORS.length]}`} />
                  <Input
                    value={name}
                    onChange={(e) => handleNameChange(index, e.target.value)}
                    placeholder={`Команда ${index + 1}`}
                    className="flex-1"
                  />
                </div>
              ))}
            </div>
          </div>

          <Button onClick={handleStart} size="lg" className="w-full text-lg">
            <Play className="mr-2 h-5 w-5" />
            Начать игру
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
