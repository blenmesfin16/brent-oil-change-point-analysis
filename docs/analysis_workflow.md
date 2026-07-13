# Brent Oil Price Analysis: Data Analysis Workflow

## 1. Data Loading and Initial Exploration

- Load Brent oil prices from `notebooks/BrentOilPrices.csv`
- 9,011 records from May 20, 1987 to November 14, 2022
- Convert Date to datetime format (handles multiple formats)
- No missing values found

## 2. Exploratory Data Analysis

- Plot price over time
- Calculate summary statistics:
  - Mean: $48.42
  - Min: $9.10
  - Max: $143.95
  - Std Dev: $32.86
- Calculate log returns for stationarity
- Analyze volatility patterns

## 3. Change Point Analysis (PyMC)

- Bayesian change point model
- Single change point detection
- Define priors: tau (uniform), mu (normal), sigma (HalfCauchy)
- MCMC sampling with 4 chains, 2000 samples each

## 4. Impact Quantification

- Calculate before/after means
- Quantify price change (absolute and percentage)
- Provide credible intervals

## 5. Event Association

- Cross-reference with events.csv
- Identify likely associated events
- Document limitations

## 6. Communication

- Interactive dashboard (Flask + React)
- Blog post with findings
- Presentation for stakeholders
