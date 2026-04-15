window.TAP_PAY_DATA = {
  user: {
    name: "Tinashe Moyo",
    initials: "TM",
    phone: "+263 77 234 5678",
    pin: "12345",
    country: "Zimbabwe"
  },
  countries: [
    {
      name: "Zimbabwe",
      flag: "🇿🇼",
      code: "+263",
      currencies: ["USD", "ZWL"],
      primary: "USD",
      banks: ["CBZ Bank", "Stanbic Zimbabwe", "FBC Bank", "ZB Bank", "Ecobank Zimbabwe", "NBS Bank", "BancABC", "Nedbank Zimbabwe"],
      wallets: ["EcoCash", "OneMoney", "TeleCash"]
    },
    {
      name: "Ghana",
      flag: "🇬🇭",
      code: "+233",
      currencies: ["GHS"],
      primary: "GHS",
      banks: ["GCB Bank", "Ecobank Ghana", "Fidelity Bank", "Access Bank Ghana", "Absa Ghana", "Zenith Bank Ghana", "CalBank", "Prudential Bank"],
      wallets: ["MTN Mobile Money", "Vodafone Cash", "AirtelTigo Money"]
    },
    {
      name: "Eswatini",
      flag: "🇸🇿",
      code: "+268",
      currencies: ["SZL", "ZAR"],
      primary: "SZL",
      banks: ["Standard Bank Eswatini", "First National Bank Eswatini", "Nedbank Eswatini", "Swazi Bank"],
      wallets: ["MTN MoMo Eswatini", "Swazi Mobile"]
    },
    {
      name: "Kenya",
      flag: "🇰🇪",
      code: "+254",
      currencies: ["KES"],
      primary: "KES",
      banks: ["KCB Bank", "Equity Bank", "Co-operative Bank", "NCBA Bank", "Absa Kenya", "Diamond Trust Bank", "I&M Bank", "Family Bank"],
      wallets: ["M-Pesa", "Airtel Money Kenya", "T-Kash"]
    },
    {
      name: "Namibia",
      flag: "🇳🇦",
      code: "+264",
      currencies: ["NAD", "ZAR"],
      primary: "NAD",
      banks: ["FNB Namibia", "Standard Bank Namibia", "Nedbank Namibia", "Bank Windhoek", "Letshego Bank", "Trustco Bank"],
      wallets: ["MTC MoMo", "TN Mobile Money"]
    }
  ],
  billers: [
    "CABS Microfinance", "GetBucks", "Letshego", "KWFT", "Faulu Kenya",
    "Opportunity Finance", "ZESA Holdings", "Kenya Power", "Eswatini Electricity Company", "NamPower", "Ghana Water Company"
  ],
  recent: [
    { name: "Farai Dube", method: "EcoCash Zimbabwe", amount: "$45.00", country: "Zimbabwe", destination: "EcoCash", account: "0772345678" },
    { name: "Amara Asante", method: "MTN Mobile Money Ghana", amount: "GHS 200", country: "Ghana", destination: "MTN Mobile Money", account: "0241234567" },
    { name: "Sipho Dlamini", method: "Standard Bank Eswatini", amount: "SZL 500", country: "Eswatini", destination: "Standard Bank Eswatini", account: "45214521" }
  ],
  transfers: [
    { name: "Tinashe Moyo", method: "CBZ Bank Transfer", amount: "$250.00", date: "12 Jan 2025", status: "completed", reference: "TXN-2025-84921", country: "Zimbabwe", currency: "USD", fee: "$0.80", processed: "14:32 · 12 Jan 2025" },
    { name: "Amara Asante", method: "MTN Mobile Money", amount: "GHS 200", date: "08 Jan 2025", status: "pending", reference: "TXN-2025-84201", country: "Ghana", currency: "GHS", fee: "GHS 2", processed: "09:14 · 08 Jan 2025" },
    { name: "Sipho Dlamini", method: "Standard Bank Eswatini", amount: "SZL 500", date: "05 Jan 2025", status: "failed", reference: "TXN-2025-83777", country: "Eswatini", currency: "SZL", fee: "SZL 3", processed: "17:41 · 05 Jan 2025" }
  ]
};
