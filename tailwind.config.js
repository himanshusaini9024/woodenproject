/** @type {import('tailwindcss').Config} */

import plugin from 'tailwindcss/plugin';
module.exports = {
  darkMode: ['class'],
  content: [
    './pages/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
    './app/**/*.{js,ts,jsx,tsx}',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      backgroundImage: {
        'home-gradient-one':
          'linear-gradient(to bottom, #FFFFFF 0%, #F8F8F8 100%)',
        'home-gradient-two':
          'linear-gradient(to bottom, #F8F8F8 0%, #F4F4F4 100%)',
        'home-gradient-three':
          'linear-gradient(to bottom, #F4F4F4 0%, #F0F0F0 100%)',
        'golden-gradient':
          'linear-gradient(92.34deg, rgba(178,133,67,0.128) 17.38%, rgba(178,133,67,0.2944) 63.36%, rgba(178,133,67,0.64) 108.85%)',
        'golden-gradient-mobile':
          'linear-gradient(to top, rgba(178,133,67,0.128) 0%, rgba(178,133,67,0.2944) 50%, rgba(178,133,67,0.64) 100%)',
      },
      fontFamily: {
        pangramregular: ['pangramregular'],
        pangrammedium: ['pangrammedium'],
        pangramlight: ['pangramlight'],
        abhaylibreregular: ['Abhay Libre regular'],
        abhaylibrebold: ['Abhay-Libre Bold'],
        abhaylibremedium: ['Abhay-Libre medium'],
        robotoregular: ['robotoregular'],
        robotomedium: ['robotomedium'],
        redhatRegular: ['red_hat_displayregular'],
        redhatMedium: ['Red Hat Display Medium'],
        redhatLight: ['Red Hat Display Light'],
        redhatSemibold: ['Red Hat Display SemiBold'],
        annapurnasilbold: ['annapurna_silbold'],
        annapurnasilregular: ['annapurna_silregular'],
      },
      colors: {
        primaryBg: '#E37A34',
        primaryBglight: '#E27A34',
        primary800: '#CD4E12',
        primary700: '#DB5416',
        primary600: '#E85B1A',
        primary400: '#F9763A',
        primary300: '#FA8D5E',
        primary200: '#FCAC8C',
        primary100: '#FAE9E6',
        primaryActive: '#E85B1A',
        primaryhover: '#F9763A',
        todaydealBg: '#E36C71',
        secondarytext: '#333333',
        secondary700: '#515151',
        secondary600: '#646464',
        secondary500: '#8b8b8b',
        secondary400: '#acacac',
        secondary300: '#d1d1d1',
        secondary200: '#e7e7e7',
        lightgrayColor: '#F5F5F5',
        successColor: '#4CAF4F',
        success900: '#1B5E1F',
        success800: '#2E7D31',
        success700: '#388E3B',
        success600: '43A046',
        success400: '66BB69',
        success300: '#81C784',
        success200: '#A5D6A7',
        success100: '#E6FAE7',
        infoColor: '#0095FF',
        warningColor: '#FFAA00',
        warning900: '#703C00',
        warning800: '#945400',
        warning700: '#B86E00',
        warning600: '#DB8B00',
        warning400: '#FFC94C',
        warning300: '#FFE59E',
        warning200: '#FFF1C2',
        warning100: '#FFFDF2',
        dangerColor: '#F23433',
        danger900: '#B60019',
        danger800: '#C41425',
        danger700: '#D11D2C',
        danger600: '#E32932',
        danger400: '#ED494E',
        danger300: '#E36C71',
        danger200: '#EE9698',
        danger100: '#FFEAEE',
        darkColor: '#131313',
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        penguinColor: '#255291',
        penguinLightColor: '#F0F5FF',
        penguinColorMain: '#0055A4',
        card: {
          DEFAULT: 'hsl(var(--card))',
          foreground: 'hsl(var(--card-foreground))',
        },
        popover: {
          DEFAULT: 'hsl(var(--popover))',
          foreground: 'hsl(var(--popover-foreground))',
        },
        primary: {
          DEFAULT: 'hsl(var(--primary))',
          foreground: 'hsl(var(--primary-foreground))',
        },
        secondary: {
          DEFAULT: 'hsl(var(--secondary))',
          foreground: 'hsl(var(--secondary-foreground))',
        },
        muted: {
          DEFAULT: 'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))',
        },
        accent: {
          DEFAULT: 'hsl(var(--accent))',
          foreground: 'hsl(var(--accent-foreground))',
        },
        destructive: {
          DEFAULT: 'hsl(var(--destructive))',
          foreground: 'hsl(var(--destructive-foreground))',
        },
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
        chart: {
          1: 'hsl(var(--chart-1))',
          2: 'hsl(var(--chart-2))',
          3: 'hsl(var(--chart-3))',
          4: 'hsl(var(--chart-4))',
          5: 'hsl(var(--chart-5))',
        },
      },
      fontSize: {
        font10: [
          '10px',
          {
            lineHeight: '12px',
          },
        ],
        font11: [
          '11px',
          {
            lineHeight: '14px',
          },
        ],
        font12: [
          '12px',
          {
            lineHeight: '15px',
          },
        ],
        font13: [
          '13px',
          {
            lineHeight: '16px',
          },
        ],
        font14: [
          '14px',
          {
            lineHeight: '18px',
          },
        ],
        font15: [
          '15px',
          {
            lineHeight: '18px',
          },
        ],
        font16: [
          '16px',
          {
            lineHeight: '19px',
          },
        ],
        font17: [
          '17px',
          {
            lineHeight: '20px',
          },
        ],
        font18: [
          '18px',
          {
            lineHeight: '21px',
          },
        ],
        font19: [
          '19px',
          {
            lineHeight: '21px',
          },
        ],
        font20: [
          '20px',
          {
            lineHeight: '22px',
          },
        ],
        font21: [
          '21px',
          {
            lineHeight: '23px',
          },
        ],
        font22: [
          '22px',
          {
            lineHeight: '24px',
          },
        ],
        font23: [
          '23px',
          {
            lineHeight: '25px',
          },
        ],
        font24: [
          '24px',
          {
            lineHeight: '26px',
          },
        ],
        font25: [
          '25px',
          {
            lineHeight: '28px',
          },
        ],
        font26: [
          '26px',
          {
            lineHeight: '29px',
          },
        ],
        font28: [
          '28px',
          {
            lineHeight: '30px',
          },
        ],
        font30: [
          '30px',
          {
            lineHeight: '32px',
          },
        ],
        font32: [
          '32px',
          {
            lineHeight: '34px',
          },
        ],
        font33: [
          '33px',
          {
            lineHeight: '35px',
          },
        ],
        font34: [
          '34px',
          {
            lineHeight: '36px',
          },
        ],
        font35: [
          '35px',
          {
            lineHeight: '38px',
          },
        ],
        font36: [
          '36px',
          {
            lineHeight: '40px',
          },
        ],
        font38: [
          '38px',
          {
            lineHeight: '42px',
          },
        ],
        font40: [
          '40px',
          {
            lineHeight: '44px',
          },
        ],
      },
      borderRadius: {
        radius1: '1px',
        radius2: '2px',
        radius3: '3px',
        radius4: '4px',
        radius5: '5px',
        radius6: '6px',
        radius7: '7px',
        radius8: '8px',
        radius9: '9px',
        radius10: '10px',
        radius11: '20px',
        radius12: '30px',
        radius13: '40px',
        radius14: '50px',
        radius15: '100px',
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
      },
      border: {
        commonBorder: '1px solid #e7e7e7',
      },
      keyframes: {
        'accordion-down': {
          from: {
            height: '0',
          },
          to: {
            height: 'var(--radix-accordion-content-height)',
          },
        },
        'accordion-up': {
          from: {
            height: 'var(--radix-accordion-content-height)',
          },
          to: {
            height: '0',
          },
        },
        'infinitescroll': {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      animation: {
        'accordion-down': 'accordion-down 0.2s ease-out',
        'accordion-up': 'accordion-up 0.2s ease-out',
        'infinitescroll': "infinitescroll 25s linear infinite",
      },
    },
  },
  plugins: [
    plugin(function ({ addUtilities }) {
      addUtilities({
        '.scrollbar-hide': {
          /* Hide scrollbar for WebKit (Chrome, Safari) */
          '&::-webkit-scrollbar': {
            width: '0px',
            height: '0px',
            display: 'none',
          },
          '&::-webkit-scrollbar-track': {
            background: 'transparent',
          },
          '&::-webkit-scrollbar-thumb': {
            background: 'transparent',
          },
          /* Hide scrollbar for Firefox */
          '-ms-overflow-style': 'none', // IE and Edge
          'scrollbar-width': 'none', // Firefox
        },
      });
    }),
    require('tailwindcss-animate'),
  ],
};
