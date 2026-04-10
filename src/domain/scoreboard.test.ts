import { describe, it, expect } from 'vitest';
import { Scoreboard } from './scoreboard';


// Initial state: all matches start with 0-0 score

describe('Scoreboard - start match', () => {
  it('should start match with 0-0 score and return matchId', () => {
    const scoreboard = new Scoreboard();

    const homeTeam = 'Mexico';
    const awayTeam = 'Canada';

    const match = scoreboard.startMatch(homeTeam, awayTeam);

    expect(match.id).toBeDefined();
    expect(typeof match.id).toBe('string');

    expect(match.homeTeam).toBe(homeTeam);
    expect(match.awayTeam).toBe(awayTeam);
    expect(match.homeScore).toBe(0);
    expect(match.awayScore).toBe(0);
  });
});

describe('Scoreboard - update score', () => {
  it('should update match score by matchId', () => {
    const scoreboard = new Scoreboard();

    const match = scoreboard.startMatch('Spain', 'Brazil');

    const homeScore = 2;
    const awayScore = 1;

    scoreboard.updateScore(match.id, homeScore, awayScore);

    const updatedMatch = scoreboard.getSummary().find(summaryMatch => summaryMatch.id === match.id);

    expect(updatedMatch?.homeScore).toBe(homeScore);
    expect(updatedMatch?.awayScore).toBe(awayScore);
  });

  it('should allow multiple updates on same match', () => {
    const scoreboard = new Scoreboard();

    const match = scoreboard.startMatch('Germany', 'France');

    scoreboard.updateScore(match.id, 1, 0);
    scoreboard.updateScore(match.id, 2, 2);

    const updatedMatch = scoreboard.getSummary().find(summaryMatch => summaryMatch.id === match.id);

    expect(updatedMatch?.homeScore).toBe(2);
    expect(updatedMatch?.awayScore).toBe(2);
  });

  it('should throw error when updating non-existing matchId', () => {
    const scoreboard = new Scoreboard();

    expect(() => {
      scoreboard.updateScore('non-existing-id', 1, 1);
    }).toThrow('Match not found');
  });

  it('should throw error when score is negative', () => {
    const scoreboard = new Scoreboard();

    const match = scoreboard.startMatch('Spain', 'Brazil');

    expect(() => {
      scoreboard.updateScore(match.id, -1, 0);
    }).toThrow('Invalid score');
  });

  it('should not allow decreasing score', () => {
    const scoreboard = new Scoreboard();

    const match = scoreboard.startMatch('Germany', 'France');

    scoreboard.updateScore(match.id, 2, 1);

    expect(() => {
      scoreboard.updateScore(match.id, 1, 1);
    }).toThrow('Score cannot decrease');
  });

  it('should update only target match and not affect others', () => {
    const scoreboard = new Scoreboard();

    const match1 = scoreboard.startMatch('Spain', 'Brazil');
    const match2 = scoreboard.startMatch('Germany', 'France');

    scoreboard.updateScore(match1.id, 3, 1);

    const summary = scoreboard.getSummary();

    const updated = summary.find(summaryMatch => summaryMatch.id === match1.id);
    const untouched = summary.find(summaryMatch => summaryMatch.id === match2.id);

    expect(updated?.homeScore).toBe(3);
    expect(updated?.awayScore).toBe(1);

    expect(untouched?.homeScore).toBe(0);
    expect(untouched?.awayScore).toBe(0);
  });
});

describe('Scoreboard - finish match', () => {
  it('should remove match from scoreboard by matchId', () => {
    const scoreboard = new Scoreboard();

    const match = scoreboard.startMatch('Spain', 'Brazil');

    scoreboard.finishMatch(match.id);

    const summary = scoreboard.getSummary();

    expect(summary).toHaveLength(0);
  });

  it('should remove only target match and keep others', () => {
    const scoreboard = new Scoreboard();

    const match1 = scoreboard.startMatch('Spain', 'Brazil');
    const match2 = scoreboard.startMatch('Germany', 'France');

    scoreboard.finishMatch(match1.id);

    const summary = scoreboard.getSummary();

    expect(summary).toHaveLength(1);
    expect(summary[0]?.id).toBe(match2.id);
  });

  it('should throw error when finishing non-existing matchId', () => {
    const scoreboard = new Scoreboard();

    expect(() => {
      scoreboard.finishMatch('non-existing-id');
    }).toThrow('Match not found');
  });

  it('should allow finishing match after score updates', () => {
    const scoreboard = new Scoreboard();

    const match = scoreboard.startMatch('Italy', 'Uruguay');

    scoreboard.updateScore(match.id, 2, 2);

    scoreboard.finishMatch(match.id);

    const summary = scoreboard.getSummary();

    expect(summary).toHaveLength(0);
  });
});

describe('Scoreboard - getSummary', () => {
  it('should return empty list when no matches exist', () => {
    const scoreboard = new Scoreboard();

    const summary = scoreboard.getSummary();

    expect(summary).toHaveLength(0);
  });

  it('should return all active matches', () => {
    const scoreboard = new Scoreboard();

    const match1 = scoreboard.startMatch('Mexico', 'Canada');
    const match2 = scoreboard.startMatch('Spain', 'Brazil');

    const summary = scoreboard.getSummary();
    const summaryMatchIds = summary.map(summaryMatch => summaryMatch.id);

    expect(summary).toHaveLength(2);
    expect(summaryMatchIds).toContain(match1.id);
    expect(summaryMatchIds).toContain(match2.id);
  });

  it('should sort matches by total score descending', () => {
    const scoreboard = new Scoreboard();

    const match1 = scoreboard.startMatch('Mexico', 'Canada'); // 0
    const match2 = scoreboard.startMatch('Spain', 'Brazil');   // 0
    const match3 = scoreboard.startMatch('Germany', 'France'); // 0

    scoreboard.updateScore(match1.id, 0, 5); // total 5
    scoreboard.updateScore(match2.id, 10, 2); // total 12
    scoreboard.updateScore(match3.id, 2, 2);  // total 4

    const summary = scoreboard.getSummary();

    expect(summary[0]?.id).toBe(match2.id);
    expect(summary[1]?.id).toBe(match1.id);
    expect(summary[2]?.id).toBe(match3.id);
  });

  it('should sort by most recent when total score is equal', () => {
    const scoreboard = new Scoreboard();

    const match1 = scoreboard.startMatch('Mexico', 'Canada');
    const match2 = scoreboard.startMatch('Spain', 'Brazil');

    scoreboard.updateScore(match1.id, 2, 2);
    scoreboard.updateScore(match2.id, 2, 2);

    const summary = scoreboard.getSummary();

    expect(summary[0]?.id).toBe(match2.id);
    expect(summary[1]?.id).toBe(match1.id);
  });
});


