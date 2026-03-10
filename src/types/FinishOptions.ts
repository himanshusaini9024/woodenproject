export interface FinishItem {
  product_id?: string;
  href?: string;
  o_image?: string;
  look_image?: string;
  special_price?: string;
  option_value?: string;
}

export interface FinishOptions {
  [key: string]: FinishItem[];
}

export interface HtmlResult {
  html?: string;
  html1?: string;
  html2?: string;
}

export interface FinishOptionsProps {
  finish?: FinishOptions;
  primaryCategory?: string;
  productId?: string;
  currentSize?: string;
  currentOptSeat?: string;
  cornerOpt?: string;
  sofaShapeOption?: any; // Define the type based on actual data structure
  fabric?: any; // Define the type based on actual data structure
  name?: string;
  product?: any; // Define the type based on actual data structure
}
