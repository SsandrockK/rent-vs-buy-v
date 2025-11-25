# Data Sources & Research

## Metro Areas Data - Sources & Methodology

This document tracks the sources for all auto-populated data in the application.

### Data Points per Metro Area

1. **Median Home Price**
   - Source: Zillow Home Value Index (ZHVI), Q3 2024
   - Updated: Quarterly
   - Future API: Zillow API or Redfin Data Center

2. **Property Tax Rate**
   - Source: Tax Foundation, SmartAsset Property Tax Calculator
   - Calculated: Effective tax rate (actual taxes paid / home value)
   - Note: Can vary significantly within metro by county
   - Methodology: Using primary county rate (e.g., King County for Seattle)
   - **Important:** Multi-county metros may have different rates in different areas
   - Updated: Annually
   - **Verification Recommended:** Users should verify their specific county rate

3. **Home Insurance Rate**
   - Source: Insurance Information Institute, Bankrate
   - Expressed as: % of home value annually
   - Varies by: Natural disaster risk, construction costs
   - Updated: Annually

4. **10-Year Home Appreciation Rate**
   - Source: FHFA House Price Index (HPI), 2014-2024
   - Calculated: CAGR over 10 years
   - Note: Past performance doesn't guarantee future results
   - Updated: Quarterly

5. **Median Rent (3-bedroom equivalent)**
   - Source: Zillow Observed Rent Index (ZORI), Apartment List
   - Updated: Monthly
   - Future API: Zillow API, Apartment List API

6. **Rent-to-Price Ratio**
   - Calculated: (Annual Rent / Median Home Price) * 100
   - Useful for: Quick assessment of market dynamics
   - >5%: Favors renting, <3%: Favors buying

---

## Current Market Data Sources

### Mortgage Rates
- **Primary Source:** Freddie Mac Primary Mortgage Market Survey
- **Frequency:** Weekly
- **Current (Nov 2024):** ~7.0% for 30-year fixed
- **Future API:** Mortgage News Daily, Freddie Mac API

### Investment Returns
- **Benchmark:** S&P 500 Total Return
- **Historical Real Return:** ~7% (after inflation)
- **Source:** NYU Stern, Vanguard research
- **Note:** Used as default, user can adjust

### Economic Indicators
- **Inflation Rate:** Federal Reserve target (2%), actual CPI
- **Source:** Bureau of Labor Statistics
- **Updated:** Monthly

---

## Top 20 Metro Areas - Researched Data

### Data Collection Date: November 2024

| Metro | Median Home Price | Property Tax | Home Insurance | 10Y Appreciation | Median Rent |
|-------|------------------|--------------|----------------|------------------|-------------|
| San Francisco Bay Area | $1,200,000 | 0.74% | 0.50% | 4.5% | $3,400 |
| New York City | $750,000 | 1.25% | 0.60% | 3.8% | $3,800 |
| Los Angeles | $900,000 | 0.72% | 0.90% | 5.2% | $3,200 |
| Seattle | $725,000 | 0.92% | 0.55% | 6.1% | $2,600 |
| Boston | $675,000 | 1.15% | 0.65% | 4.8% | $3,000 |
| Washington DC | $625,000 | 0.85% | 0.50% | 3.2% | $2,800 |
| San Diego | $875,000 | 0.68% | 0.70% | 5.8% | $3,100 |
| Denver | $575,000 | 0.55% | 0.60% | 7.2% | $2,400 |
| Austin | $525,000 | 1.80% | 0.75% | 8.5% | $2,200 |
| Portland | $550,000 | 1.05% | 0.55% | 5.5% | $2,100 |
| Miami | $550,000 | 0.98% | 1.80% | 6.8% | $2,800 |
| Atlanta | $400,000 | 0.90% | 0.75% | 5.9% | $2,000 |
| Phoenix | $450,000 | 0.62% | 0.65% | 7.8% | $1,900 |
| Chicago | $325,000 | 2.05% | 0.70% | 2.5% | $2,100 |
| Philadelphia | $350,000 | 1.45% | 0.60% | 3.5% | $2,000 |
| Dallas | $400,000 | 1.75% | 0.80% | 6.5% | $1,950 |
| Minneapolis | $375,000 | 1.10% | 0.70% | 4.2% | $1,850 |
| Nashville | $475,000 | 0.65% | 0.75% | 9.2% | $2,100 |
| Charlotte | $400,000 | 0.88% | 0.65% | 6.0% | $1,800 |
| Tampa | $400,000 | 0.85% | 1.50% | 7.5% | $2,200 |

### Notes:
- **Texas metros** (Austin, Dallas): High property taxes (no state income tax)
- **Florida metros** (Miami, Tampa): High insurance (hurricane risk)
- **California metros**: Lower property tax (Prop 13) but higher home prices
- **Nashville, Austin, Phoenix**: Highest recent appreciation (hot markets)
- **Chicago**: High property taxes, lower appreciation

---

## Standard Assumptions (National Averages)

### Homeownership Costs
- **Maintenance:** 1.0% of home value annually
- **HOA fees:** $300/month (when applicable, varies widely)
- **Closing costs (buying):** 2-3% of purchase price
- **Selling costs:** 6-8% of sale price (realtor fees + other)
- **PMI (if < 20% down):** 0.5-1.5% of loan amount annually

### Financial Assumptions
- **Investment return (real):** 7% annually (S&P 500 historical)
- **Inflation:** 2.5% annually
- **Rent increase:** 3-4% annually
- **Mortgage term:** 30 years
- **Down payment:** 15% (typical for first-time buyers)

### Tax Information (2024)
- **Standard deduction (single):** $14,600
- **Standard deduction (married):** $29,200
- **Federal tax brackets:** Progressive (10%, 12%, 22%, 24%, 32%, 35%, 37%)
- **SALT deduction cap:** $10,000 (state/local taxes including property tax)

---

## Future Data Integration Plan

### Phase 1 (MVP): Static Data
- JSON file with researched data
- Manual updates quarterly
- Sufficient for initial launch

### Phase 2: Hybrid Approach
- Static fallback data
- Optional API calls for fresh data
- Cache API responses (24 hours)
- Graceful degradation if API fails

### Phase 3: Full API Integration
- Real-time data from multiple sources
- User can see "last updated" timestamp
- Automatic monthly data refresh

### Potential APIs:

**Home Prices & Rent:**
- Zillow API (ZHVI, ZORI)
- Redfin Data Center
- Realtor.com API
- Apartment List API

**Mortgage Rates:**
- Freddie Mac PMMS
- Mortgage News Daily
- Bankrate API

**Economic Data:**
- Federal Reserve Economic Data (FRED) API
- Bureau of Labor Statistics API
- FHFA House Price Index API

**Tax Data:**
- IRS (for brackets, deductions)
- Tax Foundation data

---

## Data Validation & Quality

### Validation Rules:
- Property tax: 0.3% - 2.5% (anything outside is flagged)
- Home insurance: 0.3% - 2.0%
- Appreciation: -5% to +15% (extreme outliers flagged)
- Rent-to-price ratio: 2% - 8% (typical range)

### Update Frequency:
- **Critical (impacts calculations):** Quarterly
  - Home prices
  - Rent levels
  - Appreciation rates
- **Important:** Monthly
  - Mortgage rates
- **Stable:** Annually
  - Property tax rates
  - Insurance rates
  - Tax brackets

---

## Data Accuracy Disclaimer

*All data points are estimates based on metropolitan area averages. Actual costs can vary significantly based on:*
- *Specific neighborhood within metro*
- *Property type (house vs. condo)*
- *Home age and condition*
- *Individual circumstances (credit score, insurance claims, etc.)*

*Users should verify local conditions and obtain personalized quotes when making actual decisions.*

---

## Research Sources:

1. **Zillow Research:** https://www.zillow.com/research/data/
2. **Freddie Mac:** http://www.freddiemac.com/pmms/
3. **FHFA House Price Index:** https://www.fhfa.gov/HPI
4. **Tax Foundation:** https://taxfoundation.org/
5. **Insurance Information Institute:** https://www.iii.org/
6. **Federal Reserve (FRED):** https://fred.stlouisfed.org/
7. **Apartment List:** https://www.apartmentlist.com/research
8. **Redfin Data Center:** https://www.redfin.com/news/data-center/

---

*Last Updated: November 2024*
*Next Scheduled Update: February 2025*
