/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{js,ts,jsx,tsx}', './components/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        pitch: '#0B3D2E',       // verde cancha oscuro, fondo principal
        turf: '#1F6F4E',        // verde cancha claro, superficies
        chalk: '#F5F3EC',       // blanco tiza, texto sobre fondo oscuro
        scoreboard: '#F2B807',  // ámbar marcador, acento principal
        redcard: '#C1272D',     // rojo, solo para alertas/urgencia
        ink: '#0A1F17',         // texto oscuro sobre fondo claro
      },
      fontFamily: {
        display: ['"Bebas Neue"', 'sans-serif'],   // titulares tipo marcador
        body: ['"Inter"', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'monospace'],    // números de tabla de posiciones
      },
      backgroundImage: {
        'turf-lines': 'repeating-linear-gradient(90deg, rgba(245,243,236,0.03) 0px, rgba(245,243,236,0.03) 1px, transparent 1px, transparent 80px)',
      },
    },
  },
  plugins: [],
}
