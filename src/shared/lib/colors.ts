// variation colors matching design
export const VARIATION_COLORS: Record<string, string> = {
  '0': '#333333', // original - black/dark gray
  '10001': '#5B8FF9', // variation A - blue
  '10002': '#F2994A', // variation B - orange
  '10003': '#EB5757', // variation C - red
  '10004': '#9B51E0', // variation D - purple
};

export const getVariationColor = (id: string): string =>
  VARIATION_COLORS[id] || '#888888';
