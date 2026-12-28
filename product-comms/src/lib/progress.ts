import type { Module } from "@/data/modules"

/** A module's steps, each marked when opened. Modules without a video skip that step. */
export function stepsFor(m: Module, seen: string[]) {
  const guideline = seen.includes("guideline") || seen.includes("facts")
  const video = seen.includes("video")
  const exam = seen.includes("exam")
  const steps = m.videos ? [guideline, video, exam] : [guideline, exam]
  const done = steps.filter(Boolean).length
  return { guideline, video, exam, done, total: steps.length, complete: done === steps.length }
}
