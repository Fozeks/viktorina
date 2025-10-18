"use client"

import { useState } from "react"
import { TeamSetup } from "@/components/team-setup"
import { QuizBoard } from "@/components/quiz-board"
import { ScoreBoard } from "@/components/score-board"

export type Team = {
  id: number
  name: string
  score: number
  color: string
}

export default function Home() {
  const [teams, setTeams] = useState<Team[]>([])
  const [gameStarted, setGameStarted] = useState(false)

  const handleStartGame = (selectedTeams: Team[]) => {
    setTeams(selectedTeams)
    setGameStarted(true)
  }

  const handleUpdateScore = (teamId: number, points: number) => {
    setTeams(teams.map((team) => (team.id === teamId ? { ...team, score: team.score + points } : team)))
  }

  const handleResetGame = () => {
    setTeams([])
    setGameStarted(false)
  }

  if (!gameStarted) {
    return <TeamSetup onStartGame={handleStartGame} />
  }

  return (
    <div className="min-h-screen bg-background p-4 md:p-8">
      <div className="mx-auto max-w-7xl space-y-6">
        <ScoreBoard teams={teams} onReset={handleResetGame} />
        <QuizBoard teams={teams} onUpdateScore={handleUpdateScore} />
      </div>
    </div>
  )
}
