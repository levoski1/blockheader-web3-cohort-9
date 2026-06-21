# Crypto Portfolio

A JavaScript web application for tracking the value of cryptocurrency holdings with a clean, interactive dashboard.

## Features

- **Add Assets** — Add coins to your portfolio by providing the coin name, price per coin, and quantity owned.
- **Dashboard View** — See all holdings displayed in a list with each asset's total value (price × quantity).
- **Grand Total** — Real-time summation of your entire portfolio's value.
- **Delete Assets** — Remove individual holdings from your portfolio.
- **Pie Chart** — Visual distribution of your portfolio using Chart.js.

## Requirements

Each holding tracks three data fields:

| Field          | Description             |
| -------------- | ----------------------- |
| `coinName`     | Name of the cryptocurrency |
| `currentPrice` | Price per coin (USD)    |
| `amountOwned`  | Quantity of coins held  |

## Tools You May Use

| Tool          | Purpose                        |
| ------------- | ------------------------------ |
| JavaScript    | Application logic (required)   |
| HTML / CSS    | Frontend structure & styling (required) |
| Vercel        | Deployment                     |
| GitHub        | Version control & hosting      |

## Tech Stack

- Vanilla JavaScript (ES6+)
- HTML5 / CSS3
- Chart.js — for portfolio distribution pie chart

## Getting Started

1. Clone the repository:
   ```bash
   git clone <repo-url>
   cd crypto-portfolio
   ```

2. Open `index.html` in your browser — no build step or server required.

No dependencies to install beyond the Chart.js CDN linked in the HTML.

## Usage

1. Fill out the **Add Asset** form with the coin name, current price, and amount owned.
2. Click **Add** — the asset appears in the dashboard with its calculated total value.
3. The **Grand Total** updates automatically.
4. Click the **Delete** button on any row to remove it from the portfolio.
5. The **pie chart** updates in real time to reflect the portfolio distribution.
