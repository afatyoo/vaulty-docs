---
title: "Insights, heat map, and health score"
description: "Understanding your spending patterns and financial condition."
sidebar:
  order: 7
---

Three pages that help you read your data, not just record it.

## Spending Insights

![Spending Insights page with ranked categories and advanced insights](../../../../assets/screens/en/insights.webp)

This page shows your spending per category for the selected month. It opens with a one sentence summary, such as which category cost the most, followed by the categories ranked from the largest with their share. Click a category to see its transactions. Available on every plan.

### Advanced insights (Family plan)

At the bottom of the page, the Family plan adds three analyses:

1. **Compared with last month:** a list per category (this month, last month, the change and its percentage) with a summary such as "your spending is up 40%, mostly in Food".
2. **End-of-month projection:** an estimate of total spending by month end based on the pace so far, compared with income, plus a list of budgeted categories projected to go over their limit. The projection only applies to the current month and appears after at least 5 days of data.
3. **Spending per member:** who recorded how much, useful for families.

Other plans see an upgrade hint here.

## Expense Heat Map

Available on the Personal plan and above.

![Expense heat map page](../../../../assets/screens/en/heatmap.webp)

The heat map is a one month calendar that shows **which days you spend the most**. A darker color means higher spending, and each date shows its total. Click a date to see its transactions. It helps you spot habits, such as overspending on weekends.

## Financial Health Score

Available on the Personal plan and above.

![Financial Health Score page with four components](../../../../assets/screens/en/health-score.webp)

A score from 0 to 100 built from four components:

| Component | Weight | What it measures |
|---|:---:|---|
| Savings Rate | 40 | savings compared with income (target 20%) |
| Budget Discipline | 30 | categories that stay within their budget |
| Spending Stability | 20 | how spending changed from last month |
| Tracking Consistency | 10 | how regularly you record transactions |

Each component shows its points. Those below the maximum show **What to do** to raise them.

### How each component is calculated

- **Savings Rate (40 points):** that month's savings (deposits minus withdrawals) divided by income. Savings of about 20% of income earns the full score. Withdrawals from savings do not count as income.
- **Budget Discipline (30 points):** the percentage of budgeted categories that stay within their limit. If you have not set any budget, you automatically get 15 out of 30, so creating budgets is the easiest way to raise this score.
- **Spending Stability (20 points):** compared with last month. Down or equal earns 20, up to 10% earns 18, up 10 to 25% earns 12, up 25 to 50% earns 6, and up more than 50% earns 2. With no data from last month you get 10.
- **Tracking Consistency (10 points):** the number of days in the month with a transaction. Ten days earns the full score.

### What the status means

| Score | Status | Meaning |
|---|---|---|
| 80 to 100 | **Healthy** | Enough savings, budgets under control, and steady spending. Keep it up. |
| 60 to 79 | **Moderate** | Decent, but some indicators can still improve. |
| 0 to 59 | **Attention required** | Several indicators need attention soon. |

The meaning of the status is written right below the score. The suggested steps follow each component, for example saving up to about 20% of income, cutting spending in categories over budget, setting a budget per category, or recording transactions more regularly.

An AI agent connected through MCP can also read this score with the `get_financial_health` tool, using the same formula.

## Insights for you (Personal and above)

![Insights for you card](../../../../assets/screens/en/insights-smart.webp)

Besides the Insights page, Vaulty checks your own data and tells you what deserves attention. The **Insights for you** card on the Dashboard shows up to 3, click **See all** for the rest. New insights also arrive as notifications. Click **X** to dismiss one; it does not come back that month. **Check again** recalculates right now, and Vaulty also checks every 6 hours.

What it checks:

- A budget is already at 80% or more before the 20th.
- Account balances minus unpaid bills until month end go negative.
- A category's spending jumps far above its 3 month average.
- A subscription goes up in price, or has no payment for 2 months.
- Last month's savings rate dropped by more than 10 points.
- Net worth passes a new milestone (Rp10 million, 25 million, 50 million, 100 million, and so on).
- A credit card statement is almost due, or 80% or more of the limit is used.

The Dashboard also has an **End of month forecast**: your balance now, plus regular income still to arrive, minus unpaid bills and the estimated daily spending until month end.

Members whose accounts are partly restricted do not see insights that add up all accounts.
