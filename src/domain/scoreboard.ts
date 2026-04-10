import { type Match } from './match';

export class Scoreboard {
  private matches = new Map<string, Match>();
  private counter = 0;

  public startMatch(homeTeam: string, awayTeam: string): Match {
    const match: Match = {
      id: crypto.randomUUID(),
      homeTeam,
      awayTeam,
      homeScore: 0,
      awayScore: 0,
      startedAt: Date.now(),
      order: this.counter++,
    };

    this.matches.set(match.id, match);

    return match; // ssh-keygen -t ed25519 -C "your_email@example.com"
  }

  public updateScore(matchId: string, homeScore: number, awayScore: number): void {
    const match = this.matches.get(matchId);

    if (!match) {
      throw new Error('Match not found');
    }

    if (homeScore < 0 || awayScore < 0) {
      throw new Error('Invalid score');
    }

    if (homeScore < match.homeScore || awayScore < match.awayScore) {
      throw new Error('Score cannot decrease');
    }

    match.homeScore = homeScore;
    match.awayScore = awayScore;
  }

  finishMatch(matchId: string): void {
    const match = this.matches.get(matchId);

    if (!match) {
      throw new Error('Match not found');
    }

    this.matches.delete(matchId);
  }

  getSummary(): Match[] {
    const matches = Array.from(this.matches.values());

    const sortedMatches = matches.sort((a, b) => {
      const bTotalScore = b.homeScore + b.awayScore;
      const aTotalScore = a.homeScore + a.awayScore;

      const scoreDiff = bTotalScore - aTotalScore;

      if (scoreDiff !== 0) {
        return scoreDiff;
      }

      const timeDiff = b.startedAt - a.startedAt;

      if (timeDiff !== 0) {
        return timeDiff;
      }

      return b.order - a.order;
      });

    return sortedMatches;
  }
}
