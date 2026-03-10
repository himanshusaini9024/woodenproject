// utils/processFinishOptions.ts
import { FinishOptions, FinishItem, HtmlResult } from '../types/FinishOptions';

export const processFinishOptions = (
  finish: FinishOptions,
  productId: string,
  primaryCategory: string,
  currentSize: string
  // currentOptSeat: string,
  // cornerOpt: string,
  // sofaShapeOption: any // Define the type based on actual data structure
): HtmlResult => {
  let html = '';
  let html1 = '';
  let html2 = '';
  let foptions = '';

  const isMattress = primaryCategory.toLowerCase() === 'mattress';
  const isCurtains = primaryCategory.toLowerCase() === 'curtains';
  // const isWallFrames = primaryCategory.toLowerCase() === 'wall frames';

  // const lastOption = isWallFrames ? "Material" : "Storage";
  // const printOptionName = isWallFrames ? "Color Options" : "Finish Options";

  Object.entries(finish).forEach(([finishKey, options]) => {
    options.forEach((option: FinishItem) => {
      const isActive = option.product_id === productId;
      const activeClass = isActive ? 'active' : '';
      const finishClass = finishKey.replace(' ', '_');

      if (option.product_id) {
        if (isMattress) {
          html += `
            <li class="finish-btn ${activeClass} ${finishClass}opt" data-finish="${finishClass}">
              <a href="${option.href}">
                <p class="finish-name">
                  <span>${finishKey}</span>
                  <small class="finish-price">${option.special_price}</small>
                </p>
              </a>
            </li>`;
        } else {
          html += `
            <li class="finish-btn ${activeClass} ${finishClass}opt" data-finish="${finishClass}">
              <a href="${option.href}">
                <img onError="this.onerror=null;this.src='${option.o_image}';" src="${option.look_image}" title="${finishKey}">
                <p class="finish-name">
                  <span>${finishKey}</span>
                  <small class="finish-price">${option.special_price}</small>
                </p>
              </a>
            </li>`;
        }
      } else {
        Object.entries(option).forEach(
          ([size, lastItem]: [string, FinishItem]) => {
            const sizeClass = size.replace(' ', '_');
            const height = size.replace(/['"\s]/g, '');
            if (lastItem.product_id) {
              if (
                (foptions === '' || foptions !== finishKey) &&
                currentSize === size
              ) {
                const fclass = finishKey.replace(' ', '_');
                const optionHtml = `
                <li class="finish-btn ${fclass}opt" data-finish="${fclass}" data-size="${height}">
                  <a href="${lastItem.href}">
                    <img onError="this.onerror=null;this.src='${lastItem.o_image}';" src="${lastItem.look_image}" title="${finishKey}">
                    <p class="finish-name">
                      <span>${finishKey}</span>
                      <small class="finish-price">${lastItem.special_price}</small>
                    </p>
                  </a>
                </li>`;

                if (isMattress) {
                  html += optionHtml;
                } else {
                  html1 += optionHtml;
                }

                foptions = finishKey;
              }

              if (!isMattress) {
                const lastItemHtml = `
                <li class="${finishClass} ${activeClass} ${finishClass}-${sizeClass}" data-finish="${finishClass}" style="display:none" data-size="${sizeClass}">
                  <a href="${lastItem.href}">
                    <p class="finishText">
                      <span>${size}</span>
                      <small class="pricebox">${lastItem.special_price}</small>
                    </p>
                  </a>
                </li>`;
                html1 += lastItemHtml;
              }
            } else {
              Object.entries(lastItem).forEach(([optionName, item]) => {
                const optionNameClass = optionName.replace(' ', '_');
                const itemClass = item.product_id === productId ? 'active' : '';
                const imgCur = isCurtains
                  ? `<img src="https://www.woodenstreet.com/images/curtains-header/${optionName.toLowerCase().replace(' ', '-')}.jpg" title="${finishKey}">`
                  : '';
                const itemHtml = `
                <li class="${itemClass} ${finishClass}-${sizeClass}" data-finish="${finishClass}" style="display:none" data-size="${sizeClass}" data-storage="${optionNameClass}">
                  <a href="${item.href}">
                    ${imgCur}
                    <p class="finishText">
                      <span>${optionName}</span>
                      <small class="pricebox">${item.special_price}</small>
                    </p>
                  </a>
                </li>`;
                html2 += itemHtml;
              });
            }
          }
        );
      }
    });
  });

  return { html, html1, html2 };
};
