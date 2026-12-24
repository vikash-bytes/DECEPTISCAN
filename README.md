# DeceptiScan

A web application that alerts shoppers to potentially misleading design choices on e-commerce websites.

**Repository status** — This repository contains project documentation and a workflow diagram. Application code, datasets and trained models are not included.

[Read the project article on LinkedIn](https://www.linkedin.com/pulse/deceptiscan-how-machine-learning-can-flag-dark-patterns-vikash-kumar-tw7gc/)

## How it works

![Content and interface analysis leading to shopper alerts](workflow.png)

1. Examine the wording of a shopping page alongside the way it presents choices.
2. Use Python machine learning models to identify patterns that may steer the shopper toward an unintended decision.
3. Show a warning in the React interface so the shopper can review the choice.

## Why context matters

Consider a checkout page where a paid warranty is already selected. The wording may explain the warranty clearly, while the layout makes the option to decline hard to find. Looking at both signals helps explain why the choice deserves a second look.

A warning cannot establish intent. For example, a single view of a countdown timer cannot tell us whether it resets on every visit. That would require observations over time.

## Technology

React · Node.js · Express · MongoDB · Python · Machine learning
