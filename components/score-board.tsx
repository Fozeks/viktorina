"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { RotateCcw, Trophy } from "lucide-react"
import type { Team } from "@/app/page"

type ScoreBoardProps = {
  teams: Team[]
  onReset: () => void
}

export function ScoreBoard({ teams, onReset }: ScoreBoardProps) {
  const sortedTeams = [...teams].sort((a, b) => b.score - a.score)
  const maxScore = Math.max(...teams.map((t) => t.score), 1)

  return (
    <Card className="p-6">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="flex items-center gap-2 text-2xl font-bold">
          <Trophy className="h-6 w-6 text-accent" />
          Счёт команд
        </h2>
        <Button variant="outline" onClick={onReset}>
          <RotateCcw className="mr-2 h-4 w-4" />
          Новая игра
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {sortedTeams.map((team, index) => (
          <div
            key={team.id}
            className="relative overflow-hidden rounded-lg border-2 bg-card p-4 shadow-sm transition-all hover:shadow-md"
          >
            {index === 0 && team.score > 0 && (
              <div className="absolute right-2 top-2">
                <Trophy className="h-5 w-5 text-accent" />
              </div>
            )}
            <div className="mb-2 flex items-center gap-2">
              <div className={`h-4 w-4 rounded ${team.color}`} />
              <span className="font-semibold text-card-foreground">{team.name}</span>
            </div>
            <div className="text-3xl font-bold text-primary">{team.score}</div>
            <div className="mt-2 h-2 overflow-hidden rounded-full bg-muted">
              <div
                className={`h-full ${team.color} transition-all duration-500`}
                style={{ width: `${(team.score / maxScore) * 100}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </Card>
  )
}
