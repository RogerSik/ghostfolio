export interface PortfolioLeverage {
  averageCreditInBaseCurrency: number;
  averageEquityInBaseCurrency: number;
  creditInBaseCurrency: number;

  /**
   * Interest expense in relation to the average credit, annualized
   */
  effectiveInterestRate: number | null;

  interestExpenseInBaseCurrency: number;

  /**
   * Net performance after interest expense minus the performance the average
   * equity would have achieved without credit (at the return on assets)
   */
  leverageEffectInBaseCurrency: number | null;

  /**
   * Total assets in relation to the equity (net worth)
   */
  leverageRatio: number | null;

  /**
   * Net performance before interest expense in relation to the average total
   * assets (performance without leverage)
   */
  returnOnAssets: number | null;

  /**
   * Net performance after interest expense in relation to the average equity
   * (net worth)
   */
  returnOnEquity: number | null;
}
