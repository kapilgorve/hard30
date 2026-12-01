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
    bio: "Software engineer and working dad from Pune. I put ₹1,00,000 of my own money behind 30 days of zero excuses."
  },

  challenge: {
    startDate: "2026-12-02",   // Day 1
    days: 30,
    stake: 100000,             // your own money on the line
    status: "live",            // "live" | "failed" | "completed"
    failedOnDay: null,         // e.g. 12 if a rule is broken on day 12
    charity: {
      name: "Charity to be announced",
      url: ""
    },
    goal: 100000,              // target for supporters' pledges (progress bar)
    minPledge: 200,            // rupees
    whatsapp: "919999999999"   // your WhatsApp number: country code + number, no + or spaces
  },

  rules: [
    { title: "200g protein", text: "Every single day. No “close enough”." },
    { title: "Lean meats only", text: "Air-fried chicken, fish and salads. Not one bite off plan." },
    { title: "25,000+ steps", text: "Daily minimum, tracked and posted." },
    { title: "Strength training", text: "A real lifting session, every day." }
  ],

  pledges: [
    { name: "Anubhav", handle: "AnubhavSin03", avatar: "", amount: 2500, date: "2026-12-01", status: "pledged" },
  ]
};
