export function formatPosition(position: string) {
  return position
    .trim()
    .replace(/^Centre-/i, 'Centre ')
    .replace(/^Center-/i, 'Centre ')
    .replace(/\s+/g, ' ');
}
