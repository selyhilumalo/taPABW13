export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#172033',
        brand: {
          50: '#eef9ff',
          100: '#daf1ff',
          500: '#1686c7',
          600: '#0f739f',
          700: '#105c7c',
        },
      },
      boxShadow: {
        card: '0 12px 35px rgba(27, 59, 86, 0.10)',
      },
    },
  },
  plugins: [],
}
