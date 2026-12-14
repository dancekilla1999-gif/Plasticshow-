/**
 * Size a display heading so its longest word fits the container.
 *
 * Unbounded 700 is wide, and `.line-mask` clips overflow, so a fixed
 * `12vw` / `11rem` cuts off one-word titles (АБРАКАДАБРА, ВИНТЕРФЕЛ, …).
 * The preferred size stays when the word already fits; only longer words
 * shrink. Widths are the font's advance widths in em — `.display` tracking
 * is negative, so this is a little wider than the painted word.
 *
 * The element (or a full-width parent) must be a container: `container-type: inline-size`.
 */
const ADVANCE: Record<string, number> = {
  'А': 0.957, 'Б': 0.842, 'В': 0.883, 'Г': 0.659, 'Д': 1.066, 'Е': 0.794,
  'Ж': 1.398, 'З': 0.848, 'И': 0.983, 'Й': 0.983, 'К': 0.870, 'Л': 1.000,
  'М': 1.236, 'Н': 0.938, 'О': 0.965, 'П': 0.934, 'Р': 0.814, 'С': 0.934,
  'Т': 0.818, 'У': 0.903, 'Ф': 1.267, 'Х': 0.870, 'Ц': 1.015, 'Ч': 0.886,
  'Ш': 1.359, 'Щ': 1.448, 'Ъ': 1.014, 'Ы': 1.133, 'Ь': 0.814, 'Э': 0.941,
  'Ю': 1.291, 'Я': 0.859, 'Ё': 0.794,
  'A': 0.957, 'B': 0.883, 'C': 0.934, 'D': 0.926, 'E': 0.794, 'F': 0.771,
  'G': 0.964, 'H': 0.938, 'I': 0.347, 'J': 0.806, 'K': 0.870, 'L': 0.764,
  'M': 1.236, 'N': 0.972, 'O': 0.965, 'P': 0.814, 'Q': 0.965, 'R': 0.850,
  'S': 0.843, 'T': 0.818, 'U': 0.878, 'V': 0.935, 'W': 1.360, 'X': 0.870,
  'Y': 0.923, 'Z': 0.808,
  '0': 0.925, '1': 0.520, '2': 0.835, '3': 0.839, '4': 0.861, '5': 0.807,
  '6': 0.857, '7': 0.753, '8': 0.892, '9': 0.857,
  '+': 0.620, '-': 0.371, '–': 0.660, '—': 1.203,
};

function wordEm(word: string): number {
  let width = 0;
  for (const ch of word) width += ADVANCE[ch] ?? 1.05;
  return width || 1;
}

export function displayTitleSize(
  title: string,
  opts?: { preferred?: string; max?: string; min?: string },
): string {
  const preferred = opts?.preferred ?? '12vw';
  const max = opts?.max ?? '11rem';
  const min = opts?.min ?? '1.5rem';
  const longest = title
    .toUpperCase()
    .split(/\s+/)
    .reduce((best, word) => (wordEm(word) > wordEm(best) ? word : best), '');
  const units = wordEm(longest).toFixed(3);
  return `clamp(${min}, min(${preferred}, calc(100cqi / ${units})), ${max})`;
}
