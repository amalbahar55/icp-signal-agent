require('dotenv').config();
const Anthropic = require("@anthropic-ai/sdk");
const cron = require('node-cron');

const client = new Anthropic.Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

const TARGET_ACCOUNTS = [
  "Uber", "Airbnb", "Grab", "GoTo", "Xendit",
  "Paidy", "Razorpay", "Flutterwave", "OPay", "Nuvei"
];

async function fetchSignals() {
  const query = TARGET_ACCOUNTS.join(" OR ");
  const response = await fetch(
    `https://newsapi.org/v2/everything?q=${encodeURIComponent(query)}&sortBy=publishedAt&pageSize=10&language=en&domains=techcrunch.com,reuters.com,bloomberg.com,finextra.com,pymnts.com&apiKey=${process.env.NEWSAPI_KEY}`
  );
  const data = await response.json();
  return data.articles.map(a =>
    `- [${a.source.name}] ${a.title}: ${a.description}`
  ).join("\n");
}

async function run() {
  console.log("Fetching ICP signals...\n");
  const signals = await fetchSignals();

  const message = await client.messages.create({
    model: "claude-sonnet-4-5",
    max_tokens: 2048,
    messages: [
      {
        role: "user",
        content: `You are a B2B sales intelligence analyst for a payments infrastructure company. Your job is to identify which target accounts are showing buying signals that suggest they need a new or upgraded payments partner.

Target accounts: ${TARGET_ACCOUNTS.join(", ")}

Here are the latest news signals:
${signals}

Produce a prioritised outreach brief:

## ICP SIGNAL REPORT

### 🔥 HOT ACCOUNTS (Act this week)
For each: **[Company]** — [Signal detected]
Why now: [Specific reason this company needs payments infrastructure right now]
Outreach angle: [One sentence — what should sales lead with?]

### 👀 WARM ACCOUNTS (Monitor closely)
Same format. Signal exists but timing is less urgent.

### 📊 MARKET SIGNALS
Broader trends across target accounts that affect our ICP positioning.

### 💡 THIS WEEK'S OUTREACH PRIORITY
Rank the top 3 accounts to contact this week and why.`
      }
    ]
  });

  console.log(message.content[0].text);
}

// Run immediately
run();

// Schedule daily at 8am
cron.schedule('0 8 * * *', () => {
  console.log('Running scheduled ICP signal check...');
  run();
});

console.log('ICP Signal Agent running. Daily check scheduled for 8am.');