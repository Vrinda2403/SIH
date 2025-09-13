export const content = [
  "./index.html",
  "./src/**/*.{js,ts,jsx,tsx}"
];
export const theme = {
  extend: {
    keyframes: {
      'slow-pulse': {
        '0%, 100%': { opacity: 1 },
        '50%': { opacity: 0.5 },
      },
      'slow-bounce': {
        '0%, 100%': { transform: 'translateY(0)' },
        '50%': { transform: 'translateY(-10px)' },
      },
      'spin-slow': {
        'to': { transform: 'rotate(360deg)' },
      },
      'ping-slow': {
        '75%, 100%': { transform: 'scale(2)', opacity: 0 },
      },
    },
    animation: {
      'slow-pulse': 'slow-pulse 3s infinite',
      'slow-bounce': 'slow-bounce 2s infinite',
      'spin-slow': 'spin-slow 10s linear infinite',
      'ping-slow': 'ping-slow 3s cubic-bezier(0, 0, 0.2, 1) infinite',
    },
  },
};
export const plugins = [];