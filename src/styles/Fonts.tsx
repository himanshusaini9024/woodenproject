// styles/fonts.tsx

import {
  Global,
  css
}

  from '@emotion/react';

const Fonts = () => (<Global styles={
  css` @font-face {
      font-family: 'robotobold';
      src: url('/fonts/roboto-bold-webfont.woff') format('woff'),
      url('/fonts/roboto-bold-webfont.eot') format('eot'),
      url('/fonts/roboto-bold-webfont.ttf') format('ttf');
      font-weight: normal;
      font-style: normal;
      font-display: swap;
    }

    @font-face {
      font-family: 'robotomedium';
      src: url('/fonts/roboto-medium-webfont.woff') format('woff'),
      url('/fonts/roboto-medium-webfont.eot') format('eot'),
      url('/fonts/roboto-medium-webfont.ttf') format('ttf');
      font-weight: 500;
      font-style: normal;
      font-display: swap;
    }

    @font-face {
      font-family: 'robotoregular';
      src: url('/fonts/roboto-regular-webfont.woff') format('woff'),
      url('/fonts/roboto-regular-webfont.eot') format('eot'),
      url('/fonts/roboto-regular-webfont.ttf') format('ttf');
      font-weight: normal;
      font-style: normal;
      font-display: swap;
    }

    @font-face {
      font-family: 'robotolight';
      font-style: normal;
      font-weight: normal;
      font-display: swap;
      src: url('/fonts/Roboto-Light-webfont.woff') format('woff'),
      url('/fonts/roboto-light-webfont.woff2') format('woff2'),
      url('/fonts/roboto-light-webfont.eot') format('eot'),
      url('/fonts/roboto-light-webfont.ttf') format('ttf');
    }



    @font-face {
      font-family: 'pangramlight';
      src: url('/fonts/pangram/pangram-light-webfont.woff2') format('woff2'),
      url('/fonts/pangram/pangram-light-webfont.woff') format('woff');
      font-weight: normal;
      font-style: normal;
      font-display: swap;
    }

    @font-face {
      font-family: 'pangrammedium';
      src: url('/fonts/pangram/pangram-medium-webfont.woff') format('woff');
      font-weight: 500;
      font-style: normal;
      font-display: swap;
    }

    @font-face {
      font-family: 'pangramregular';
      src: url('/fonts/pangram/pangram-regular-webfont.woff') format('woff');
      font-weight: 400;
      font-style: normal;
      font-display: swap;
    }

    @font-face {
      font-family: 'pangrambold';
      src: url('/fonts/pangram/pangram-bold-webfont.woff2') format('woff2'),
      url('/fonts/pangram/pangram-bold-webfont.woff') format('woff');
      font-weight: normal;
      font-style: normal;
      font-display: swap;
    }




    @font-face {
      font-family: 'Abhay-Libre Regular';
      src: url('/fonts/abhayalibre-regular-webfont.woff2') format('woff2'),
      url('/fonts/abhayalibre-regular-webfont.woff') format('woff');
      font-weight: normal;
      font-style: normal;
      font-display: swap;
    }

    @font-face {
      font-family: 'Abhay-Libre medium';
      src: url('/fonts/abhayalibre-medium-webfont.woff2') format('woff2'),
      url('/fonts/abhayalibre-medium-webfont.woff') format('woff');
      font-weight: normal;
      font-style: normal;
      font-display: swap;
    }

    @font-face {
      font-family: 'Abhay-Libre Bold';
      src: url('/fonts/abhayalibre-bold-webfont.woff2') format('woff2'),
      url('/fonts/abhayalibre-bold-webfont.woff') format('woff');
      font-weight: 600;
      font-style: normal;
      font-display: swap;
    }

    @font-face {
      font-family: 'Abhay-Libre Extra Bold';
      src: url('/fonts/abhayalibre-extrabold-webfont.woff2') format('woff2'),
      url('/fonts/abhayalibre-extrabold-webfont.woff') format('woff');
      font-weight: 800;
      font-style: normal;
      font-display: swap;
    }

    @font-face {
      font-family: 'Lato Regular';
      src: url('/fonts/lato-regular-webfont.woff2') format('woff2'),
      url('/fonts/lato-regular-webfont.woff') format('woff');
      font-weight: normal;
      font-style: normal;
      font-display: swap;
    }

    @font-face {
      font-family: 'Lato Bold';
      src: url('/fonts/lato-bold-webfont.woff2') format('woff2'),
      url('/fonts/lato-bold-webfont.woff') format('woff');
      font-weight: normal;
      font-style: normal;
      font-display: swap;
    }

    @font-face {
      font-family: 'red_hat_displayregular';
      src: url('/fonts/redhatdisplay-variablefont_wght-webfont.woff2') format('woff2');
      font-weight: normal;
      font-style: normal;
      font-display: swap;

    }

    @font-face {
      font-family: 'Red Hat Display Medium';
      src: url('/fonts/redhatdisplay-medium.woff2') format('woff2');
      font-weight: 600;
      font-style: normal;
      font-display: swap;
    }

    @font-face {
      font-family: 'Red Hat Display Light';
      src: url('/fonts/RedHatDisplay-Light.woff2') format('woff2');
      font-weight: normal;
      font-style: normal;
      font-display: swap;
    }

    @font-face {
      font-family: 'annapurna_silregular';
      src: url('/fonts/annapurnasil-regular-webfont.woff2') format('woff2'),
      url('/fonts/annapurnasil-regular-webfont.woff') format('woff');
      font-weight: normal;
      font-style: normal;
      font-display: swap;
    }

    @font-face {
      font-family: 'annapurna_silbold';
      src: url('/fonts/annapurnasil-bold-webfont.woff2') format('woff2'),
      url('/fonts/annapurnasil-bold-webfont.woff') format('woff');
      font-weight: normal;
      font-style: normal;
      font-display: swap;
    }`
}

/>);

export default Fonts;