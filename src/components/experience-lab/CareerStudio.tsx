"use client";

import { useState } from "react";
import { Check, Copy, RotateCcw, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { cn } from "@/lib/utils";

type AchievementCategory =
  | "Public Speaking & Debate"
  | "Live Project / Field Audit"
  | "Campus Leadership"
  | "Startup & Venture Building"
  | "Workshop & Learning";

type PostTone = "Professional" | "Reflective" | "Concise";

const CATEGORIES: AchievementCategory[] = [
  "Public Speaking & Debate",
  "Live Project / Field Audit",
  "Campus Leadership",
  "Startup & Venture Building",
  "Workshop & Learning",
];

const TONES: PostTone[] = ["Professional", "Reflective", "Concise"];

function generateLinkedInPost(
  category: AchievementCategory,
  rawAchievement: string,
  tone: PostTone
): string {
  const detail = rawAchievement.trim();

  if (tone === "Professional") {
    return [
      `Milestone update — ${category}`,
      "",
      detail,
      "",
      "Key focus areas:",
      `• Translating practical effort into clear outcomes within ${category.toLowerCase()}`,
      "• Staying accountable to structured feedback and peer collaboration",
      "• Applying these lessons to upcoming projects and teams",
      "",
      "Grateful to the peers and mentors who shared constructive perspective along the way. Open to connecting with others building in this space.",
      "",
      `#${category.replace(/[^A-Za-z0-9]/g, "")} #SkillBuilding #ContinuousLearning`,
    ].join("\n");
  }

  if (tone === "Reflective") {
    return [
      `A quick reflection from my recent ${category.toLowerCase()} experience:`,
      "",
      detail,
      "",
      "What stood out most was how much clarity comes from showing up, trying the hard reps, and learning openly alongside peers. Small, consistent steps compound faster than waiting to feel completely ready.",
      "",
      "What is one skill or challenge you are intentionally practicing right now?",
      "",
      `#PersonalGrowth #LearningInPublic #${category.replace(/[^A-Za-z0-9]/g, "")}`,
    ].join("\n");
  }

  return [
    `Recent step in ${category}:`,
    "",
    detail,
    "",
    "Focused on clear execution, honest feedback, and showing up consistently.",
    "",
    `#Growth #${category.replace(/[^A-Za-z0-9]/g, "")}`,
  ].join("\n");
}

export function CareerStudio() {
  const [category, setCategory] = useState<AchievementCategory>(
    "Public Speaking & Debate"
  );
  const [description, setDescription] = useState("");
  const [tone, setTone] = useState<PostTone>("Professional");
  const [output, setOutput] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  function handleGenerate() {
    setError(null);
    setCopied(false);
    if (!description.trim()) {
      setError(
        "Write a brief real achievement in your own words first — Career Studio never invents facts for you."
      );
      return;
    }
    setOutput(generateLinkedInPost(category, description, tone));
  }

  async function handleCopy() {
    if (!output.trim()) return;
    try {
      await navigator.clipboard.writeText(output);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  }

  function handleReset() {
    setCategory("Public Speaking & Debate");
    setDescription("");
    setTone("Professional");
    setOutput("");
    setError(null);
    setCopied(false);
  }

  return (
    <div className="rounded-[24px] border border-[#E4E7EC] bg-white p-6 shadow-sm sm:p-8">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#E4E7EC] pb-5">
        <div>
          <Badge variant="violet">Career Studio • Client-Side Templates</Badge>
          <h3 className="mt-3 text-2xl font-semibold tracking-tight text-[#101828]">
            LinkedIn Achievement Content Generator
          </h3>
          <p className="mt-1.5 max-w-xl text-sm text-[#667085]">
            Turn something you genuinely built or practiced into a clean,
            editable LinkedIn draft using deterministic local templates — no AI
            API and no fabricated accomplishments.
          </p>
        </div>

        <button
          type="button"
          onClick={handleReset}
          className="inline-flex min-h-[44px] items-center gap-1.5 rounded-[12px] border border-[#E4E7EC] bg-[#F6F7F2] px-4 text-xs font-semibold text-[#101828] transition-colors hover:border-[#101828]"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Clear &amp; Reset
        </button>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Input panel */}
        <div className="space-y-5 lg:col-span-6">
          <div>
            <label
              htmlFor="studio-category"
              className="mb-1.5 block text-sm font-medium text-[#101828]"
            >
              Achievement category
            </label>
            <select
              id="studio-category"
              value={category}
              onChange={(e) =>
                setCategory(e.target.value as AchievementCategory)
              }
              className="nexus-select rounded-[12px] border border-[#E4E7EC] bg-[#F6F7F2] text-sm font-medium text-[#101828] focus:border-[#7167E8] focus:bg-white focus:outline-none"
            >
              {CATEGORIES.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="studio-description"
              className="mb-1.5 block text-sm font-medium text-[#101828]"
            >
              Your real achievement or learning{" "}
              <span className="text-red-600">*</span>
            </label>
            <textarea
              id="studio-description"
              rows={4}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Example: Delivered my first impromptu 2-minute talk during a weekend fluency session and practiced structuring a clear opening and takeaway."
              className="w-full rounded-[12px] border border-[#E4E7EC] bg-[#F6F7F2] p-4 text-sm text-[#101828] placeholder:text-[#667085] focus:border-[#7167E8] focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <p className="mb-2 text-sm font-medium text-[#101828]">Tone</p>
            <div
              className="flex flex-wrap gap-2"
              role="radiogroup"
              aria-label="Select post tone"
            >
              {TONES.map((item) => {
                const active = tone === item;
                return (
                  <button
                    key={item}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    onClick={() => setTone(item)}
                    className={cn(
                      "min-h-[44px] rounded-full border px-5 text-xs font-semibold transition-colors",
                      active
                        ? "border-[#101828] bg-[#101828] text-white"
                        : "border-[#E4E7EC] bg-[#F6F7F2] text-[#101828] hover:border-[#101828]"
                    )}
                  >
                    {item}
                  </button>
                );
              })}
            </div>
          </div>

          {error && (
            <p
              role="alert"
              className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
            >
              {error}
            </p>
          )}

          <Button
            type="button"
            variant="primary"
            size="lg"
            onClick={handleGenerate}
            className="w-full sm:w-auto"
          >
            <Sparkles className="h-4 w-4" />
            Generate Editable Draft
          </Button>
        </div>

        {/* Editable output panel */}
        <div className="flex flex-col lg:col-span-6">
          <div className="mb-1.5 flex items-center justify-between gap-2">
            <label
              htmlFor="studio-output"
              className="text-sm font-medium text-[#101828]"
            >
              Editable LinkedIn draft
            </label>
            <button
              type="button"
              onClick={handleCopy}
              disabled={!output.trim()}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-[#E4E7EC] bg-[#F6F7F2] px-3 text-xs font-semibold text-[#101828] transition-colors hover:border-[#101828] disabled:cursor-not-allowed disabled:opacity-45"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-600" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  Copy draft
                </>
              )}
            </button>
          </div>
          <textarea
            id="studio-output"
            rows={12}
            value={output}
            onChange={(e) => setOutput(e.target.value)}
            placeholder="Your generated LinkedIn draft will appear here. You can edit every line directly before copying."
            className="w-full flex-1 rounded-[16px] border border-[#E4E7EC] bg-[#F6F7F2] p-4 font-sans text-sm leading-relaxed text-[#101828] placeholder:text-[#667085] focus:border-[#7167E8] focus:bg-white focus:outline-none"
          />
        </div>
      </div>
    </div>
  );
}
