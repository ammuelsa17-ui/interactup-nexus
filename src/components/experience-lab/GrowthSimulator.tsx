"use client";

import { useState } from "react";
import { Pause, Play, RotateCcw, Trophy, Activity } from "lucide-react";
import { SIMULATOR_LEVELS } from "@/data/phase3";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

interface ActivityEntry {
  id: number;
  label: string;
  tag: "Win" | "Pause" | "Resume" | "Restart";
}

export function GrowthSimulator() {
  const [wins, setWins] = useState(0);
  const [paused, setPaused] = useState(false);
  const [nextId, setNextId] = useState(2);
  const [feed, setFeed] = useState<ActivityEntry[]>([
    {
      id: 1,
      label: "Simulation initialized at Level 1 — Observer (demo mode).",
      tag: "Resume",
    },
  ]);

  const maxWins = SIMULATOR_LEVELS.length;
  const progressPct = Math.round((wins / maxWins) * 100);
  const currentLevelIndex = Math.min(wins, SIMULATOR_LEVELS.length - 1);
  const currentLevel = SIMULATOR_LEVELS[currentLevelIndex];
  const isComplete = wins >= maxWins;

  function appendFeed(label: string, tag: ActivityEntry["tag"]) {
    setFeed((prev) => [{ id: nextId, label, tag }, ...prev].slice(0, 8));
    setNextId((id) => id + 1);
  }

  function handleWin() {
    if (paused || isComplete) return;
    const stepInfo = SIMULATOR_LEVELS[wins];
    const updatedWins = wins + 1;
    setWins(updatedWins);
    appendFeed(
      `Demo milestone ${updatedWins}/${maxWins}: ${stepInfo.milestone}`,
      "Win"
    );
  }

  function handleTogglePause() {
    if (isComplete) return;
    const nextPaused = !paused;
    setPaused(nextPaused);
    appendFeed(
      nextPaused
        ? "Simulation paused — progress preserved locally."
        : "Simulation resumed.",
      nextPaused ? "Pause" : "Resume"
    );
  }

  function handleRestart() {
    setWins(0);
    setPaused(false);
    appendFeed("Simulation restarted to Level 1 — Observer.", "Restart");
  }

  return (
    <div className="rounded-[24px] border border-white/15 bg-[#101828] p-6 text-white sm:p-8 lg:p-10">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/10 pb-6">
        <div>
          <Badge variant="lime">Interactive Demo • Simulation Only</Badge>
          <h3 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
            Growth Journey Simulator
          </h3>
          <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-slate-300">
            Preview how small, consistent actions could progress across five
            symbolic stages. This is strictly a client-side demonstration — it
            does <strong className="text-white">not</strong> issue official
            certificates, points, appreciation scores, or credentials.
          </p>
        </div>

        <Badge
          variant="dark"
          className={cn(
            "border-white/20",
            isComplete
              ? "text-[#C8F36B]"
              : paused
                ? "text-amber-300"
                : "text-white"
          )}
        >
          {isComplete
            ? "Demo Complete"
            : paused
              ? "Paused"
              : `Active • Level ${currentLevel.level}`}
        </Badge>
      </div>

      {/* Visual progress bar */}
      <div className="mt-7">
        <div className="flex items-center justify-between text-xs font-semibold">
          <span className="text-slate-300">
            Demo progress: {wins} of {maxWins} milestones
          </span>
          <span className="text-[#C8F36B]">{progressPct}%</span>
        </div>
        <div
          className="mt-2 h-3 w-full overflow-hidden rounded-full bg-white/10"
          role="progressbar"
          aria-valuenow={progressPct}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Growth journey demonstration progress"
        >
          <div
            className="h-full rounded-full bg-[#C8F36B] transition-all duration-300"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </div>

      {/* 5 Level steps */}
      <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {SIMULATOR_LEVELS.map((stage, idx) => {
          const achieved = idx < wins;
          const active = idx === wins && !isComplete;
          return (
            <div
              key={stage.level}
              className={cn(
                "rounded-[16px] border p-4 transition-colors",
                achieved
                  ? "border-[#C8F36B]/60 bg-[#C8F36B]/10"
                  : active
                    ? "border-[#7167E8] bg-[#7167E8]/15"
                    : "border-white/10 bg-white/[0.03]"
              )}
            >
              <span
                className={cn(
                  "text-[11px] font-semibold uppercase tracking-[0.12em]",
                  achieved
                    ? "text-[#C8F36B]"
                    : active
                      ? "text-[#A59FF7]"
                      : "text-slate-400"
                )}
              >
                Level {stage.level}
              </span>
              <p className="mt-1 text-base font-semibold text-white">
                {stage.name}
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                {stage.description}
              </p>
            </div>
          );
        })}
      </div>

      {/* Interactive controls */}
      <div className="mt-7 flex flex-wrap items-center gap-3">
        <Button
          type="button"
          variant="primary"
          size="md"
          disabled={paused || isComplete}
          onClick={handleWin}
        >
          <Trophy className="h-4 w-4" />
          {isComplete ? "Demo Journey Complete" : "Log Demo Win"}
        </Button>

        <Button
          type="button"
          variant="outlineLight"
          size="md"
          disabled={isComplete}
          onClick={handleTogglePause}
        >
          {paused ? (
            <>
              <Play className="h-4 w-4" />
              Resume
            </>
          ) : (
            <>
              <Pause className="h-4 w-4" />
              Pause
            </>
          )}
        </Button>

        <Button
          type="button"
          variant="outlineLight"
          size="md"
          onClick={handleRestart}
        >
          <RotateCcw className="h-4 w-4" />
          Restart Demo
        </Button>
      </div>

      {/* Activity feed */}
      <div className="mt-8 rounded-[18px] border border-white/10 bg-[#0B1220] p-5">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#C8F36B]">
          <Activity className="h-4 w-4" />
          Simulation Activity Feed
        </div>
        <ul className="mt-4 space-y-2.5 text-xs sm:text-sm">
          {feed.map((entry) => (
            <li
              key={entry.id}
              className="flex flex-wrap items-start justify-between gap-2 border-b border-white/5 pb-2.5 last:border-none last:pb-0"
            >
              <span className="text-slate-200">{entry.label}</span>
              <span className="rounded-md bg-white/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-slate-300">
                {entry.tag}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
