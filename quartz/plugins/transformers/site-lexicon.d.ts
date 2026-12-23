export const Terms: {
  get(key: string): string | null
  keys(): string[]
  scan(text: string): { hits: { i: number; j: number; key: string }[]; unknown: string[] }
}
export const Cite: {
  resolve(label: string, slugs: string[]): { name: string; where: string }[] | null
}
