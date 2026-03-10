import dayjs from 'dayjs';
import { decodeHTML } from 'entities';
import HTMLReactParser from 'html-react-parser';
import { isArray } from 'lodash';
import { useLayoutEffect, useState } from 'react';
import { digitRegex, digitRegexWithUnit, inchRegex } from './commonValidations';

const isBetween = (value, floor, ceil) => value >= floor && value <= ceil;

const clamp = (value) => Math.max(0, value);

export const generateBreadcrumbs = (data, targetUrl) => {
  const breadcrumbs = [{ label: 'Home', url: '/' }];

  for (const category of data || []) {
    if (category.url === targetUrl) {
      breadcrumbs.push({ label: category.category, url: `/${category.url}` });
      return breadcrumbs;
    }

    // Ensure subcategories is always iterable
    for (const subcategoryGroup of category.subcategories || []) {
      // Make sure subcategoryGroup is an array
      for (const subcategory of Array.isArray(subcategoryGroup) ? subcategoryGroup : []) {
        if (subcategory.url === targetUrl) {
          breadcrumbs.push({
            label: category.category,
            url: `/${category.url}`,
          });
          breadcrumbs.push({
            label: subcategory.subcategory,
            url: `/${subcategory.url}`,
          });
          return breadcrumbs;
        }

        // Ensure items is iterable
        for (const item of subcategory.items || []) {
          if (item.url === targetUrl) {
            breadcrumbs.push({
              label: category.category,
              url: `/${category.url}`,
            });
            breadcrumbs.push({
              label: subcategory.subcategory,
              url: `/${subcategory.url}`,
            });
            breadcrumbs.push({ label: item.name, url: `/${item.url}` });
            return breadcrumbs;
          }
        }
      }
    }
  }

  return breadcrumbs;
};

export const hapticfeedback = () => {
  if ('vibrate' in navigator) {
    navigator.vibrate(15);
  }
};

export const useScrollspy = (menus, offset, defaultValue, elementKey) => {
  const [activeId, setActiveId] = useState(defaultValue);

  useLayoutEffect(() => {
    const listener = () => {
      const scroll = window.scrollY;

      const position = menus
        .map((menu) => {
          const element = document.getElementById(menu[elementKey]);

          if (!element)
            return { [elementKey]: menu[elementKey], top: -1, bottom: -1 };

          const rect = element.getBoundingClientRect();
          const top = clamp(rect.top + scroll - offset);
          const bottom = clamp(rect.bottom + scroll - offset);

          return { [elementKey]: menu[elementKey], top, bottom };
        })
        .find(({ top, bottom }) => isBetween(scroll, top, bottom));

      setActiveId(position?.[elementKey] || defaultValue);
    };

    listener();

    window.addEventListener('resize', listener);
    window.addEventListener('scroll', listener);

    return () => {
      window.removeEventListener('resize', listener);
      window.removeEventListener('scroll', listener);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [menus, offset]);

  return activeId;
};

export const removeEmptyObjects = (filters) => {
  for (let key in filters) {
    // if (Array.isArray(filters[key])) {
    //   filters[key] = filters[key].filter((item) => item.product_count !== '');
    // }

    if (filters[key].length === 0) {
      delete filters[key];
    }
  }
  return filters;
};
export const getFormattedIndex = (num) => {
  return num.toString().padStart(2, '0');
};

export const linkActions = {
  REDIRECT: 'Redirect',
  CLICK: 'Popup',
};

export const acceptedFileTypes = [
  'image/jpeg',
  'application/pdf',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
];

export const loaderSvg =
  'data:image/svg+xml;base64,PHN2ZyBjbGFzcz0ibGRzLWJsb2NrcyIgd2lkdGg9IjEyMHB4IiAgaGVpZ2h0PSIxMjBweCIgIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgeG1sbnM6eGxpbms9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkveGxpbmsiIHZpZXdCb3g9IjAgMCAxMDAgMTAwIiBwcmVzZXJ2ZUFzcGVjdFJhdGlvPSJ4TWlkWU1pZCIgc3R5bGU9ImJhY2tncm91bmQ6IG5vbmU7Ij48cmVjdCB4PSIzNCIgeT0iMzQiIHdpZHRoPSIxMCIgaGVpZ2h0PSIxMCIgZmlsbD0iI2Q3ZDdkNyI+CiAgPGFuaW1hdGUgYXR0cmlidXRlTmFtZT0iZmlsbCIgdmFsdWVzPSIjZjlhZTVjOyNkN2Q3ZDc7I2Q3ZDdkNyIga2V5VGltZXM9IjA7MC4xMjU7MSIgZHVyPSIxcyIgcmVwZWF0Q291bnQ9ImluZGVmaW5pdGUiIGJlZ2luPSIwcyIgY2FsY01vZGU9ImRpc2NyZXRlIj48L2FuaW1hdGU+CjwvcmVjdD48cmVjdCB4PSI0NSIgeT0iMzQiIHdpZHRoPSIxMCIgaGVpZ2h0PSIxMCIgZmlsbD0iI2Q3ZDdkNyI+CiAgPGFuaW1hdGUgYXR0cmlidXRlTmFtZT0iZmlsbCIgdmFsdWVzPSIjZjlhZTVjOyNkN2Q3ZDc7I2Q3ZDdkNyIga2V5VGltZXM9IjA7MC4xMjU7MSIgZHVyPSIxcyIgcmVwZWF0Q291bnQ9ImluZGVmaW5pdGUiIGJlZ2luPSIwLjEyNXMiIGNhbGNNb2RlPSJkaXNjcmV0ZSI+PC9hbmltYXRlPgo8L3JlY3Q+PHJlY3QgeD0iNTYiIHk9IjM0IiB3aWR0aD0iMTAiIGhlaWdodD0iMTAiIGZpbGw9IiNkN2Q3ZDciPgogIDxhbmltYXRlIGF0dHJpYnV0ZU5hbWU9ImZpbGwiIHZhbHVlcz0iI2Y5YWU1YzsjZDdkN2Q3OyNkN2Q3ZDciIGtleVRpbWVzPSIwOzAuMTI1OzEiIGR1cj0iMXMiIHJlcGVhdENvdW50PSJpbmRlZmluaXRlIiBiZWdpbj0iMC4yNXMiIGNhbGNNb2RlPSJkaXNjcmV0ZSI+PC9hbmltYXRlPgo8L3JlY3Q+PHJlY3QgeD0iMzQiIHk9IjQ1IiB3aWR0aD0iMTAiIGhlaWdodD0iMTAiIGZpbGw9IiNkN2Q3ZDciPgogIDxhbmltYXRlIGF0dHJpYnV0ZU5hbWU9ImZpbGwiIHZhbHVlcz0iI2Y5YWU1YzsjZDdkN2Q3OyNkN2Q3ZDciIGtleVRpbWVzPSIwOzAuMTI1OzEiIGR1cj0iMXMiIHJlcGVhdENvdW50PSJpbmRlZmluaXRlIiBiZWdpbj0iMC44NzVzIiBjYWxjTW9kZT0iZGlzY3JldGUiPjwvYW5pbWF0ZT4KPC9yZWN0PjxyZWN0IHg9IjU2IiB5PSI0NSIgd2lkdGg9IjEwIiBoZWlnaHQ9IjEwIiBmaWxsPSIjZDdkN2Q3Ij4KICA8YW5pbWF0ZSBhdHRyaWJ1dGVOYW1lPSJmaWxsIiB2YWx1ZXM9IiNmOWFlNWM7I2Q3ZDdkNzsjZDdkN2Q3IiBrZXlUaW1lcz0iMDswLjEyNTsxIiBkdXI9IjFzIiByZXBlYXRDb3VudD0iaW5kZWZpbml0ZSIgYmVnaW49IjAuMzc1cyIgY2FsY01vZGU9ImRpc2NyZXRlIj48L2FuaW1hdGU+CjwvcmVjdD48cmVjdCB4PSIzNCIgeT0iNTYiIHdpZHRoPSIxMCIgaGVpZ2h0PSIxMCIgZmlsbD0iI2Q3ZDdkNyI+CiAgPGFuaW1hdGUgYXR0cmlidXRlTmFtZT0iZmlsbCIgdmFsdWVzPSIjZjlhZTVjOyNkN2Q3ZDc7I2Q3ZDdkNyIga2V5VGltZXM9IjA7MC4xMjU7MSIgZHVyPSIxcyIgcmVwZWF0Q291bnQ9ImluZGVmaW5pdGUiIGJlZ2luPSIwLjc1cyIgY2FsY01vZGU9ImRpc2NyZXRlIj48L2FuaW1hdGU+CjwvcmVjdD48cmVjdCB4PSI0NSIgeT0iNTYiIHdpZHRoPSIxMCIgaGVpZ2h0PSIxMCIgZmlsbD0iI2Q3ZDdkNyI+CiAgPGFuaW1hdGUgYXR0cmlidXRlTmFtZT0iZmlsbCIgdmFsdWVzPSIjZjlhZTVjOyNkN2Q3ZDc7I2Q3ZDdkNyIga2V5VGltZXM9IjA7MC4xMjU7MSIgZHVyPSIxcyIgcmVwZWF0Q291bnQ9ImluZGVmaW5pdGUiIGJlZ2luPSIwLjYyNXMiIGNhbGNNb2RlPSJkaXNjcmV0ZSI+PC9hbmltYXRlPgo8L3JlY3Q+PHJlY3QgeD0iNTYiIHk9IjU2IiB3aWR0aD0iMTAiIGhlaWdodD0iMTAiIGZpbGw9IiNkN2Q3ZDciPgogIDxhbmltYXRlIGF0dHJpYnV0ZU5hbWU9ImZpbGwiIHZhbHVlcz0iI2Y5YWU1YzsjZDdkN2Q3OyNkN2Q3ZDciIGtleVRpbWVzPSIwOzAuMTI1OzEiIGR1cj0iMXMiIHJlcGVhdENvdW50PSJpbmRlZmluaXRlIiBiZWdpbj0iMC41cyIgY2FsY01vZGU9ImRpc2NyZXRlIj48L2FuaW1hdGU+CjwvcmVjdD48L3N2Zz4=';

const sanitizeUrl = (url) => {
  return url.replace(/^\/+|\\+/g, '');
};

export const parseHtml = (htmlString = '', checkP = false) => {
  htmlString = htmlString
    .trim()
    .replace(/href="([^"]*)"/g, (match, url) => `href="${sanitizeUrl(url)}"`);

  if (checkP && !htmlString.startsWith('<p>') && !htmlString.endsWith('</p>')) {
    return <p>{HTMLReactParser(htmlString)}</p>;
  }
  return HTMLReactParser(htmlString);
};

const mojibakeToHindiMap = {
  'à¤¬à¥‡à¤¡à¤°à¥‚à¤® à¤«à¤°à¥à¤¨à¥€à¤šà¤°': 'बेडरूम फर्नीचर',
  'à¤•à¤¿à¤šà¤¨ à¤«à¤°à¥à¤¨à¥€à¤šà¤°': 'किचन फर्नीचर',
  'à¤°à¥‹à¤®à¥€à¤¯à¤¨ à¤¦à¤¿à¤µà¤¾à¤¨': 'रोमीयन दिवान',
  'à¤†à¤§à¥à¤¨à¤¿à¤• à¤¸à¥‡à¤Ÿ': 'आधुनिक सेट',
};
export const decodeHTMLEntities = (str) => {
  if (!str) {
    return '';
  }

  try {
    let decodedStr = decodeHTML(str);

    // Step 1: Direct Replacement for Known Mojibake Cases
    Object.keys(mojibakeToHindiMap).forEach((wrongText) => {
      // Replace mojibake text with the Hindi equivalent
      decodedStr = decodedStr.replace(
        new RegExp(wrongText, 'g'),
        mojibakeToHindiMap[wrongText]
      );
    });

    // Step 2: Wrap Hindi text in a span
    const result = decodedStr.replace(/([\u0900-\u097F]+)/g, (match) => {
      return `<span class="hindi-text">${match}</span>`;
    });

    return result;
  } catch (error) {
    console.error('Error during HTML decoding:', error);
    return str;
  }
};

export const stripHtml = (html, keepTags = []) => {
  const keepTagsRegex = keepTags.length
    ? new RegExp(`<(\/?(?:${keepTags.join('|')}))\\b[^>]*>`, 'gi')
    : null;

  const strippedHtml = html.replace(/<[^>]*>/g, (match) => {
    return keepTagsRegex && keepTagsRegex.test(match) ? match : '';
  });

  return strippedHtml.replace(/\s+/g, ' ').trim();
};

export const useCheckYOffset = (
  pageOffSet = 0,
  eleClass = '',
  operator = '>'
) => {
  const [elementClass, setElementClass] = useState('');

  useLayoutEffect(() => {
    const listener = () => {
      const scroll = window.pageYOffset;

      if (eval(`${scroll} ${operator} ${pageOffSet}`)) {
        setElementClass(eleClass);
      } else {
        setElementClass('');
      }
    };
    listener();

    window.addEventListener('scroll', listener);
    return () => {
      window.removeEventListener('scroll', listener);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return elementClass;
};

export const PHONE_REGEX = /^[0-9+ ]{0,14}$/;

export const SLIDER_STEPS = 500;

export const scrollElementIntoView = (id) => {
  document.getElementById(id)?.scrollIntoView();
};

export const toWebp = (imgURL) => {
  if (typeof imgURL === 'string') {
    const isSvg = imgURL?.toLowerCase().endsWith('.svg');
    if (!isSvg) return imgURL?.replace('uploads', 'uploads/f_webp');
    return imgURL;
  }
  return imgURL;
};

export const getCookie = (cname) => {
  if (cname) {
    let name = cname + '=';
    let decodedCookie = decodeURIComponent(document.cookie);
    let ca = decodedCookie.split(';');
    for (let i = 0; i < ca.length; i++) {
      let c = ca[i];
      while (c.charAt(0) == ' ') {
        c = c.substring(1);
      }
      if (c.indexOf(name) == 0) {
        return c.substring(name.length, c.length);
      }
    }
  }
  return '';
};

export const getHref = (eleLink = '/') => {
  if (!!eleLink) {
    if (eleLink?.charAt(0) === '/') {
      return eleLink;
    }
    return '/' + eleLink;
  }
  return '/#';
};

export const addCoordinatesToImagePath = (imagePath, x, y) => {
  if (typeof imagePath !== 'string') {
    return imagePath;
  }

  if (!imagePath) {
    return imagePath;
  }
  // Split the image path to insert coordinates before the file extension
  const pathParts = imagePath.split('.');

  // Check if the image path format is correct (i.e., it has an extension)
  if (pathParts.length < 2) {
    throw new Error('Invalid image path format');
  }

  // Get the file name without extension and the extension
  const fileName = pathParts.slice(0, -1).join('.');
  const extension = pathParts[pathParts.length - 1];

  // Construct the new image path with coordinates
  const newImagePath = `${fileName}-${x}x${y}.${extension}`;

  return newImagePath;
};

export const addTextToImagePath = (imagePath, text = '') => {
  if (typeof imagePath !== 'string') {
    return imagePath;
  }

  if (!imagePath) {
    return imagePath;
  }
  // Split the image path to insert coordinates before the file extension
  const pathParts = imagePath.split('.');

  // Check if the image path format is correct (i.e., it has an extension)
  if (pathParts.length < 2) {
    throw new Error('Invalid image path format');
  }

  // Get the file name without extension and the extension
  const fileName = pathParts.slice(0, -1).join('.');
  const extension = pathParts[pathParts.length - 1];

  // Construct the new image path with coordinates
  const newImagePath = `${fileName}-${text}.${extension}`;

  return newImagePath;
};

export default function formatCurrency(amount) {
  const integerAmount = Math.round(amount);
  const formatter = new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0,
  });
  return formatter.format(integerAmount);
}
export const formatRuppee = (amount) => {
  const formatter = new Intl.NumberFormat('en-IN', {
    currency: 'INR',
    minimumFractionDigits: 0,
  });
  return formatter.format(amount);
};

export const capitalizeWords = (str = '') => {
  return str.replace(/\b\w/g, (char) => char.toUpperCase());
};

/* 
Supported Format Tokens

YYYY: Full year (e.g., 2024)
YY: Last two digits of the year (e.g., 24)
MMMM: Full month name (e.g., June)
MMM: Short month name (e.g., Jun)
MM: Month (01-12)
M: Month (1-12)
DD: Day of the month (01-31)
D: Day of the month (1-31)
dddd: Full weekday name (e.g., Monday)
ddd: Short weekday name (e.g., Mon)

Example Formats
'MMMM D, YYYY': June 2, 2024
'MMM D, YY': Jun 2, 24
'YYYY-MM-DD': 2024-06-02
'ddd, MMM D': Sun, Jun 2
*/

export const convertDate = (dateString = '', format = 'MMMM D, YYYY') => {
  const date = new Date(dateString);

  const options = {
    YYYY: date.getFullYear(),
    YY: String(date.getFullYear()).slice(-2),
    MMMM: date.toLocaleString('default', { month: 'long' }),
    MMM: date.toLocaleString('default', { month: 'short' }),
    MM: String(date.getMonth() + 1).padStart(2, '0'),
    M: date.getMonth() + 1,
    DD: String(date.getDate()).padStart(2, '0'),
    D: date.getDate(),
    dddd: date.toLocaleString('default', { weekday: 'long' }),
    ddd: date.toLocaleString('default', { weekday: 'short' }),
  };

  return format.replace(/YYYY|YY|MMMM|MMM|MM|M|DD|D|dddd|ddd/g, (match) => {
    return options[match];
  });
};

export const convertDateTime = (
  dateString = '',
  format = 'MMMM D, YYYY h:mm A'
) => {
  const date = new Date(dateString);

  if (isNaN(date.getTime())) {
    return 'Invalid Date';
  }

  const options = {
    YYYY: date.getFullYear(),
    YY: String(date.getFullYear()).slice(-2),
    MMMM: date.toLocaleString('default', { month: 'long' }),
    MMM: date.toLocaleString('default', { month: 'short' }),
    MM: String(date.getMonth() + 1).padStart(2, '0'),
    M: date.getMonth() + 1,
    DD: String(date.getDate()).padStart(2, '0'),
    D: date.getDate(),
    dddd: date.toLocaleString('default', { weekday: 'long' }),
    ddd: date.toLocaleString('default', { weekday: 'short' }),
    h: date.getHours() % 12 || 12,
    hh: String(date.getHours() % 12 || 12).padStart(2, '0'),
    H: String(date.getHours()).padStart(2, '0'),
    m: date.getMinutes(),
    mm: String(date.getMinutes()).padStart(2, '0'),
    A: date.getHours() >= 12 ? 'PM' : 'AM',
    a: date.getHours() >= 12 ? 'pm' : 'am',
  };

  return format.replace(
    /YYYY|YY|MMMM|MMM|MM|M|DD|D|dddd|ddd|hh|h|H|mm|m|A|a/g,
    (match) => {
      return options[match];
    }
  );
};

export const isEmptyObject = (obj) => {
  return Object.keys(obj).length === 0;
};

export const extractProductType = (name) => {
  if (!name) {
    return '';
  }
  const startIndex = name.indexOf('(');
  const endIndex = name.lastIndexOf(')');

  if (startIndex === -1 || endIndex === -1 || startIndex >= endIndex) {
    return null; // Parentheses not found or invalid format
  }

  return `(${name.substring(startIndex + 1, endIndex)})`;
};

export const extractProductName = (name) => {
  let productName = decodeHTMLEntities(name);
  if (!name) {
    return '';
  }
  const startIndex = productName.indexOf('(');

  if (startIndex === -1) {
    return productName; // '(' not found, return the original string
  }

  return productName.substring(0, startIndex);
};

export const getDaysSinceAdded = (dateString = '') => {
  const currentDate = new Date();
  const dateAdded = new Date(dateString);
  const differenceInMilliseconds = currentDate - dateAdded;
  const differenceInDays = differenceInMilliseconds / (1000 * 60 * 60 * 24);
  return differenceInDays;
};

export const calculateEMI = (loanAmount, interestRate, loanDurationMonths) => {
  const monthlyInterestRate = interestRate / 1200; // Convert annual interest rate to monthly rate
  const totalEMI =
    (loanAmount *
      monthlyInterestRate *
      Math.pow(1 + monthlyInterestRate, loanDurationMonths)) /
    (Math.pow(1 + monthlyInterestRate, loanDurationMonths) - 1);

  return totalEMI.toFixed();
};

function pluralize(value, unit) {
  return `${Math.floor(value)} ${unit}${Math.floor(value) !== 1 ? 's' : ''} ago`;
}

export const timeAgo = (input) => {
  // Convert input to a Date object if it is not already
  const date = input instanceof Date ? input : new Date(input);

  // Check if the date is valid
  if (isNaN(date.getTime())) {
    throw new Error('Invalid date input');
  }

  const now = new Date();
  let secondsPast = (now.getTime() - date.getTime()) / 1000;

  if (secondsPast < 0) secondsPast = 86400;

  if (secondsPast < 60) {
    return pluralize(secondsPast, 'second');
  }
  if (secondsPast < 3600) {
    return pluralize(secondsPast / 60, 'minute');
  }
  if (secondsPast < 86400) {
    return pluralize(secondsPast / 3600, 'hour');
  }
  if (secondsPast < 2592000) {
    return pluralize(secondsPast / 86400, 'day');
  }
  if (secondsPast < 31536000) {
    return pluralize(secondsPast / 2592000, 'month');
  }
  return pluralize(secondsPast / 31536000, 'year');
};

export const removeEmpty = (obj) => {
  // Check if the value is an object
  if (typeof obj === 'object' && obj !== null) {
    // Loop through each property in the object
    for (const key in obj) {
      // Recursively call removeEmpty on each property
      removeEmpty(obj[key]);
      // If the property is an empty object or array, delete it
      if (
        typeof obj[key] === 'object' &&
        obj[key] !== null &&
        Object.keys(obj[key]).length === 0
      ) {
        delete obj[key];
      }
    }
  }
};

export const capitalize = (string) => {
  return string.charAt(0).toUpperCase() + string.slice(1);
};

export const capitalizeFirstLetterOfEachWord = (str) => {
  return str
    .split(' ')
    .map((word) => {
      return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
    })
    .join(' ');
};

export function encodeUrlSegments(url) {
  return url
    .split('/')
    .map((segment) => encodeURIComponent(segment))
    .join('/');
}

export const scrollToSection = (id) => {
  const element = document.getElementById(id);
  element?.scrollIntoView({
    behavior: 'smooth',
    alignToTop: true,
    block: 'start',
    inline: 'nearest',
  });
};

// export const sumValuesByKey = (items = [], key) => {
//   return items?.reduce((sum, item) => sum + (item[key] || 0), 0);
// };


export const sumValuesByKey = (items = [], key) => {
  return items?.reduce((sum, item) => {
    const val = parseFloat(item[key]);
    return sum + (isNaN(val) ? 0 : val);
  }, 0);
};


export const getCounterEndDate = () => {
  const date = new Date();
  const startDate = dayjs('2024-06-01');
  let today = dayjs();
  let endDate = new Date();
  const diff = today.diff(startDate, 'days');
  if (diff % 2 == 0) {
    endDate.setDate(date.getDate() + 2);
  }
  if (diff % 2 == 1) {
    endDate.setDate(date.getDate() + 1);
  }
  endDate = dayjs(endDate).format('YYYY-MM-DD');
  return endDate;
};

export const calculateEmi = (price, interestRate = 16, tenure = 24) => {
  if (interestRate === 0) {
    return price / tenure;
  } else {
    const monthlyInterestRate = interestRate / 12 / 100;
    const emi =
      (price *
        monthlyInterestRate *
        Math.pow(1 + monthlyInterestRate, tenure)) /
      (Math.pow(1 + monthlyInterestRate, tenure) - 1);
    return Math.ceil(emi);
  }
};

export const calculateTotalEmi = (price, interestRate, tenure) => {
  if (interestRate === 0) {
    return price;
  } else {
    const monthlyInterestRate = interestRate / 12 / 100;
    const emi =
      (price *
        monthlyInterestRate *
        Math.pow(1 + monthlyInterestRate, tenure)) /
      (Math.pow(1 + monthlyInterestRate, tenure) - 1);
    return emi * tenure;
  }
};

export const getLiftOptions = () => {
  return Array.from({ length: 50 }, (v, i) => {
    return { value: `${i + 1}`, label: `${i + 1} Floor` };
  });
};

export const formatAddress = (addressData = []) => {
  let storeAddress = [];
  addressData?.map((data) => {
    return data ? storeAddress.push(data) : '';
  });
  return storeAddress.join(', ');
};

export const getSettingByKeyValue = (json, val) => {
  let obj =
    json && json.length > 0 ? json.find((obj) => obj.key == val) || {} : {};
  return obj.value;
};

export const updateImageVersion = (
  items,
  versionKey = 'v',
  newVersion = '1000'
) => {
  return items?.map((item) => {
    if (item.imgSrc) {
      const [path, query] = item.imgSrc.split('?');
      const params = new URLSearchParams(query);
      if (params.has(versionKey)) {
        params.set(versionKey, newVersion);
      } else {
        params.append(versionKey, newVersion);
      }
      item.imgSrc = path + '?' + params.toString();
    }
    return item;
  });
};

export const calculateDistance = (lat1, lon1, lat2, lon2, unit = 'km') => {
  const earthRadius = unit !== 'mi' ? 6371 : 3959; // Earth's radius in kilometers

  // Convert degrees to radians
  const toRadians = (angle) => angle * (Math.PI / 180);

  // Calculate differences
  const dLat1 = toRadians(lat1);
  const dLon1 = toRadians(lon1);
  const dLat2 = toRadians(lat2);
  const dLon2 = toRadians(lon2);

  const dLat = dLat2 - dLat1;
  const dLon = dLon2 - dLon1;
  // Haversine formula
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(dLat1) * Math.cos(dLat2) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

  // Calculate distance in kilometers
  let distance = (earthRadius * c) / 10;

  // Convert to miles if specified
  if (unit.toLowerCase() === 'miles') {
    distance *= 0.621371;
  }

  return parseFloat(distance.toFixed(2));
};
export const replaceImages = (images) => {
  if (isArray(images)) {
    images?.forEach((item) => {
      item.image = item?.image?.replace(/%(?!25)/g, '%25');
      item.image = item?.image?.replace(/ /g, '+');
    });
    return images;
  } else {
    const vaild = images?.replace(/%(?!25)/g, '%25').replace(/ /g, '+');

    return vaild;
  }
};

export const convertInchesToMeters = (dimension) => {
  if (dimension) {
    const match = dimension.match(inchRegex);
    const digitMatch = dimension.match(digitRegex);
    const digitMatchWithUnit = dimension.match(digitRegexWithUnit);

    if (match) {
      const [, L, , W, , H] = match;
      const L_m = parseFloat((parseFloat(L) * 0.0254).toFixed(1));
      const W_m = parseFloat((parseFloat(W) * 0.0254).toFixed(1));
      const H_m = H ? parseFloat((parseFloat(H) * 0.0254).toFixed(1)) : null;

      return H_m ? `${L_m} L x ${W_m} W x ${H_m} H` : `${L_m} L x ${W_m} W`;
    }
    if (digitMatch || digitMatchWithUnit) {
      const Unit_m = parseFloat((parseFloat(dimension) * 0.0254).toFixed(1));
      return String(`${Unit_m} ${digitMatchWithUnit ? 'H' : ''}`);
    }
  }
  return null;
};

export const convertInchesToCm = (dimension) => {
  if (dimension) {
    const match = dimension.match(inchRegex);
    const digitMatch = dimension.match(digitRegex);
    const digitMatchWithUnit = dimension.match(digitRegexWithUnit);

    if (match) {
      const [, L, , W, , H] = match;
      const L_cm = parseFloat((parseFloat(L) * 2.54).toFixed(1));
      const W_cm = parseFloat((parseFloat(W) * 2.54).toFixed(1));
      const H_cm = H ? parseFloat((parseFloat(H) * 2.54).toFixed(1)) : null;

      return H_cm
        ? `${L_cm} L x ${W_cm} W x ${H_cm} H`
        : `${L_cm} L x ${W_cm} W`;
    }
    if (digitMatch || digitMatchWithUnit) {
      const Unit_cm = parseFloat((parseFloat(dimension) * 2.54).toFixed(1));
      return String(`${Unit_cm} ${digitMatchWithUnit ? 'H' : ''}`);
    }
  }
  return null;
};

// Bank offers lowest price calculation...
export function getLowestEMIOptions(banksData) {
  let lowest = {
    emiAmount: Infinity,
    bank: '',
    months: '',
    formattedEmiAmount: '',
    isNoCost: false,
  };

  for (const bank of banksData) {
    for (const option of bank.EMI_Options) {
      const emiAmount = parseFloat(option.emiamount.replace(/,/g, ''));
      if (emiAmount < lowest.emiAmount) {
        lowest = {
          bank: bank.Bankname,
          bankImage: bank.image,
          months: option.month.trim(),
          emiAmount: emiAmount,
          formattedEmiAmount: option.emiamount,
          totalAmount: option.totalamount,
          interest: option.interest,
          isNoCost: option.emi === 'No Cost EMI',
        };
      }
    }
  }
  return lowest.emiAmount || 0;
}

export const getFirstNameAndLastName = (fullName) => {
  fullName = fullName.trim();
  const spaceIndex = fullName.indexOf(' ');
  if (spaceIndex === -1) {
    return {
      firstname: fullName,
      lastname: '',
    };
  }
  const firstname = fullName.substring(0, spaceIndex);
  const lastname = fullName.substring(spaceIndex + 1);

  return { firstname, lastname };
};


export const getWhatsappStoreLink = (title) => {
  const location = title?.replace(/(WoodenStreet Furniture Store in |Furniture Store in )/, '') || '';
  const message = `Share Google Maps link for WoodenStreet, ${location}`;
  return `https://api.whatsapp.com/send?phone=919660096011&text=${encodeURIComponent(message)}`;
}