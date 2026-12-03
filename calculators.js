/**
 * ============================================================================
 * LIC Financial & Plan Calculators Logic
 * इंटरेक्टिव प्रीमियम एवं मैच्योरिटी कैलकुलेटर
 * ============================================================================
 */

// Format INR Currency
function formatINR(number) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  }).format(number);
}

// 1. LIC Jeevan Labh (Table 936) & Endowment Premium Estimator
function calculateJeevanLabh() {
  const ageEl = document.getElementById("jl-age");
  const termEl = document.getElementById("jl-term");
  const sumEl = document.getElementById("jl-sum");

  if (!ageEl || !termEl || !sumEl) return;

  const age = parseInt(ageEl.value, 10);
  const term = parseInt(termEl.value, 10);
  const sumAssured = parseInt(sumEl.value, 10);

  // Update visual text displays
  const ageDisplay = document.getElementById("jl-age-val");
  const termDisplay = document.getElementById("jl-term-val");
  const sumDisplay = document.getElementById("jl-sum-val");

  if (ageDisplay) ageDisplay.textContent = age + " वर्ष";
  if (termDisplay) {
    let ppt = term === 16 ? 10 : term === 21 ? 15 : 16;
    termDisplay.textContent = `${term} वर्ष (प्रीमियम अवधि: ${ppt} वर्ष)`;
  }
  if (sumDisplay) sumDisplay.textContent = formatINR(sumAssured);

  // Approximate actuarial bonus & premium parameters for Table 936
  let pptYears = term === 16 ? 10 : term === 21 ? 15 : 16;
  
  // Base premium rate per 1000 SA approx based on term and age
  let baseRatePerThousand = term === 16 ? 85 : term === 21 ? 54 : 45;
  if (age > 35) {
    baseRatePerThousand += (age - 35) * 0.9;
  }

  // Large sum assured rebate
  let rebate = 0;
  if (sumAssured >= 1500000) rebate = 2.0;
  else if (sumAssured >= 500000) rebate = 1.5;

  let effectiveRate = Math.max(35, baseRatePerThousand - rebate);
  let annualPremium = Math.round((sumAssured / 1000) * effectiveRate * 1.045); // incl 4.5% first year GST
  let monthlyApprox = Math.round(annualPremium / 12);
  let totalInvestment = Math.round(annualPremium * pptYears);

  // Estimated Bonuses on Maturity
  // Bonus approx ₹40 - ₹48 per 1000 SA per year, FAB ₹50 - ₹250 per 1000 SA
  let bonusRatePerYr = term === 16 ? 42 : term === 21 ? 46 : 48;
  let totalBonus = Math.round((sumAssured / 1000) * bonusRatePerYr * term);
  
  let fabRate = term === 16 ? 25 : term === 21 ? 100 : 250;
  let fabAmount = Math.round((sumAssured / 1000) * fabRate);

  let totalMaturity = sumAssured + totalBonus + fabAmount;

  // Render values to UI
  const monthlyPremiumEl = document.getElementById("jl-out-monthly");
  const annualPremiumEl = document.getElementById("jl-out-annual");
  const totalPaidEl = document.getElementById("jl-out-totalpaid");
  const maturitySumEl = document.getElementById("jl-out-maturity");
  const lifeCoverEl = document.getElementById("jl-out-lifecover");

  if (monthlyPremiumEl) monthlyPremiumEl.textContent = formatINR(monthlyApprox);
  if (annualPremiumEl) annualPremiumEl.textContent = formatINR(annualPremium);
  if (totalPaidEl) totalPaidEl.textContent = formatINR(totalInvestment);
  if (maturitySumEl) maturitySumEl.textContent = formatINR(totalMaturity);
  if (lifeCoverEl) lifeCoverEl.textContent = formatINR(sumAssured);

  // Set WhatsApp quote button
  const quoteBtn = document.getElementById("jl-whatsapp-btn");
  if (quoteBtn && typeof AGENT_CONFIG !== 'undefined') {
    const msg = `नमस्ते, मैंने आपकी वेबसाइट पर 'एलआईसी जीवन लाभ (प्लान 936)' का कैलकुलेशन किया है:\n- उम्र: ${age} वर्ष\n- पॉलिसी टर्म: ${term} वर्ष\n- सम एश्योर्ड: ${formatINR(sumAssured)}\n- अनुमानित मैच्योरिटी: ${formatINR(totalMaturity)}\n\nकृपया मुझे इसका आधिकारिक ब्रोशर और प्रस्ताव भेजें।`;
    quoteBtn.setAttribute("href", `https://wa.me/${AGENT_CONFIG.rawWhatsapp}?text=${encodeURIComponent(msg)}`);
  }
}

// 2. Child Higher Education & Marriage Planning Calculator
function calculateChildEducation() {
  const childAgeEl = document.getElementById("child-age");
  const goalAgeEl = document.getElementById("goal-age");
  const costTodayEl = document.getElementById("cost-today");
  const inflationEl = document.getElementById("inflation-rate");

  if (!childAgeEl || !goalAgeEl || !costTodayEl) return;

  const childAge = parseInt(childAgeEl.value, 10);
  const goalAge = parseInt(goalAgeEl.value, 10);
  const costToday = parseInt(costTodayEl.value, 10);
  const inflationRate = inflationEl ? parseFloat(inflationEl.value) / 100 : 0.06;

  const yearsLeft = Math.max(1, goalAge - childAge);

  // Visual label updates
  const childAgeVal = document.getElementById("child-age-val");
  const goalAgeVal = document.getElementById("goal-age-val");
  const costTodayVal = document.getElementById("cost-today-val");

  if (childAgeVal) childAgeVal.textContent = childAge + " वर्ष";
  if (goalAgeVal) goalAgeVal.textContent = goalAge + " वर्ष (" + yearsLeft + " वर्ष बाद)";
  if (costTodayVal) costTodayVal.textContent = formatINR(costToday);

  // Compound future cost: FV = PV * (1 + r)^n
  const futureCost = Math.round(costToday * Math.pow(1 + inflationRate, yearsLeft));

  // Monthly savings needed in safe LIC guaranteed compounding instrument (~7% IRR with sovereign guarantee)
  const monthlyInterest = 0.07 / 12;
  const totalMonths = yearsLeft * 12;
  const monthlySavingsNeeded = Math.round((futureCost * monthlyInterest) / (Math.pow(1 + monthlyInterest, totalMonths) - 1));

  // Render to UI
  const futureValEl = document.getElementById("child-future-cost");
  const monthlySaveEl = document.getElementById("child-monthly-save");
  const yearsLeftEl = document.getElementById("child-years-left");

  if (futureValEl) futureValEl.textContent = formatINR(futureCost);
  if (monthlySaveEl) monthlySaveEl.textContent = formatINR(monthlySavingsNeeded) + " / माह";
  if (yearsLeftEl) yearsLeftEl.textContent = yearsLeft + " वर्ष";

  // WhatsApp CTA
  const quoteBtn = document.getElementById("child-whatsapp-btn");
  if (quoteBtn && typeof AGENT_CONFIG !== 'undefined') {
    const msg = `नमस्ते, मुझे मेरे बच्चे की उच्च शिक्षा/विवाह हेतु वित्तीय नियोजन करना है:\n- बच्चे की वर्तमान उम्र: ${childAge} वर्ष\n- लक्ष्य उम्र: ${goalAge} वर्ष\n- भविष्य का अनुमानित फंड: ${formatINR(futureCost)}\n\nकृपया मुझे 'एलआईसी जीवन लक्ष्य / अमृतबाल' के तहत सर्वोत्तम प्लान समझाएं।`;
    quoteBtn.setAttribute("href", `https://wa.me/${AGENT_CONFIG.rawWhatsapp}?text=${encodeURIComponent(msg)}`);
  }
}

// 3. Guaranteed Lifetime Retirement Pension Calculator (Jeevan Umang / Shanti)
function calculateRetirement() {
  const currentAgeEl = document.getElementById("retire-current-age");
  const retireAgeEl = document.getElementById("retire-target-age");
  const desiredPensionEl = document.getElementById("retire-desired-pension");

  if (!currentAgeEl || !retireAgeEl || !desiredPensionEl) return;

  const currentAge = parseInt(currentAgeEl.value, 10);
  const retireAge = parseInt(retireAgeEl.value, 10);
  const desiredPension = parseInt(desiredPensionEl.value, 10);

  const curAgeVal = document.getElementById("retire-cur-val");
  const tarAgeVal = document.getElementById("retire-tar-val");
  const penVal = document.getElementById("retire-pen-val");

  if (curAgeVal) curAgeVal.textContent = currentAge + " वर्ष";
  if (tarAgeVal) tarAgeVal.textContent = retireAge + " वर्ष";
  if (penVal) penVal.textContent = formatINR(desiredPension) + " प्रति माह";

  const yearsToRetire = Math.max(1, retireAge - currentAge);
  const annualPension = desiredPension * 12;

  // Jeevan Umang gives guaranteed 8% life-long annuity on Basic Sum Assured
  // Or Jeevan Shanti yields approx 6.8% to 7.5% guaranteed lifetime annuity
  const requiredCorpus = Math.round(annualPension / 0.075);
  const monthlySavings = Math.round(requiredCorpus / (yearsToRetire * 12 * 1.55)); // with compounding growth

  const reqCorpusEl = document.getElementById("retire-corpus-needed");
  const monthlySaveRetireEl = document.getElementById("retire-monthly-needed");
  const annualPensionEl = document.getElementById("retire-annual-pension");

  if (reqCorpusEl) reqCorpusEl.textContent = formatINR(requiredCorpus);
  if (monthlySaveRetireEl) monthlySaveRetireEl.textContent = formatINR(monthlySavings) + " / माह";
  if (annualPensionEl) annualPensionEl.textContent = formatINR(annualPension) + " प्रति वर्ष (आजीवन गारंटी)";

  const quoteBtn = document.getElementById("retire-whatsapp-btn");
  if (quoteBtn && typeof AGENT_CONFIG !== 'undefined') {
    const msg = `नमस्ते, मुझे गारंटीड पेंशन व रिटायरमेंट फंड की योजना बनानी है:\n- वर्तमान उम्र: ${currentAge} वर्ष\n- रिटायरमेंट उम्र: ${retireAge} वर्ष\n- वांछित पेंशन: ${formatINR(desiredPension)}/माह\n\nकृपया मुझे 'एलआईसी जीवन उमंग / जीवन शांति' के लिए उपयुक्त प्लान बताएं।`;
    quoteBtn.setAttribute("href", `https://wa.me/${AGENT_CONFIG.rawWhatsapp}?text=${encodeURIComponent(msg)}`);
  }
}

// 4. Human Life Value (HLV) Term Insurance Need Calculator
function calculateHLV() {
  const incomeEl = document.getElementById("hlv-annual-income");
  const ageEl = document.getElementById("hlv-age");
  const liabilitiesEl = document.getElementById("hlv-liabilities");

  if (!incomeEl || !ageEl) return;

  const annualIncome = parseInt(incomeEl.value, 10);
  const age = parseInt(ageEl.value, 10);
  const liabilities = liabilitiesEl ? parseInt(liabilitiesEl.value, 10) : 0;

  const incVal = document.getElementById("hlv-income-val");
  const ageVal = document.getElementById("hlv-age-val");
  const liabVal = document.getElementById("hlv-liab-val");

  if (incVal) incVal.textContent = formatINR(annualIncome);
  if (ageVal) ageVal.textContent = age + " वर्ष";
  if (liabVal) liabVal.textContent = formatINR(liabilities);

  // Working years left till 60
  const workingYears = Math.max(5, 60 - age);
  // Rule of thumb: Human Life Value = (Income * 15 to 20) + Liabilities - Liquid assets
  const multiplier = age < 35 ? 20 : age < 45 ? 15 : 10;
  const recommendedCover = (annualIncome * multiplier) + liabilities;

  const coverEl = document.getElementById("hlv-out-cover");
  const termPremApproxEl = document.getElementById("hlv-out-premium");

  if (coverEl) coverEl.textContent = formatINR(recommendedCover);
  
  // Approximate Jeevan Amar / Tech Term pure term insurance cost per year
  const approxTermRatePerThousand = age < 30 ? 1.2 : age < 40 ? 1.9 : 3.8;
  const approxAnnualTermPrem = Math.round((recommendedCover / 1000) * approxTermRatePerThousand * 1.18);
  if (termPremApproxEl) termPremApproxEl.textContent = "मात्र " + formatINR(Math.round(approxAnnualTermPrem / 12)) + " / माह (अनुमानित)";

  const quoteBtn = document.getElementById("hlv-whatsapp-btn");
  if (quoteBtn && typeof AGENT_CONFIG !== 'undefined') {
    const msg = `नमस्ते, मैंने एचएलवी कैलकुलेटर से अपनी जीवन सुरक्षा कवर की गणना की है:\n- वार्षिक आय: ${formatINR(annualIncome)}\n- अनुशंसित टर्म कवर: ${formatINR(recommendedCover)}\n\nकृपया मुझे 'एलआईसी जीवन अमर (टर्म प्लान)' का सबसे किफायती कोटेशन उपलब्ध कराएं।`;
    quoteBtn.setAttribute("href", `https://wa.me/${AGENT_CONFIG.rawWhatsapp}?text=${encodeURIComponent(msg)}`);
  }
}

// Initialise listeners on DOM Ready
document.addEventListener("DOMContentLoaded", () => {
  // Jeevan Labh inputs
  ["jl-age", "jl-term", "jl-sum"].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.addEventListener("input", calculateJeevanLabh);
  });
  calculateJeevanLabh();

  // Child inputs
  ["child-age", "goal-age", "cost-today", "inflation-rate"].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.addEventListener("input", calculateChildEducation);
  });
  calculateChildEducation();

  // Retirement inputs
  ["retire-current-age", "retire-target-age", "retire-desired-pension"].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.addEventListener("input", calculateRetirement);
  });
  calculateRetirement();

  // HLV inputs
  ["hlv-annual-income", "hlv-age", "hlv-liabilities"].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.addEventListener("input", calculateHLV);
  });
  calculateHLV();
});
