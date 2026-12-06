/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/**/*.{js,jsx,ts,tsx}',
    'node_modules/daisyui/dist/**/*.js',
    'node_modules/react-daisyui/dist/**/*.js',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: {
          purple: {
            DEFAULT: '#6200EE',
            hover: '#3700B3',
            active: '#0A1932',
          },
          pink: {
            DEFAULT: '#F64DE6',
          },
          'aqua-green': {
            DEFAULT: '#03D8C3',
          },
        },
        secondary: {
          blue: '#4386FB',
          'dark-blue': '#3700B3',
          'space-blue': '#0A1932',
          'light-blue': '#4386fb',
          purple: '#4B007D',
          'dark-purple': '#2C0662',
        },
        gray: {
          DEFAULT: '#C2C2C2',
          light: '#F5F5F5',
          dark: '#7E8284',
        },
        gradient: {
          purple: '#6200EE',
          mint: '#03DAC5',
        },
        'soft-white': '#FAFAFA',
        red: {
          DEFAULT: '#CF3333',
        },
        yellow: {
          DEFAULT: '#FFBC35',
        },
      },
      screens: {
        //sm : '640px, ==> tablet
        //md : '768px,
        //lg : '1024px, ==> mobile
        //xl : '1280px,
        //2xl : '1536px,
        tablet: '640px',
        desktop: '1024px',
        '720px': '720px',
        '1250px': '1250px',
        '1400px': '1400px',
      },
    },
  },
  // eslint-disable-next-line @typescript-eslint/no-var-requires
  plugins: [require('daisyui'), require('tailwindcss-radix')()],

  daisyui: {
    darkMode: {
      class: 'dark',
    },
    themes: [
      {
        light: {
          ...require('daisyui/src/colors/themes')['[data-theme=light]'],
          primary: '#6200EE',
          'primary-focus': '#3700B3',
          alert: '#CF3333',
          warning: '#FFBC35',
        },
      },
    ],
  },
};
