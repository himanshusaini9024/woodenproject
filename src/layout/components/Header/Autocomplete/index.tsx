import { decodeHTMLEntities, parseHtml } from '@/utils/common';
import Link from 'next/link';
import { useRouter } from 'next/router';
import React, {
  ChangeEvent,
  Dispatch,
  KeyboardEvent,
  SetStateAction,
  useEffect,
  useRef,
  useState,
} from 'react';
import styles from './style.module.scss';

type Option = {
  label: string;
  value: string;
  url?: string;
  text?: string;
};

type AutocompleteProps = {
  label?: string;
  placeholder?: string;
  onChange?: (value: Option | null) => void;
  value?: Option | null;
  disabled?: boolean;
  press?: boolean;
  isMobile?: boolean;
  isClearSearch?: boolean;
  sendSearch: (value: any) => void;
  setSearchToggle: Dispatch<SetStateAction<boolean>>;
};

const AutocompleteComponent: React.FC<AutocompleteProps> = ({
  press,
  label,
  placeholder = 'Start typing...',
  value = null,
  disabled = false,
  isMobile = false,
  isClearSearch,
  sendSearch,
  setSearchToggle,
}) => {
  const [inputValue, setInputValue] = useState('');
  const [filteredOptions, setFilteredOptions] = useState<Option[]>([]);
  const [showDropdown, setShowDropdown] = useState(false);
  const [noResults, setNoResults] = useState(false);
  const [productSearch, setProductSearch] = useState(0);
  const [showTrending, setShowTrending] = useState(false);
  const [down, setDown] = useState(-1);
  const [recentSearch, setRecentSearch] = useState<any[]>([]);
  // const trending = '?type=search&key=trending';
  const dropdownRef = useRef<HTMLDivElement>(null);

  const router = useRouter();

  useEffect(() => {
    if (value) {
      setInputValue(value.label);
      setDown(-1);
    }
  }, [value]);

  useEffect(() => {
    if (inputValue.length > 2) {
      down < 0 && fetchOptions(inputValue);


    } else {
      isMobile && sendSearch([]);
      setFilteredOptions([]);
      setShowDropdown(false);
    }
  }, [inputValue]);

  useEffect(() => {
    if (localStorage.recentSearch) {
      const items: any[] = JSON.parse(localStorage.recentSearch);
      setRecentSearch(items);
    }
  }, []);

  useEffect(() => {
    press && handleEnter();
  }, [press]);
  useEffect(() => {
    setInputValue('');
  }, [isClearSearch]);

  const similarity = (a: any, b: any) => {
    if (a.includes(b)) return a.length;
    else return 0;
  };
  function uniqueArr(arr: any) {
    return arr.filter((item: any, index: any) => arr.indexOf(item) === index);
  }

  const fetchOptions = async (query: string) => {
    try {
      // isMobile && sendSearch([]);
      // setFilteredOptions([]);
      const search = encodeURIComponent(
        query.replace(/(^\s+|\s+$)|\s/g, '+').toLowerCase()
      );
      const conjuctionUrl = 'type=search&key=' + query.replace(/ /g, '-');
      // let token = getCookie('woodenstreetUserAuthToken');
      const output = await fetch(
        'https://osv1zhu7j1.execute-api.ap-southeast-1.amazonaws.com/development/search?q=' +
        search +
        '&&sort=_score%20desc%2Ctype%20asc&&q.options=%7Bfields%3A%5B%27product_name%27%2C%27keyword%27%5D%7D'
      );
      const data = await output.json();

      const response = data?.hits?.hit;
      const len = response?.length || 0;
      const keyword: string[] = [];
      let n = query;
      let check = 0;
      let key = ''; //,keyOpt = '';
      const searchData: any[] = [];
      check = query.length > n.length ? 0 : check;
      if (len > 0) {
        // let li = '';
        for (let i = 0; i < len; i++) {
          const field = response[i]['fields'];
          const id = response[i]['id'];
          const name = field['product_name'];
          let url;
          const indexofB = id.startsWith('tB0');
          if (field['url'] !== '--none--') {
            if (name && field.price && !indexofB) {
              url = '/product/' + field['url'];
            } else {
              url = field['url'];
            }
          } else {
            url = `/search?search=${name}`;
          }

          const type = field['type'] || '';
          const size = parseInt(field['size']) || 0;
          const options = uniqueArr(field['option']);

          // let indexofpro = id.startsWith('t00');

          // cat option
          if (type != 2 && field['option'] && options.length > 0 && check < 3) {
            // options = uniqueArr(options);
            setProductSearch(0);
            for (let j = 0; j < options.length; j++) {
              const opt = field['option'][j].split('_');
              if (
                similarity(opt[0].toLowerCase(), query.toLowerCase()) >= 4 &&
                !keyword.includes(opt[0].toLowerCase())
              ) {
                if (opt[2]) {
                  key = opt[2];
                } else if (indexofB) {
                  //brand
                  key = '/brands/' + url;
                } else {
                  key = `/search?search=${opt[0]}`;
                }
                const post = {
                  label: opt[0].toLowerCase().replace(n, '<b>' + n + '</b>'),
                  value:
                    options[0]?.length > 0 ? options[0]?.split('_')?.[1] : j,
                  text: opt[0],
                  url: key ?? url,
                  key: opt[1] ?? key, // j + 1,
                };
                searchData.push(post);
                // li +='<li><a title="' +opt[0] +'" href="' +key +'">' +opt[0].toLowerCase().replace(n, '<b>' + n + '</b>') +'</a></li>';
                keyword.push(opt[0].toLowerCase());
                check++;
              }
            }
            if (check > 2) break;
          }
          //product
          if (
            type == 2 &&
            check < 7 &&
            !indexofB &&
            !keyword.includes(name.toLowerCase())
          ) {
            if (size != 0) {
              // $('#search-user1').getAttribute('placeholder', '');
              if (check == 0 && name.toLowerCase() != query.toLowerCase()) {
                const post = {
                  label: query,
                  value:
                    options[0]?.length > 0 ? options[0]?.split('_')?.[1] : 0,
                  text: n,
                  url: `/search?search=${query}`,
                  key: 0,
                };
                searchData.push(post);
                // li +='<li><a title="' +query +'" href="search&search=' +query +'?' +conjuctionUrl +'"><b>' +query +'</b></a></li>';
                keyword.push(query.toLowerCase());
              }
              const post = {
                label: name.toLowerCase().replace(n, '<b>' + n + '</b>'),
                value: options[0]?.length > 0 ? options[0]?.split('_')?.[1] : 1,
                text: name,
                url: url,
                key: 1,
              };
              searchData.push(post);
              keyword.push(name.toLowerCase());
              check++;
            }
          }
        }
      } else if (check < 2) {
        const output = await fetch(
          'https://2kdxqq67p6.execute-api.ap-southeast-1.amazonaws.com/development?q=' +
          encodeURIComponent(query) +
          '&suggester=auto&size=20'
        );
        let response = await output.json();

        if (response) {
          setProductSearch(0);
          response = response.suggest.suggestions;
          const len = response.length;

          n = query;
          if (len > 0) {
            for (let i = 0; i < len; i++) {
              const name = response[i]['suggestion'];
              const id = response[i]['id'];
              const indexof = id.indexOf('t00') == -1;

              // product Name
              if (!keyword.includes(name.toLowerCase()) && !indexof) {
                setProductSearch(1);
                const url = '/search?search=' + name + '&' + conjuctionUrl;
                const post = {
                  label: name.toLowerCase().replace(n, '<b>' + n + '</b>'),
                  text: name,
                  url: url,
                  key: 1,
                };
                searchData.push(post);
                keyword.push(name.toLowerCase());
                check++;
                if (check > 7) break;
              }
            }
          } else {
          }
        }
      }
      console.log(searchData, 'searchDatasearchDatasearchData');

      setShowTrending(false);
      setFilteredOptions(uniqueArr(searchData));
      sendSearch([]);
      setTimeout(function () {
        isMobile && sendSearch(uniqueArr(searchData));

      }, 5)


      setShowDropdown(searchData.length > 0);
      setNoResults(searchData.length === 0);
    } catch (error) {
      isMobile && sendSearch([]);
      setFilteredOptions([]);
      setShowDropdown(false);
      setNoResults(true);
    }
  };

  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    setDown(-1);
    setInputValue(e.target.value);
  };
  const handleShowTrending = (flag: boolean) => {
    setShowTrending(flag);
  };

  const handleOptionClick = (option: Option) => {
    setDown(-1);
    setSerach(option);
    setShowDropdown(false);
    router.replace(
      `/${decodeHTMLEntities(option?.url?.replace('https://www.woodenstreet.com/', ''))}`
    );
    // router.replace(`/${decodeHTMLEntities(option.url?.split('?')[0] ?? '')}`);
  };
  const setSerach = (option: Option) => {
    if (option?.text && option?.url) {
      if (recentSearch.length > 4) recentSearch.pop();
      const post = { text: option?.text, url: option?.url };
      recentSearch.unshift(post);
      setRecentSearch(recentSearch);
      localStorage.recentSearch = JSON.stringify(recentSearch);
    }
  };
  const inputRef = useRef<HTMLInputElement>(null);
  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    const options = filteredOptions;
    if (e.key === 'Escape') {
      setShowDropdown(false);
    } else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      if (options.length > 0) {
        const key = e.key === 'ArrowUp' ? -1 : 1;
        const count = down < 0 ? 0 : down + key;
        setDown(options.length > count ? count : 0);
        const text = options?.[count]?.text ?? inputValue;
        setInputValue(text);
      } else handleShowTrending(true);
    } else if (e.key === 'Enter') {
      setShowDropdown(false);
      setInputValue('');
      e.preventDefault();
      inputRef.current?.blur();
      handleEnter();
    } else handleShowTrending(true);
  };

  const handleEnter = () => {
    if (inputValue.trim() === '') return;
    const sanitizedInput = inputValue.replace(/\?|&/g, '').replace(/ /g, '-');
    console.log('🚀 ~ handleEnter ~ sanitizedInput:', sanitizedInput);
    // let link = `{sanitizedInput}`;
    let link = `/${sanitizedInput}`;

    if (!noResults && productSearch == 0) {
      const selectedOption = filteredOptions?.[down] ?? filteredOptions?.[0];
      if (selectedOption) {
        link = selectedOption.url
          ? `/${selectedOption.url.split('?')[0]}`
          : link;
        if (selectedOption?.url?.split('?')[0] === '/search')
          link = `/${selectedOption.url}`;
        setSerach(selectedOption);
      } else {
        link = `/search?search=${encodeURIComponent(inputValue)}`;
      }
    } else if (inputValue.includes('/search')) {
      link = inputValue;
    } else {
      link = `/search?search=${encodeURIComponent(inputValue)}`;
    }

    setShowDropdown(false);
    setShowTrending(false);
    isMobile && setSearchToggle(false);
    router.replace(link.replace('https://www.woodenstreet.com/', ''));
  };

  return (
    <div
      className={styles.autocomplete}
      onMouseLeave={() => {
        handleShowTrending(false);
        setShowDropdown(false);
      }}
    >
      {label && <label>{label}</label>}
      <input
        ref={inputRef}
        type="text"
        className={styles.input}
        value={inputValue}
        onChange={handleInputChange}
        placeholder={placeholder}
        onKeyDown={handleKeyDown}
        disabled={disabled}
        onClick={() => handleShowTrending(true)}
      />
      <>
        {showDropdown && !isMobile && (
          <div className={styles.dropdown} ref={dropdownRef}>
            <ul>
              {filteredOptions?.map((option: any, key) => (
                <li
                  key={key}
                  className={`${styles.option} ${filteredOptions.length === 1 ? styles.mb10 : ''}`}
                  onClick={() => handleOptionClick(option)}
                >
                  <span className={down === key ? styles.select : ''}>
                    {parseHtml(decodeHTMLEntities(option.label))}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </>
      {filteredOptions?.length === 0 && !isMobile && (
        <div
          id="searchRes"
          className={`${styles.TopSearchesBox} ${!showTrending ? styles.hidden : ''}`}
          onClick={() => handleShowTrending(false)}
        >
          <div className={styles.treding}>
            {recentSearch?.length > 0 && (
              <>
                <div className={styles.titlesm} id="recentHtmlHead" style={{}}>
                  Recent View
                </div>
                <ul className={styles.resent}>
                  {recentSearch?.map((search, i) => (
                    <li key={i}>
                      <Link href={search.url}>{search.text}</Link>
                    </li>
                  ))}
                </ul>
              </>
            )}
            <div className={styles.titlesm}>Trending</div>
            <div className={styles.mostSearches}>
              <Link href={`${process.env.NEXT_PUBLIC_BASE_URL}/king-size-beds`}>
                King Size Beds
              </Link>
              <Link href={`${process.env.NEXT_PUBLIC_BASE_URL}/coffee-tables`}>
                Coffee Tables
              </Link>
              <Link href={`${process.env.NEXT_PUBLIC_BASE_URL}/sofa-cum-beds`}>
                Sofa Cum Beds
              </Link>
              <Link href={`${process.env.NEXT_PUBLIC_BASE_URL}/fabric-sofas`}>
                Fabric Sofas
              </Link>
              <Link
                href={`${process.env.NEXT_PUBLIC_BASE_URL}/dining-table-sets`}
              >
                Dining Table Sets
              </Link>
              <Link href={`${process.env.NEXT_PUBLIC_BASE_URL}/wooden-sofa`}>
                Wooden Sofas
              </Link>
              <Link href={`${process.env.NEXT_PUBLIC_BASE_URL}/lounge-chairs`}>
                Lounge Chairs
              </Link>
              <Link href={`${process.env.NEXT_PUBLIC_BASE_URL}/shoe-racks`}>
                Shoe Racks
              </Link>
              <Link href={`${process.env.NEXT_PUBLIC_BASE_URL}/tv-units`}>
                TV Units
              </Link>
              <Link href={`${process.env.NEXT_PUBLIC_BASE_URL}/home-decors`}>
                Home Decor
              </Link>
              <Link
                href={`${process.env.NEXT_PUBLIC_BASE_URL}/lamps-and-lighting`}
              >
                Lighting
              </Link>
            </div>
          </div>
          <article className={styles.left}>
            <ul
              className={styles.mostSearches}
              id="searchCat"
              style={{ marginTop: 15, marginBottom: 8 }}
            />
          </article>
          {noResults && inputValue.trim() !== '' && (
            <div className={styles.noResults}>
              Sorry, no results for "{inputValue}"
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default AutocompleteComponent;