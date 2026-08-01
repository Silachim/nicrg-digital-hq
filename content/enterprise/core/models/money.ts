/* =====================================================================
   Enterprise Money Model
   NICRG Enterprise Platform
===================================================================== */

import * as T from "../types";

/* =====================================================================
   Currency Information
===================================================================== */

export interface Currency {

  code: T.CurrencyCode;

  symbol: string;

  name: string;

  decimalPlaces: number;

}

/* =====================================================================
   Exchange Rate
===================================================================== */

export interface ExchangeRate {

  baseCurrency: T.CurrencyCode;

  targetCurrency: T.CurrencyCode;

  rate: T.ExchangeRate;

  effectiveDate: T.ISODate;

  source?: string;

}

/* =====================================================================
   Money
===================================================================== */

export interface Money {

  amount: T.Amount;

  currency: Currency;

}

/* =====================================================================
   Money Range
===================================================================== */

export interface MoneyRange {

  minimum: Money;

  maximum: Money;

}

/* =====================================================================
   Financial Summary
===================================================================== */

export interface FinancialSummary {

  budget: Money;

  expenditure: Money;

  committed: Money;

  available: Money;

}

/* =====================================================================
   Currency Conversion
===================================================================== */

export interface CurrencyConversion {

  source: Money;

  exchangeRate: ExchangeRate;

  converted: Money;

}

/* =====================================================================
   Enterprise Financial Metrics
===================================================================== */

export interface FinancialMetrics {

  totalBudget: Money;

  totalSpent: Money;

  utilizationPercentage: number;

  remainingBudget: Money;

}