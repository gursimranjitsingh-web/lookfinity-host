/**
 * Generates a consistent color based on a string input
 * Same string will always produce the same color
 *
 * @param str - Input string (usually user's name or email)
 * @returns HSL color string like "hsl(245, 72%, 52%)"
 */
export const generateColorFromString = (str: string): string => {
  // Create a hash number from the string
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = str.charCodeAt(i) + ((hash << 5) - hash);
  }

  // Convert hash to positive number
  const seed = Math.abs(hash);

  // Generate HSL values for a nice looking color
  const hue = seed % 360; // 0-359 degrees (full color wheel)
  const saturation = 60 + (seed % 25); // 60-85% (vibrant but not too bright)
  const lightness = 45 + (seed % 15); // 45-60% (good contrast with white text)

  return `hsl(${hue}, ${saturation}%, ${lightness}%)`;
};
