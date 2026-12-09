// Build-time constant. Pages bundles replace the live client with a no-network stub.
export const PUBLIC_PORTFOLIO = import.meta.env.MODE === 'pages';
