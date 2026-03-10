type FilterItem = {
    filter_id: string;
    filter_group_id: number | string;
    name: string;
  };
  
  type OptionItem = {
    filter_id: string;
    filter_group_id: string;
    name: string;
    min: number;
    max: number;
  };
  
  /**
   * Transforms price range filter data into min/max range format.
   */
  export function transformPriceRangeFilters(filters: FilterItem[]): OptionItem[] {
    return filters.map((item) => {
      const name = item.name;
      let min = 0;
      let max = Infinity;
  
      if (/Under/i.test(name)) {
        // e.g., "Under ₹ 49,999"
        const match = name.match(/(\d[\d,]*)/);
        if (match) {
          max = parseInt(match[1].replace(/,/g, ''), 10);
        }
      } else if (/Over/i.test(name)) {
        // e.g., "Over ₹ 70,000"
        const match = name.match(/(\d[\d,]*)/);
        if (match) {
          min = parseInt(match[1].replace(/,/g, ''), 10);
          max = Infinity;
        }
      } else if (/ - /.test(name)) {
        // e.g., "₹ 50,000 - ₹ 59,999"
        const match = name.match(/(\d[\d,]*)\s*-\s*(\d[\d,]*)/);
        if (match) {
          min = parseInt(match[1].replace(/,/g, ''), 10);
          max = parseInt(match[2].replace(/,/g, ''), 10);
        }
      }
  
      return {
        filter_id: item.filter_id,
        filter_group_id: String(item.filter_group_id),
        name: item.name,
        min,
        max,
      };
    });
  }
  