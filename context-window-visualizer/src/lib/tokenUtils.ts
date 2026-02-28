/**
 * Calculates the estimated token count for a given string.
 * The estimation is based on the formula: 1 token per 4 characters.
 * @param content The string to calculate the token count for.
 * @returns The estimated token count.
 */
export function calculateTokens(content: string): number {
  if (!content) {
    return 0;
  }
  return Math.ceil(content.length / 4);
}
