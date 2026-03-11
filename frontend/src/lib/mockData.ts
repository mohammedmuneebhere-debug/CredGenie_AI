export const docs = [
  { name: "Balance_Sheet_FY25.pdf", type: "Balance Sheet", size: "2.4 MB", status: "done", fields: 14 },
  { name: "P_and_L_FY25.pdf", type: "Profit & Loss", size: "1.8 MB", status: "done", fields: 11 },
  { name: "Bank_Statement_Apr24_Mar25.pdf", type: "Bank Statement", size: "5.1 MB", status: "done", fields: 28 },
  { name: "GSTR_Returns_FY25.xlsx", type: "GST Returns", size: "892 KB", status: "done", fields: 9 },
  { name: "ITR_FY24_FY25.pdf", type: "Income Tax Return", size: "3.2 MB", status: "done", fields: 7 },
  { name: "Promoter_KYC.pdf", type: "KYC / Identity", size: "1.1 MB", status: "done", fields: 6 },
];

export const extractedFields = [
  { label: "Revenue FY25", value: "₹23.1 Cr", flag: false },
  { label: "EBITDA Margin", value: "16.9%", flag: false },
  { label: "D/E Ratio", value: "1.8x", flag: true },
  { label: "DSCR", value: "1.31x", flag: false },
  { label: "Current Ratio", value: "1.42x", flag: false },
  { label: "GSTR-2A vs 3B Delta", value: "21.3% ⚠", flag: true },
  { label: "Cash Flow (Ops)", value: "₹3.2 Cr", flag: false },
  { label: "Net Worth", value: "₹8.2 Cr", flag: false },
  { label: "CIBIL Rank", value: "4 (Good)", flag: false },
  { label: "Avg Bank Balance", value: "₹42L", flag: false },
  { label: "Bounce Rate (12M)", value: "2.3%", flag: false },
  { label: "Outstanding Litigations", value: "2 cases", flag: true },
];

export const MOCK_COMPANY = {
  name: "Arjuna Textiles Pvt Ltd",
  cin: "U17120TG2018PTC123456",
  pan: "AATCA7890M",
  gstin: "36AATCA7890M1Z5",
  founded: "2018",
  sector: "Textiles & Apparel",
  location: "Hyderabad, Telangana",
  directors: ["Ravi Kumar Sharma", "Priya Mehta", "Suresh Naidu"],
  loanAmount: 4.5,
  tenure: 36,
};
