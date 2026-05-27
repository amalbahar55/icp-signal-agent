# ICP Signal Agent

## Problem
B2B sales teams waste time reaching out to accounts with no buying intent. 
The best time to contact a prospect is when a trigger event creates urgency 
— a funding round, M&A activity, geographic expansion, or leadership change. 
Most teams miss these windows entirely.

## What This Agent Does
An autonomous agent that monitors a defined list of target accounts for 
buying signals, then generates a prioritised outreach brief for sales teams 
— so they reach out at exactly the right moment with exactly the right angle.

**Inputs:** A defined list of target accounts  
**Process:** Fetches latest news, detects trigger events, scores urgency  
**Output:** Ranked outreach brief with HOT/WARM accounts, why now, and 
suggested outreach angle per account

## Target Accounts Monitored
Uber, Airbnb, Grab, GoTo, Xendit, Paidy, Razorpay, Flutterwave, OPay, Nuvei

## Buying Signals Detected
- M&A activity (payments consolidation need)
- Geographic expansion (new payment rails needed)
- New funding rounds (infrastructure investment cycle)
- Leadership changes (new CFO/CTO = new vendor decisions)
- Vertical expansion (new payment flows required)

## Tech Stack
- Claude API (Anthropic) : signal reasoning and outreach brief generation
- NewsAPI : account signal ingestion
- node-cron : daily scheduling
- Node.js

## Design Decisions
- **Human-in-the-loop** : briefs are generated for sales review, not auto-sent
- **Urgency scoring** : HOT vs WARM distinction prevents sales team fatigue
- **Specific outreach angles** : not just "contact them" but exactly what to say and why

## Roadmap
- **v1** (shipped) : News ingestion, signal detection, prioritised outreach brief
- **v2** : CrunchBase/funding API integration for real-time funding signals
- **v3** : LinkedIn job posting monitoring for hiring-based signals
- **v4** : Slack/email delivery of daily brief to sales team

## Status
v1 live. Runs autonomously every day at 8am.
