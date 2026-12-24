export interface PortfolioLeverage {
  averageCreditInBaseCurrency: number;
  averageEquityInBaseCurrency: number;
  creditInBaseCurrency: number;

  /**
   * Interest expense in relation to the drawn credit per day up to the latest
   * interest expense (interest is charged in arrears), annualized. Accounts
   * with a credit line but without interest expense count as interest-free
   */
  effectiveInterestRate: number | null;

  /**
   * Date of the latest interest expense in the range (yyyy-MM-dd), null if
   * there is none
   */
  interestBookedUntil: string | null;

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
