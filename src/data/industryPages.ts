import type { IndustryKey } from '../industryTypes';
import type { IndustryPageData } from './industryPageModel';
import { ecommerceIndustry } from './industryPages/ecommerce';
import { otherIndustries } from './industryPages/rest';

export type { IndustryPageData } from './industryPageModel';

export const industryPages: IndustryPageData[] = [ecommerceIndustry, ...otherIndustries];

export function getIndustryByKey(key: IndustryKey): IndustryPageData | undefined {
  return industryPages.find((item) => item.key === key);
}
