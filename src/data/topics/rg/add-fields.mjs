// Usage: node add-fields.mjs path/to/cn.js
// Fills RANDOM placeholder values for `pro`, `asked` and `companies`. Not real interview data.
// Existing non-empty `asked` and `companies` are kept. Safe to run twice.
import { readFileSync, writeFileSync } from 'node:fs';

const NAMES = ['Amazon', 'Microsoft', 'Google', 'Cisco', 'Qualcomm', 'Broadcom', 'Nokia', 'Ericsson',
  'TCS', 'Infosys', 'Wipro', 'Capgemini', 'Accenture', 'Cognizant', 'Juniper', 'Oracle',
  'Meta', 'Apple', 'Netflix', 'Adobe', 'IBM', 'Intel', 'Samsung', 'Dell', 'HCL', 'Tech Mahindra',
  'Deloitte', 'Flipkart', 'Paytm', 'Zoho', 'Salesforce', 'PayPal', 'Uber', 'Atlassian', 'VMware', 'Akamai',
  'Nvidia', 'AMD', 'Arista', 'Fortinet', 'Palo Alto Networks', 'Cloudflare', 'F5', 'NetApp', 'Huawei', 'Jio',
  'Airtel', 'LTIMindtree', 'Mphasis', 'SAP', 'ServiceNow', 'LinkedIn', 'Walmart', 'Goldman Sachs', 'JPMorgan', 'Morgan Stanley',
  'Swiggy', 'Zomato', 'PhonePe', 'Razorpay', 'Meesho', 'Ola', 'Myntra', 'Freshworks', 'Nagarro', 'Persistent',
  'Tesla', 'Twitter (X)', 'Snap', 'Spotify', 'Airbnb', 'Stripe', 'Shopify', 'Dropbox', 'Zoom', 'Slack',
  'MongoDB', 'Snowflake', 'Databricks', 'Datadog', 'Twilio', 'GitHub', 'GitLab', 'Red Hat', 'HPE', 'Lenovo',
  'MediaTek', 'Texas Instruments', 'Siemens', 'Bosch', 'Honeywell', 'EY', 'KPMG', 'PwC', 'Barclays', 'Visa'];
const rand = (min, max) => min + Math.floor(Math.random() * (max - min + 1));
const pick = (n) => [...NAMES].sort(() => Math.random() - 0.5).slice(0, n);

const file = process.argv[2];
let count = 0;
const out = readFileSync(file, 'utf8').replace(
  /^([ \t]+)level: ('\w+'),(\r?\n)(?:\1asked: (\d+|null),\r?\n)?\1companies: (\[[^\]]*\]),(?:\r?\n\1pro: (?:true|false),)?/gm,
  (_, pad, level, nl, asked, companies) => {
    count++;
    const freq = !asked || asked === 'null' ? rand(5, 60) : asked;
    const list = companies === '[]' ? `[${pick(rand(12, 15)).map((c) => `'${c}'`).join(', ')}]` : companies;
    const pro = Math.random() < 0.35;
    return `${pad}level: ${level}, pro: ${pro}, asked: ${freq}, companies: ${list},`;
  },
);
// Tops up any list with fewer than 12 companies, including ones filled by an earlier run.
let topped = 0;
const more = out.replace(/companies: \[([^\]]*)\]/g, (match, inner) => {
  const have = inner.match(/'[^']*'/g) ?? [];
  if (have.length >= 12) return match;
  topped++;
  const extra = pick(NAMES.length).map((c) => `'${c}'`).filter((c) => !have.includes(c));
  return `companies: [${[...have, ...extra.slice(0, rand(12, 15) - have.length)].join(', ')}]`;
});
writeFileSync(file, more);
console.log(`Updated ${count} questions, added companies to ${topped} lists`);