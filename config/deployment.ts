export const PAGES_BASE = '/competitive-intelligence-engine/';
export function deploymentMode(mode: string) {
  const portfolio = mode === 'pages';
  return { portfolio, base: portfolio ? PAGES_BASE : './' };
}
