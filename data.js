/*
  HARD30 — the only file you edit to update the site.

  To add a pledge confirmed on WhatsApp, copy one block into `pledges` (newest at the top):
    {
      name: "Rahul Sharma",            // required
      handle: "rahul_codes",           // X handle without @, or "" if none
      avatar: "",                      // "" = auto (X photo, else blank avatar)
      amount: 500,                     // rupees, minimum 200
      date: "2026-12-03",              // YYYY-MM-DD
      status: "pledged"                // "pledged" now; "paid" after they donate on day 30
    },
*/
window.HARD30 = {
  owner: {
    name: "Kapil Gorve",
    handle: "kapilgorve",
    avatar: "assets/me.jpg",
    bio: "Software engineer and working dad from Pune."
  },

  challenge: {
    unlockAt: 100000,          // challenge starts once pledges reach this
    startDate: "",             // set to "YYYY-MM-DD" (Day 1) once pledges reach unlockAt
    days: 30,
    stake: 100000,             // your own money on the line
    verifiedDay: 0,            // last day with proof posted on X — update this daily
    proofUrl: "https://x.com/kapilgorve", // where daily proof is posted
    status: "live",            // "live" | "failed" | "completed"
    failedOnDay: null,         // e.g. 12 if a rule is broken on day 12
    charity: {
      name: "Charity to be announced",
      url: ""
    },
    goal: 100000,              // target for supporters' pledges (progress bar)
    minPledge: 200,            // rupees
    whatsapp: "919922234778"   // your WhatsApp number: country code + number, no + or spaces
  },

  rules: [
    { title: "200g protein", text: "Every single day. No “close enough”." },
    { title: "Lean meat, eggs, whey and plain salads", text: "Nothing else. No oil, no dressing." },
    { title: "No carbs. No sugar. No alcohol.", text: "No rice, roti, bread or sweets. Not a single exception." },
    { title: "25,000+ steps", text: "Daily minimum, tracked on my phone." },
    { title: "Strength training", text: "A real lifting session, every day." },
    { title: "Proof on X, every night", text: "Steps, meals, workout and a progress photo, posted before bed. A missed post is a broken day." }
  ],

  pledges: [
    { name: "Animesh", handle: "theOnlyMaDDogx", avatar: "", amount: 1000, date: "2026-12-02", status: "pledged" },
    { name: "Sagar", handle: "sarlloc", avatar: "", amount: 500, date: "2026-12-02", status: "pledged" },
    { name: "Saas & Weights", handle: "Finance_Weights", avatar: "", amount: 1000, date: "2026-12-02", status: "pledged" },
    { name: "Anubhav", handle: "AnubhavSin03", avatar: "", amount: 2500, date: "2026-12-01", status: "pledged" },
  ]
};
