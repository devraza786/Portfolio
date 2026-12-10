export const modelFills = [
  "var(--color-blue-soft)",
  "var(--color-green-soft)",
  "var(--color-orange-soft)",
  "var(--color-magenta-soft)",
];

export const modelAccents = ["text-spec-blue", "text-spec-green", "text-spec-orange", "text-ink"];

export const getModelAccent = (index) => modelAccents[index % modelAccents.length];
