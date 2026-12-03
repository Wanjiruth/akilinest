const base = import.meta.env.BASE_URL;

export function asset(path: string): string {
  return `${base}${path.replace(/^\//, "")}`;
}

export const IMAGES = {
  parentLearning3: "images/parent-learning-3.jpg",
  /** Parent at work at home, cropped so no child is in the frame. */
  parentHands: "images/parent-learning-1-hands.jpg",
  /** Hands, laptop and robotics kit from a class, cropped so no face shows. */
  sessionHands: "images/session-hands.jpg",
  pitchStage: "images/pitch-stage.jpg",
  pitchGroup: "images/pitch-group.jpg",
  sessionLaptop: "images/session-laptop.jpg",
  sessionClassroom: "images/session-classroom.jpg",
  heroCohort: "images/hero-cohort.jpg",
  pitchStage2: "images/pitch-stage-2.jpg",
  sessionScreen: "images/session-screen.jpg",
  learnerComic: "images/learner-comic.webp",
  learnersSearch: "images/learners-search.webp",
  learnerBack: "images/learner-back.webp",
  learnerTyping: "images/learner-typing.webp",
  workExplorers: "work-explorers.webp",
  workBuilders: "work-builders.webp",
} as const;
