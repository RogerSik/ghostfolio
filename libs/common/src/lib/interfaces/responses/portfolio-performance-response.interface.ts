import { HistoricalDataItem } from '../historical-data-item.interface';
import { PortfolioLeverage } from '../portfolio-leverage.interface';
import { PortfolioPerformance } from '../portfolio-performance.interface';
import { ResponseError } from './errors.interface';

export interface PortfolioPerformanceResponse extends ResponseError {
  chart?: HistoricalDataItem[];
  dateOfFirstActivity?: Date;
  leverage?: PortfolioLeverage;
  performance: PortfolioPerformance;
}
