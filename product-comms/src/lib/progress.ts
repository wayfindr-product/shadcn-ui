/** The three steps of a module, each marked when its link has been opened. */
export function stepsFor(seen: string[]) {
  const steps = [seen.includes("guideline") || seen.includes("facts"), seen.includes("video"), seen.includes("exam")]
  return { steps, done: steps.filter(Boolean).length }
}
