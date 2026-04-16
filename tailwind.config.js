/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        base: '#0d1117',
        surface: '#161b22',
        elevated: '#1c2333',
        accent: {
          primary: '#58a6ff',
          secondary: '#3fb950',
          warning: '#d29922',
          danger: '#f85149',
        },
        text: {
          primary: '#e6edf3',
          secondary: '#8b949e',
          muted: '#484f58',
        },
        border: {
          subtle: '#30363d',
          default: '#3d444d',
        },
      },
    },
  },
  plugins: [],
}

