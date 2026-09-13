/**
 * How the kids programme maps to the AI Literacy Framework (AILit).
 *
 * The framework is published by the OECD and the European Commission, with
 * support from Code.org (now CodeAI); the final version launched on 18 June
 * 2026 after feedback from over 2,000 people in more than 100 countries. It is
 * "all rights reserved", so the site names its domains and competence numbers
 * and links to it, but does not reproduce its text.
 *
 * The mapping is ours and says so on the page. Nobody at the OECD or the
 * Commission has reviewed it, and the copy must never suggest otherwise.
 *
 * Every row below must be backed by a topic in that stage's "What they learn"
 * list (kids.ts and Programme.tsx) or its stated approach. Three competences
 * had no home before this was written, so each gained a topic: Engage 5 (AI's
 * energy and resource cost), Create 4 (authenticity and credit) and Shape 3
 * (how data shapes a system). If a topic is removed, remove its row here too.
 * Engage 1 and Manage 2 are not claimed; the page does not say "full coverage".
 */

export const AILIT_URL = "https://ailiteracyframework.org/";

export const AILIT_NAME = "AI Literacy Framework";
export const AILIT_PUBLISHERS = "the OECD and the European Commission";

export type AilitDomain = {
  key: "engage" | "create" | "manage" | "shape";
  name: string;
  /** Plain-language gloss for a parent, not the framework's own wording. */
  gloss: string;
  /** What this looks like at AkiliNest, stage by stage. */
  stages: { stage: string; does: string; competences: number[] }[];
};

export const ailitDomains: AilitDomain[] = [
  {
    key: "engage",
    name: "Engage with AI",
    gloss: "Understand what AI is doing, decide whether to trust what it says, and weigh what it costs.",
    stages: [
      { stage: "Explorers", does: "How AI works, checking its answers, why feeds recommend what they do, and its cost to the planet", competences: [2, 3, 4, 5] },
      { stage: "Innovators", does: "Bias, fairness, and whether a use of AI fits human values", competences: [6, 7] },
    ],
  },
  {
    key: "create",
    name: "Create with AI",
    gloss: "Start from their own idea, use AI to push it further, and give honest credit for what made the work.",
    stages: [
      { stage: "Sprouts", does: "Their own story first, then AI to explore it, and saying whose idea is whose", competences: [1, 4] },
      { stage: "Explorers", does: "Prompting with intention, and refining what comes back", competences: [3] },
      { stage: "Builders", does: "Prototype with several tools, improve through feedback, and handle copyright and credit", competences: [2, 3, 4] },
    ],
  },
  {
    key: "manage",
    name: "Manage AI",
    gloss: "Decide when AI belongs in a task at all, and stay in charge of it when it does.",
    stages: [
      { stage: "Builders", does: "A creative brief before any tool opens: which parts need a person, which a tool", competences: [1, 3] },
      { stage: "Innovators", does: "Check AI along the way in real research, and redirect it when it drifts", competences: [4] },
    ],
  },
  {
    key: "shape",
    name: "Shape AI",
    gloss: "Understand who an AI system is built for, how data shapes it, and how it could work better for people.",
    stages: [
      { stage: "Explorers", does: "Where the data behind AI comes from", competences: [3] },
      { stage: "Builders", does: "Test what they build against what users actually need", competences: [2] },
      { stage: "Innovators", does: "Find a system's limits, question its data, and design improvements for real problems", competences: [1, 3, 4] },
    ],
  },
];

/** "Engage 2, 3, 4 and 5", for the stage rows. */
export function competenceLabel(domain: AilitDomain["name"], numbers: number[]): string {
  const short = domain.split(" ")[0];
  const list =
    numbers.length > 1 ? `${numbers.slice(0, -1).join(", ")} and ${numbers[numbers.length - 1]}` : `${numbers[0]}`;
  return `${short} ${list}`;
}
