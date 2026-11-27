import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Clock3,
  Gamepad2,
  Medal,
  Sparkles,
  Trophy,
  XCircle,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import footballArena from "@/assets/football-arena.webp.asset.json";
import moviesArena from "@/assets/movies-arena.webp.asset.json";
import musicArena from "@/assets/music-arena.webp.asset.json";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  ARENAS,
  getAnswerPoints,
  POINTS_PER_CORRECT,
  QUESTIONS,
  QUESTION_SECONDS,
  ROUND_QUESTION_COUNT,
  type ArenaId,
} from "@/lib/trivia";

type View = "hub" | "round" | "results";

const ARENA_PHOTOS: Partial<Record<ArenaId, string>> = {
  movies: moviesArena.url,
  music: musicArena.url,
  football: footballArena.url,
};

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "TriviaKe — Quick-fire trivia arenas" },
      {
        name: "description",
        content: "Play quick trivia rounds across movies, music, sport, science and more. Pick an arena and climb your score.",
      },
      { property: "og:title", content: "TriviaKe — Quick-fire trivia arenas" },
      {
        property: "og:description",
        content: "Play quick trivia rounds across movies, music, sport, science and more. Pick an arena and climb your score.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Space+Grotesk:wght@400;500;600;700&display=swap",
      },
    ],
  }),
  component: Index,
});

function Index() {
  const [view, setView] = useState<View>("hub");
  const [activeArena, setActiveArena] = useState<ArenaId>("movies");
  const [questionIndex, setQuestionIndex] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(QUESTION_SECONDS);
  const [score, setScore] = useState(0);
  const [correctAnswers, setCorrectAnswers] = useState(0);
  const [bestScore, setBestScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [hasAnswered, setHasAnswered] = useState(false);
  const [leaderboardOpen, setLeaderboardOpen] = useState(false);

  const activeQuestions = QUESTIONS[activeArena];
  const currentQuestion = activeQuestions[questionIndex];
  const currentArena = ARENAS.find((arena) => arena.id === activeArena) ?? ARENAS[0];
  const accuracy = Math.round((correctAnswers / ROUND_QUESTION_COUNT) * 100);

  useEffect(() => {
    if (view !== "round" || hasAnswered) return;

    const timeoutId = window.setTimeout(() => {
      if (secondsLeft <= 1) {
        setSecondsLeft(0);
        setSelectedAnswer(-1);
        setHasAnswered(true);
        return;
      }

      setSecondsLeft((remaining) => remaining - 1);
    }, 1000);

    return () => window.clearTimeout(timeoutId);
  }, [hasAnswered, secondsLeft, view]);

  const startRound = (arenaId: ArenaId) => {
    setActiveArena(arenaId);
    setQuestionIndex(0);
    setSecondsLeft(QUESTION_SECONDS);
    setScore(0);
    setCorrectAnswers(0);
    setSelectedAnswer(null);
    setHasAnswered(false);
    setView("round");
  };

  const submitAnswer = (choiceIndex: number) => {
    if (hasAnswered || !currentQuestion) return;

    const isCorrect = choiceIndex === currentQuestion.correctIndex;
    setSelectedAnswer(choiceIndex);
    setHasAnswered(true);

    if (isCorrect) {
      setScore((currentScore) => currentScore + getAnswerPoints(true));
      setCorrectAnswers((count) => count + 1);
    }
  };

  const continueRound = () => {
    if (questionIndex >= ROUND_QUESTION_COUNT - 1) {
      setBestScore((previousBest) => Math.max(previousBest, score));
      setView("results");
      return;
    }

    setQuestionIndex((currentIndex) => currentIndex + 1);
    setSecondsLeft(QUESTION_SECONDS);
    setSelectedAnswer(null);
    setHasAnswered(false);
  };

  const returnToArenas = () => {
    setView("hub");
    setSelectedAnswer(null);
    setHasAnswered(false);
  };

  return (
    <div className="hub-shell">
      <header className="site-header">
        <a className="brand-lockup" href="/" aria-label="TriviaKe home" onClick={(event) => event.preventDefault()}>
          <span className="brand-icon"><Gamepad2 aria-hidden="true" /></span>
          <span className="brand-word">Trivia<span className="brand-highlight">Ke</span></span>
        </a>
        <div className="header-actions">
          <span className="header-note"><Sparkles aria-hidden="true" /> Quick-fire trivia</span>
          <Button variant="outline" className="leaderboard-nav" onClick={() => setLeaderboardOpen(true)}>
            <Trophy aria-hidden="true" /> Leaderboard
          </Button>
          <span className="profile-mark" aria-label="Guest player">TK</span>
        </div>
      </header>

      <main className="hub-content">
        {view === "hub" ? (
          <div className="hub-page">
            <section className="intro-row" aria-labelledby="page-title">
              <div>
                <p className="eyebrow"><span className="eyebrow-mark" /> PLAY A QUICK ROUND</p>
                <h1 className="page-title" id="page-title">Choose your arena</h1>
                <p className="intro-copy">Three questions. Ten seconds each. Put your knowledge on the board.</p>
              </div>
              <div className="rule-list" aria-label="Round rules">
                <div className="rule-item"><span className="rule-value">3</span><span className="rule-label">Questions</span></div>
                <div className="rule-item"><span className="rule-value">10 sec</span><span className="rule-label">Per question</span></div>
                <div className="rule-item"><span className="rule-value">+10 pts</span><span className="rule-label">Per correct</span></div>
              </div>
            </section>

            <section className="feature-row" aria-label="Featured arena and player score">
              <div className="featured-arena" data-tone="gold">
                <div className="featured-copy">
                  <p className="feature-label"><Sparkles aria-hidden="true" /> FEATURED ARENA</p>
                  <h2 className="feature-title">Movies</h2>
                  <p className="feature-description">Blockbusters, iconic characters, and scenes you know by heart.</p>
                  <Button className="feature-button" onClick={() => startRound("movies")}>
                    Play movies <ArrowRight aria-hidden="true" />
                  </Button>
                </div>
                <div className="feature-photo-wrap" aria-hidden="true">
                  <img className="feature-photo" src={moviesArena.url} alt="" />
                </div>
              </div>

              <aside className="stats-aside" aria-label="Your score">
                <div className="player-row">
                  <span className="player-mark">TK</span>
                  <span className="player-info"><span className="player-name">Guest player</span><span className="player-status">This visit</span></span>
                </div>
                <div className="score-compact">
                  <p className="score-caption">PERSONAL BEST</p>
                  <div className="score-display"><strong>{bestScore}</strong><span>pts</span></div>
                </div>
                <div className="stat-list">
                  <div className="stat-item"><span className="stat-value">{QUESTION_SECONDS} sec</span><span className="stat-label">On the clock</span></div>
                  <div className="stat-item"><span className="stat-value">{POINTS_PER_CORRECT} pts</span><span className="stat-label">Per correct</span></div>
                </div>
                <Button variant="ghost" className="leaderboard-link" onClick={() => setLeaderboardOpen(true)}>
                  View leaderboard <ArrowUpRight aria-hidden="true" />
                </Button>
              </aside>
            </section>

            <section aria-labelledby="arena-heading">
              <div className="section-header">
                <div className="section-heading">
                  <h2 className="section-title" id="arena-heading">All arenas</h2>
                  <span className="section-kicker">12 topics to choose from</span>
                </div>
                <span className="section-kicker">Pick one to play</span>
              </div>
              <div className="arena-grid">
                {ARENAS.map((arena) => {
                  const ArenaIcon = arena.icon;
                  const arenaPhoto = ARENA_PHOTOS[arena.id];
                  return (
                    <Button
                      key={arena.id}
                      variant="ghost"
                      className="arena-tile"
                      data-tone={arena.tone}
                      data-has-photo={Boolean(arenaPhoto)}
                      aria-label={`Play ${arena.name}`}
                      onClick={() => startRound(arena.id)}
                    >
                      {arenaPhoto && <img className="arena-photo" src={arenaPhoto} alt="" aria-hidden="true" loading="lazy" />}
                      <span className="arena-icon-wrap"><ArenaIcon aria-hidden="true" /></span>
                      <span className="arena-copy">
                        <span className="arena-title">{arena.name}</span>
                        <span className="arena-description">{arena.subtitle}</span>
                      </span>
                      <span className="arena-arrow"><ArrowRight aria-hidden="true" /></span>
                    </Button>
                  );
                })}
              </div>
            </section>
          </div>
        ) : view === "round" && currentQuestion ? (
          <section className="game-shell" aria-labelledby="game-title">
            <div className="game-heading">
              <Button variant="ghost" className="back-button" onClick={returnToArenas}>
                <ArrowLeft aria-hidden="true" /> All arenas
              </Button>
              <div className="game-meta">
                <span className="round-topline" data-tone={currentArena.tone}>
                  <currentArena.icon aria-hidden="true" /> {currentArena.name}
                </span>
                <span className="score-chip"><Medal aria-hidden="true" /> {score} pts</span>
                <span className="timer-pill" data-low={secondsLeft <= 3} aria-label={`${secondsLeft} seconds remaining`}>
                  <Clock3 aria-hidden="true" /> {secondsLeft}s
                </span>
              </div>
            </div>

            <div className="game-progress">
              <div className="progress-meta">
                <span>Question {questionIndex + 1} of {ROUND_QUESTION_COUNT}</span>
                <span>Answer before the timer runs out</span>
              </div>
              <div className="progress-rail" role="progressbar" aria-label="Round progress" aria-valuemin={0} aria-valuemax={ROUND_QUESTION_COUNT} aria-valuenow={questionIndex + 1}>
                <div className="progress-fill" style={{ width: `${((questionIndex + 1) / ROUND_QUESTION_COUNT) * 100}%` }} />
              </div>
            </div>

            <div className="question-panel">
              <p className="question-counter">ROUND {questionIndex + 1}</p>
              <h1 className="game-title" id="game-title">{currentQuestion.prompt}</h1>
              <div className="answer-grid" role="group" aria-label="Answer choices">
                {currentQuestion.choices.map((choice, choiceIndex) => {
                  let answerState = "idle";
                  if (hasAnswered && choiceIndex === currentQuestion.correctIndex) answerState = "correct";
                  else if (hasAnswered && choiceIndex === selectedAnswer) answerState = "incorrect";
                  return (
                    <Button
                      key={choice}
                      variant="outline"
                      className="answer-option"
                      data-state={answerState}
                      disabled={hasAnswered}
                      onClick={() => submitAnswer(choiceIndex)}
                    >
                      <span className="answer-letter">{String.fromCharCode(65 + choiceIndex)}</span>
                      <span className="answer-label">{choice}</span>
                    </Button>
                  );
                })}
              </div>
              <div className="answer-feedback" aria-live="polite" data-correct={hasAnswered ? selectedAnswer === currentQuestion.correctIndex : undefined}>
                {hasAnswered ? (
                  selectedAnswer === -1 ? (
                    <><XCircle aria-hidden="true" /> Time’s up. The answer was <strong>{currentQuestion.choices[currentQuestion.correctIndex]}</strong>.</>
                  ) : selectedAnswer === currentQuestion.correctIndex ? (
                    <><CheckCircle2 aria-hidden="true" /> Correct — you earned {POINTS_PER_CORRECT} points.</>
                  ) : (
                    <><XCircle aria-hidden="true" /> Not quite. The answer was <strong>{currentQuestion.choices[currentQuestion.correctIndex]}</strong>.</>
                  )
                ) : (
                  <><Clock3 aria-hidden="true" /> Choose an answer to lock in your points.</>
                )}
              </div>
              {hasAnswered && (
                <div className="game-actions">
                  <Button className="game-next-button" onClick={continueRound}>
                    {questionIndex === ROUND_QUESTION_COUNT - 1 ? "See your score" : "Next question"} <ArrowRight aria-hidden="true" />
                  </Button>
                </div>
              )}
            </div>
          </section>
        ) : (
          <section className="result-screen" aria-labelledby="result-title">
            <div className="result-mark"><Trophy aria-hidden="true" /></div>
            <p className="result-heading"><Sparkles aria-hidden="true" /> ROUND COMPLETE</p>
            <h1 className="result-title" id="result-title">That’s your run.</h1>
            <p className="result-copy">{currentArena.name} arena · Three questions answered</p>
            <div className="result-score"><strong>{score}</strong><span>points</span></div>
            <div className="result-stats">
              <div className="result-stat"><span className="result-stat-value">{correctAnswers}/{ROUND_QUESTION_COUNT}</span><span className="result-stat-label">Correct answers</span></div>
              <div className="result-stat"><span className="result-stat-value">{accuracy}%</span><span className="result-stat-label">Accuracy</span></div>
            </div>
            <div className="result-actions">
              <Button className="result-primary-button" onClick={() => startRound(activeArena)}>
                Play again <ArrowRight aria-hidden="true" />
              </Button>
              <Button variant="outline" onClick={returnToArenas}>Choose another arena</Button>
            </div>
          </section>
        )}
      </main>

      <footer className="page-footer">
        <span>TriviaKe · Quick-fire trivia</span>
        <span>Demo scores stay on this visit</span>
      </footer>

      <Dialog open={leaderboardOpen} onOpenChange={setLeaderboardOpen}>
        <DialogContent className="leaderboard-dialog">
          <DialogHeader className="dialog-header">
            <DialogTitle className="leaderboard-title"><Trophy aria-hidden="true" /> Global leaderboard</DialogTitle>
            <DialogDescription className="leaderboard-description">Live rankings are not connected in this preview.</DialogDescription>
          </DialogHeader>
          <div className="leaderboard-empty">
            <Medal aria-hidden="true" />
            <strong>No live scores yet</strong>
            <p>Your best this visit is {bestScore} pts. Shared rankings will appear here once the live game is connected.</p>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
