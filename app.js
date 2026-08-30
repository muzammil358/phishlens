const input = document.querySelector("#scan-input");
const label = document.querySelector("#scan-label");
const tabs = [...document.querySelectorAll(".mode-tab")];
const analyzeButton = document.querySelector("#analyze-button");
const sampleButton = document.querySelector("#sample-button");
const clearButton = document.querySelector("#clear-button");
const copyReportButton = document.querySelector("#copy-report");
const exportReportButton = document.querySelector("#export-report");
const sampleSelect = document.querySelector("#sample-select");
const sensitivity = document.querySelector("#sensitivity");
const sensitivityValue = document.querySelector("#sensitivity-value");
const autoScan = document.querySelector("#auto-scan");
const brandWatch = document.querySelector("#brand-watch");
const strictTld = document.querySelector("#strict-tld");
const shortenerWatch = document.querySelector("#shortener-watch");
const signalStrip = document.querySelector("#signal-strip");
const scoreRing = document.querySelector("#score-ring");
const scoreValue = document.querySelector("#score-value");
const riskBadge = document.querySelector("#risk-badge");
const riskTitle = document.querySelector("#risk-title");
const riskSummary = document.querySelector("#risk-summary");
const confidenceValue = document.querySelector("#confidence-value");
const meterFill = document.querySelector("#meter-fill");
const warningPreview = document.querySelector("#warning-preview");
const previewHost = document.querySelector("#preview-host");
const previewTitle = document.querySelector("#preview-title");
const previewSummary = document.querySelector("#preview-summary");
const detailHost = document.querySelector("#detail-host");
const detailProtocol = document.querySelector("#detail-protocol");
const detailLinks = document.querySelector("#detail-links");
const detailTopSignal = document.querySelector("#detail-top-signal");
const detectedLinks = document.querySelector("#detected-links");
const signalsList = document.querySelector("#signals-list");
const actionsList = document.querySelector("#actions-list");
const totalScans = document.querySelector("#total-scans");
const highRiskCount = document.querySelector("#high-risk-count");
const averageRisk = document.querySelector("#average-risk");
const commonSignal = document.querySelector("#common-signal");
const lastScan = document.querySelector("#last-scan");
const historyList = document.querySelector("#history-list");
const resetDashboard = document.querySelector("#reset-dashboard");
const exportHistoryButton = document.querySelector("#export-history");
const filterButtons = [...document.querySelectorAll(".filter-tab")];
const mixLow = document.querySelector("#mix-low");
const mixMedium = document.querySelector("#mix-medium");
const mixHigh = document.querySelector("#mix-high");
const playbookList = document.querySelector("#playbook-list");
const playbookProgress = document.querySelector("#playbook-progress");
const reportNoteText = document.querySelector("#report-note-text");
const copyNoteButton = document.querySelector("#copy-note");
const quizScore = document.querySelector("#quiz-score");
const quizStreak = document.querySelector("#quiz-streak");
const quizProgressFill = document.querySelector("#quiz-progress-fill");
const scenarioLabel = document.querySelector("#scenario-label");
const quizQuestion = document.querySelector("#quiz-question");
const answerGrid = document.querySelector("#answer-grid");
const quizFeedback = document.querySelector("#quiz-feedback");
const nextQuestion = document.querySelector("#next-question");
const resetQuiz = document.querySelector("#reset-quiz");
const themeToggle = document.querySelector("#theme-toggle");
const toast = document.querySelector("#toast");

const historyStorageKey = "phishlens-history-v2";
const playbookStorageKey = "phishlens-playbook-v1";
const themeStorageKey = "phishlens-theme-v1";

const sampleLibrary = {
  credential: {
    mode: "url",
    label: "Credential phish",
    text: "https://secure-paypa1-login.com.verify-user-alert.ru/account/confirm?session=winner"
  },
  bank: {
    mode: "message",
    label: "Banking SMS",
    text:
      "URGENT: Your bank account will be suspended today. Verify your password and OTP now at http://secure-bank-login-alert.com/recover to avoid a fee."
  },
  invoice: {
    mode: "message",
    label: "Invoice malware",
    text:
      "Final notice: download the attached invoice.zip and enable macros to view your refund statement. Payment will be delayed if you do not act now."
  },
  shortener: {
    mode: "message",
    label: "Shortened link",
    text:
      "Your package delivery failed. Reschedule immediately at https://bit.ly/claim-delivery-slot and confirm your account details."
  },
  clean: {
    mode: "url",
    label: "Clean reference",
    text: "https://www.microsoft.com/security/blog/"
  }
};

const sensitivityLabels = ["Relaxed", "Balanced", "Strict"];
const riskyTlds = ["ru", "tk", "top", "xyz", "click", "zip", "country", "work", "quest", "mom"];
const brandTargets = [
  "paypal",
  "google",
  "microsoft",
  "apple",
  "amazon",
  "netflix",
  "instagram",
  "facebook",
  "whatsapp",
  "telegram",
  "discord",
  "steam",
  "dropbox",
  "onedrive",
  "icloud",
  "adobe",
  "coinbase",
  "binance",
  "metamask",
  "dhl",
  "fedex",
  "ups",
  "usps",
  "bankofamerica",
  "chase",
  "wellsfargo",
  "citibank",
  "capitalone",
  "americanexpress",
  "amex",
  "sbi",
  "hdfc",
  "icici",
  "axisbank",
  "kotak",
  "airtel",
  "jio"
];
const knownBrandDomains = {
  paypal: ["paypal.com", "paypalobjects.com"],
  google: ["google.com", "accounts.google.com", "gmail.com"],
  microsoft: ["microsoft.com", "live.com", "office.com", "outlook.com", "microsoftonline.com", "sharepoint.com"],
  apple: ["apple.com", "icloud.com"],
  amazon: ["amazon.com", "amazon.in"],
  netflix: ["netflix.com"],
  instagram: ["instagram.com"],
  facebook: ["facebook.com", "fb.com"],
  whatsapp: ["whatsapp.com"],
  telegram: ["telegram.org", "t.me"],
  discord: ["discord.com", "discord.gg"],
  steam: ["steampowered.com", "steamcommunity.com"],
  dropbox: ["dropbox.com"],
  onedrive: ["onedrive.live.com", "microsoft.com", "live.com"],
  icloud: ["icloud.com", "apple.com"],
  adobe: ["adobe.com"],
  coinbase: ["coinbase.com"],
  binance: ["binance.com"],
  metamask: ["metamask.io", "consensys.net"],
  dhl: ["dhl.com", "dhl.de"],
  fedex: ["fedex.com"],
  ups: ["ups.com"],
  usps: ["usps.com"],
  bankofamerica: ["bankofamerica.com"],
  chase: ["chase.com", "jpmorgan.com"],
  wellsfargo: ["wellsfargo.com"],
  citibank: ["citibank.com", "citi.com"],
  capitalone: ["capitalone.com"],
  americanexpress: ["americanexpress.com", "amex.com"],
  amex: ["americanexpress.com", "amex.com"],
  sbi: ["sbi.co.in", "onlinesbi.sbi"],
  hdfc: ["hdfcbank.com"],
  icici: ["icicibank.com"],
  axisbank: ["axisbank.com"],
  kotak: ["kotak.com", "kotakbank.com"],
  airtel: ["airtel.in"],
  jio: ["jio.com"]
};

let mode = "url";
let history = loadHistory();
let currentFilter = "all";
let currentResult;
let scanTimer;
let quizIndex = 0;
let quizCorrect = 0;
let quizAnswered = 0;
let quizCurrentAnswered = false;
let quizCurrentCorrect = false;
let quizStreakCount = 0;

const quiz = [
  {
    question:
      "A message says your cloud storage will be deleted unless you sign in from a shortened link. What is the strongest warning sign?",
    answers: [
      "The message creates urgent pressure",
      "The message mentions cloud storage",
      "The sentence is short",
      "The sender uses a greeting"
    ],
    correct: 0,
    feedback:
      "Urgency is a common phishing lever, especially when paired with a link that hides the real destination."
  },
  {
    question: "Which URL is most likely trying to imitate a trusted payment brand?",
    answers: [
      "https://paypal.com/security",
      "https://help.paypal.com/login",
      "https://paypa1-secure-login.ru/verify",
      "https://status.paypal.com"
    ],
    correct: 2,
    feedback:
      "The digit 1 replaces the letter l, and the domain does not belong to the real brand."
  },
  {
    question: "An email asks for your one-time password after you already signed in. What should you do?",
    answers: [
      "Send the code only if the logo looks real",
      "Open the link in a private browser",
      "Share the code, then change your password",
      "Do not share it and go to the official site directly"
    ],
    correct: 3,
    feedback:
      "Passwords, OTPs, and recovery codes should never be entered through links from unexpected messages."
  },
  {
    question:
      "A supplier invoice arrives as a ZIP file and says to enable macros. What is the safest conclusion?",
    answers: [
      "It is probably a compressed receipt",
      "It may be a malware delivery attempt",
      "Macros are required for all invoices",
      "ZIP files are always blocked by email"
    ],
    correct: 1,
    feedback:
      "Unexpected archives, macros, and invoice pressure are a classic malware delivery pattern."
  },
  {
    question: "Which detail should you verify before trusting a branded login page?",
    answers: [
      "The page color palette",
      "The exact domain in the address bar",
      "Whether the message has your name",
      "Whether the button looks official"
    ],
    correct: 1,
    feedback:
      "Attackers can copy logos and layout, but the registrable domain is harder to fake cleanly."
  }
];

function getOptions() {
  return {
    sensitivity: Number(sensitivity.value),
    brandWatch: brandWatch.checked,
    strictTld: strictTld.checked,
    shortenerWatch: shortenerWatch.checked
  };
}

function analyze(value, currentMode, options = getOptions()) {
  const text = value.trim();
  const lower = text.toLowerCase();
  const signals = [];
  const actions = [];
  let score = 0;

  const addSignal = (key, textValue, severity, weight) => {
    signals.push({ key, text: textValue, severity, weight });
    score += weight;
  };

  if (!text) {
    return {
      score: 0,
      confidence: 0,
      level: "low",
      title: "Nothing to scan yet",
      summary: "Add a URL or message to generate a risk profile.",
      signals: [{ text: "No input was provided.", severity: "low", key: "No input", weight: 0 }],
      actions: ["Load a scenario or scan a real sample."],
      evidence: [],
      details: buildDetails("", [], text, currentMode),
      reportId: makeReportId()
    };
  }

  const urls = extractUrls(text);
  const targetUrl = currentMode === "url" ? normalizeUrl(text) : urls[0];
  const host = targetUrl ? getHost(targetUrl) : "";
  const details = buildDetails(targetUrl, urls, text, currentMode);
  const textTokens = tokenizeSignalText(text);
  const urlSignalText = buildUrlSignalText(targetUrl);
  const urlTokens = tokenizeSignalText(urlSignalText);

  const brandAnalysis = host ? findBrandSignals(host) : emptyBrandAnalysis();
  const knownLegitBrandHost = host ? brandAnalysis.knownLegit || isKnownLegitHost(host) : false;
  const suspiciousHostStructure =
    brandAnalysis.looksSpoofed ||
    brandAnalysis.lookalike ||
    /xn--/.test(host) ||
    (host.match(/\./g) || []).length >= 3 ||
    (host.match(/-/g) || []).length >= 2 ||
    riskyTlds.includes(details.tld);

  const urgentWords = [
    "urgent",
    "immediately",
    "today",
    "suspended",
    "locked",
    "limited",
    "final notice",
    "act now",
    "verify now",
    "deleted",
    "action required"
  ];
  const credentialWords = [
    "password",
    "otp",
    "one-time",
    "recovery code",
    "login",
    "signin",
    "sign in",
    "verify",
    "account",
    "credentials",
    "reset",
    "recover",
    "auth"
  ];
  const moneyWords = ["payment", "invoice", "refund", "prize", "winner", "fee", "bank", "bonus"];
  const urlUrgencyWords = [
    "confirm",
    "update",
    "review",
    "claim",
    "unlock",
    "suspended",
    "limited",
    "secure",
    "validate",
    "delivery",
    "tracking"
  ];
  const urlCredentialWords = [
    "login",
    "signin",
    "verify",
    "account",
    "secure",
    "confirm",
    "auth",
    "password",
    "otp",
    "reset",
    "recover",
    "wallet",
    "billing",
    "session"
  ];

  const urgentHits = countHits(text, urgentWords, textTokens);
  if (urgentHits > 0) {
    addSignal(
      "Urgency",
      "Uses urgent or threatening language to rush a decision.",
      "high",
      18 + Math.min(urgentHits * 4, 14)
    );
  }

  const urlUrgencyHits = countHits(urlSignalText, urlUrgencyWords, urlTokens);
  if (targetUrl && urlUrgencyHits > 0 && (!knownLegitBrandHost || suspiciousHostStructure)) {
    addSignal(
      "URL pressure",
      "The URL path and parameters use action-bait words such as confirm, secure, update, or claim.",
      "medium",
      10 + Math.min(urlUrgencyHits * 2, 6)
    );
  }

  const credentialHits = countHits(text, credentialWords, textTokens);
  const urlCredentialHits = countHits(urlSignalText, urlCredentialWords, urlTokens);
  if (
    credentialHits > 1 ||
    (targetUrl &&
      urlCredentialHits > 0 &&
      (!knownLegitBrandHost || suspiciousHostStructure || urlCredentialHits > 1))
  ) {
    addSignal(
      "Credential ask",
      targetUrl && urlCredentialHits > 0
        ? "The URL itself contains login, verification, account, password, or session bait terms."
        : "Asks for login, verification, password, OTP, or account recovery action.",
      "high",
      targetUrl && urlCredentialHits > 0 ? 16 + Math.min(urlCredentialHits * 2, 8) : 18
    );
  }

  if (countHits(text, moneyWords, textTokens) > 0) {
    addSignal("Money lure", "Mentions money, banking, prizes, payments, or fees.", "medium", 10);
  }

  if (urls.length > 0 && currentMode === "message") {
    addSignal("Linked message", "Includes a link inside an unsolicited message.", "medium", 8);
  }

  if (host) {
    if (options.brandWatch && (brandAnalysis.looksSpoofed || brandAnalysis.lookalike)) {
      addSignal(
        "Brand spoofing",
        brandAnalysis.brand
          ? `Possible ${brandAnalysis.brand} spoofing in the domain: ${host}`
          : `Possible brand spoofing in the domain: ${host}`,
        "high",
        brandAnalysis.lookalike ? 26 : 24
      );
    }

    if (/[0-9]{1,3}(\.[0-9]{1,3}){3}/.test(host)) {
      addSignal("IP address", "Uses an IP address instead of a recognizable domain.", "high", 20);
    }

    if (host.includes("@")) {
      addSignal("Hidden destination", "Contains an @ symbol that can hide the true destination.", "high", 18);
    }

    if ((host.match(/-/g) || []).length >= 2) {
      addSignal("Hyphenated domain", "Domain uses multiple hyphens, a common lookalike trick.", "medium", 12);
    }

    if (host.length > 34) {
      addSignal("Long domain", "Domain is unusually long and harder to inspect quickly.", "medium", 10);
    }

    if (/\bxn--/.test(host)) {
      addSignal("Punycode domain", "Domain uses punycode, which can hide lookalike characters.", "high", 16);
    }

    if (options.strictTld && riskyTlds.includes(details.tld)) {
      addSignal("Risky extension", "Domain ends with a higher-risk or commonly abused extension.", "medium", 12);
    }

    if ((host.match(/\./g) || []).length >= 3) {
      addSignal("Subdomain layering", "Domain uses many subdomains to look more convincing.", "medium", 9);
    }

    if (details.pathDepth >= 4) {
      addSignal("Deep path", "URL has a deep path that can hide the real destination context.", "low", 5);
    }
  }

  if (/http:\/\//i.test(text)) {
    addSignal("Plain HTTP", "Uses plain HTTP, which does not protect the connection.", "low", 3);
  }

  const shortLinkHit = options.shortenerWatch && hasShortenedLink(text);
  if (shortLinkHit) {
    addSignal("Short link", "Uses a shortened link that hides the final destination.", "medium", 12);
  }

  if (shortLinkHit && (urlUrgencyHits > 0 || urlCredentialHits > 0)) {
    addSignal(
      "Obfuscated lure",
      "Shortened link is combined with account, delivery, claim, or verification bait in the URL.",
      "medium",
      10
    );
  }

  if (/attachment|download|enable macros|invoice\.zip|\.exe|\.scr|\.bat/i.test(text)) {
    addSignal("Malware lure", "Mentions attachments, downloads, macros, or executable files.", "high", 16);
  }

  if (/[A-Z]{8,}/.test(text) || (text.match(/!/g) || []).length >= 2) {
    addSignal("Pressure style", "Uses shouting or repeated punctuation for pressure.", "low", 6);
  }

  if (signals.length === 0) {
    signals.push({
      text: "No major phishing signal was detected by this ruleset.",
      severity: "low",
      key: "No strong signal",
      weight: 0
    });
    actions.push("Still verify the sender and destination before entering sensitive information.");
  }

  const sensitivityMultiplier = options.sensitivity === 0 ? 0.86 : options.sensitivity === 2 ? 1.14 : 1;
  const finalScore = Math.max(0, Math.min(100, Math.round(score * sensitivityMultiplier)));
  const level = finalScore >= 70 ? "high" : finalScore >= 35 ? "medium" : "low";
  const confidence = Math.max(0, Math.min(98, Math.round(42 + signals.length * 8 + Math.abs(finalScore - 50) * 0.42)));

  if (level === "high") {
    actions.push("Do not click the link or submit credentials.");
    actions.push("Visit the official website by typing the address yourself.");
    actions.push("Report the message with the copied PhishLens evidence.");
  } else if (level === "medium") {
    actions.push("Verify through an official channel before taking action.");
    actions.push("Inspect the exact domain and destination before opening.");
    actions.push("Do not share passwords, OTPs, or payment details.");
  } else {
    actions.push("Open links only if you expected the message and trust the sender.");
    actions.push("Use bookmarks or official apps for account actions.");
  }

  return {
    score: finalScore,
    confidence,
    level,
    title:
      level === "high"
        ? "Likely phishing attempt"
        : level === "medium"
          ? "Suspicious, needs verification"
          : "Low obvious phishing signal",
    summary:
      level === "high"
        ? "Multiple warning signs line up with phishing or malware delivery behavior."
        : level === "medium"
          ? "Some signals look risky, so the source should be verified before action."
          : "The scan did not find strong warning signs, but safe browsing habits still apply.",
    signals,
    actions,
    evidence: buildEvidence(urls, targetUrl, signals, details),
    details,
    reportId: makeReportId()
  };
}

function buildDetails(targetUrl, urls, text, currentMode) {
  const host = targetUrl ? getHost(targetUrl) : "";
  let protocol = "None";
  let pathDepth = 0;
  let tld = "";

  try {
    if (targetUrl) {
      const parsed = new URL(targetUrl);
      protocol = parsed.protocol.replace(":", "").toUpperCase();
      pathDepth = parsed.pathname.split("/").filter(Boolean).length;
      tld = parsed.hostname.split(".").pop() || "";
    }
  } catch {
    protocol = "Invalid URL";
  }

  return {
    host: host || "No host detected",
    protocol,
    linkCount: currentMode === "url" && targetUrl ? 1 : urls.length,
    pathDepth,
    tld,
    length: text.length
  };
}

function buildEvidence(urls, targetUrl, signals, details) {
  const items = [];
  const uniqueUrls = [...new Set(targetUrl ? [targetUrl, ...urls] : urls)];

  uniqueUrls.forEach((url) => {
    items.push({
      label: url,
      severity: details.protocol === "HTTP" ? "medium" : "low"
    });
  });

  signals.slice(0, 5).forEach((signal) => {
    if (signal.key !== "No strong signal") {
      items.push({
        label: `${signal.key}: ${signal.weight} risk points`,
        severity: signal.severity
      });
    }
  });

  if (items.length === 0) {
    items.push({ label: "No links or weighted signals detected.", severity: "low" });
  }

  return items;
}

function renderResult(result, shouldRecord = true) {
  currentResult = result;
  scoreValue.textContent = result.score;
  scoreRing.style.setProperty("--score", result.score / 100);
  scoreRing.className = `score-ring ${result.level}`;
  riskBadge.className = `risk-badge ${result.level}`;
  riskBadge.textContent =
    result.level === "high" ? "High risk" : result.level === "medium" ? "Medium risk" : "Low risk";
  riskTitle.textContent = result.title;
  riskSummary.textContent = result.summary;
  confidenceValue.textContent = `${result.confidence}%`;
  meterFill.style.width = `${result.score}%`;

  warningPreview.className = `warning-preview ${result.level}`;
  previewHost.textContent = result.details.host;
  previewTitle.textContent =
    result.level === "high"
      ? "Block and report"
      : result.level === "medium"
        ? "Verify before opening"
        : "Proceed with care";
  previewSummary.textContent =
    result.level === "high"
      ? "Credentials, spoofing, or malware signals make this unsafe for users."
      : result.level === "medium"
        ? "The destination needs manual verification before anyone takes action."
        : "No strong signal was detected, but the sender and domain should still be checked.";

  detailHost.textContent = result.details.host;
  detailProtocol.textContent = result.details.protocol;
  detailLinks.textContent = result.details.linkCount;
  detailTopSignal.textContent = result.signals[0]?.key || "None";

  renderList(signalsList, result.signals, (signal) => signal.text, true);
  renderList(actionsList, result.actions, (action) => action, false);
  renderList(detectedLinks, result.evidence, (item) => item.label, true);
  renderActiveDetectors();
  renderReportNote();

  if (shouldRecord && input.value.trim()) {
    addHistory(result);
  }
}

function renderList(list, items, getText, includeSeverity) {
  list.innerHTML = "";
  items.forEach((item) => {
    const row = document.createElement("li");
    if (includeSeverity) {
      row.className = item.severity || "low";
    }
    row.textContent = getText(item);
    list.appendChild(row);
  });
}

function addHistory(result) {
  const mainSignal = result.signals[0]?.key || result.signals[0]?.text || "Scan";
  const preview = input.value.trim().replace(/\s+/g, " ").slice(0, 96);
  history.unshift({
    id: result.reportId,
    score: result.score,
    confidence: result.confidence,
    level: result.level,
    signal: mainSignal,
    preview,
    mode,
    host: result.details.host,
    signals: result.signals.map((signal) => signal.key).slice(0, 5),
    time: new Date().toISOString()
  });
  history = history.slice(0, 12);
  saveHistory(history);
  renderDashboard();
}

function renderDashboard() {
  const filtered = currentFilter === "all" ? history : history.filter((item) => item.level === currentFilter);
  const average = history.length
    ? Math.round(history.reduce((total, item) => total + Number(item.score || 0), 0) / history.length)
    : 0;

  totalScans.textContent = history.length;
  highRiskCount.textContent = history.filter((item) => item.level === "high").length;
  averageRisk.textContent = average;
  commonSignal.textContent = getCommonSignal(history);
  lastScan.textContent = history[0] ? `${history[0].score}/100` : "Ready";
  renderMixBar();

  historyList.innerHTML = "";
  if (filtered.length === 0) {
    const empty = document.createElement("div");
    empty.className = "history-item";
    empty.innerHTML = '<span class="history-dot"></span><strong>No scans in this view</strong><span>Run the analyzer</span>';
    historyList.appendChild(empty);
    return;
  }

  filtered.forEach((item) => {
    const row = document.createElement("article");
    row.className = "history-item";
    const time = new Date(item.time).toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit"
    });
    row.innerHTML = `
      <span class="history-dot ${item.level}"></span>
      <div>
        <strong>${escapeHtml(item.signal)}</strong>
        <span>${escapeHtml(item.preview)}</span>
      </div>
      <span>${item.score}/100 at ${time}</span>
    `;
    historyList.appendChild(row);
  });
}

function renderMixBar() {
  const total = history.length || 1;
  const lows = history.filter((item) => item.level === "low").length;
  const mediums = history.filter((item) => item.level === "medium").length;
  const highs = history.filter((item) => item.level === "high").length;
  mixLow.style.width = `${(lows / total) * 100}%`;
  mixMedium.style.width = `${(mediums / total) * 100}%`;
  mixHigh.style.width = `${(highs / total) * 100}%`;
}

function renderActiveDetectors() {
  const detectors = ["domain", "urgency", "credentials"];
  if (brandWatch.checked) detectors.push("brand watch");
  if (strictTld.checked) detectors.push("strict TLD");
  if (shortenerWatch.checked) detectors.push("short links");
  detectors.push(sensitivityLabels[Number(sensitivity.value)].toLowerCase());
  signalStrip.innerHTML = "";
  detectors.forEach((detector) => {
    const item = document.createElement("span");
    item.textContent = detector;
    signalStrip.appendChild(item);
  });
}

function renderReportNote() {
  if (!currentResult) return;
  const topSignal = currentResult.signals[0]?.key || "No strong signal";
  reportNoteText.textContent = `PhishLens marked this ${mode} as ${currentResult.level} risk (${currentResult.score}/100, ${currentResult.confidence}% confidence). Top signal: ${topSignal}. Host: ${currentResult.details.host}.`;
}

function renderQuiz() {
  const item = quiz[quizIndex];
  scenarioLabel.textContent = `Scenario ${quizIndex + 1} of ${quiz.length}`;
  quizQuestion.textContent = item.question;
  quizScore.textContent = `${quizCorrect} / ${quizAnswered}`;
  quizStreak.textContent = `Streak ${quizStreakCount}`;
  quizFeedback.textContent = "";
  quizCurrentAnswered = false;
  quizCurrentCorrect = false;
  nextQuestion.disabled = true;
  quizProgressFill.style.width = `${(quizAnswered / quiz.length) * 100}%`;
  answerGrid.innerHTML = "";

  item.answers.forEach((answer, index) => {
    const button = document.createElement("button");
    button.className = "answer-button";
    button.type = "button";
    button.textContent = answer;
    button.addEventListener("click", () => handleAnswer(index));
    answerGrid.appendChild(button);
  });
}

function handleAnswer(index) {
  if (quizCurrentAnswered) return;
  const item = quiz[quizIndex];
  const buttons = [...answerGrid.querySelectorAll("button")];
  buttons.forEach((button) => {
    button.disabled = true;
  });

  quizCurrentAnswered = true;
  quizCurrentCorrect = index === item.correct;
  quizAnswered += 1;
  if (quizCurrentCorrect) {
    quizCorrect += 1;
    quizStreakCount += 1;
  } else {
    quizStreakCount = 0;
  }

  buttons[item.correct].classList.add("correct");
  if (!quizCurrentCorrect) {
    buttons[index].classList.add("wrong");
  }

  quizFeedback.textContent = item.feedback;
  quizScore.textContent = `${quizCorrect} / ${quizAnswered}`;
  quizStreak.textContent = `Streak ${quizStreakCount}`;
  quizProgressFill.style.width = `${(Math.min(quizAnswered, quiz.length) / quiz.length) * 100}%`;
  nextQuestion.disabled = false;
}

function renderPlaybookProgress() {
  const checks = [...playbookList.querySelectorAll("input")];
  const done = checks.filter((item) => item.checked).length;
  playbookProgress.textContent = `${done} / ${checks.length}`;
  savePlaybook(checks.map((item) => item.checked));
}

function loadScenario(key = sampleSelect.value) {
  const sample = sampleLibrary[key] || sampleLibrary.credential;
  setMode(sample.mode);
  sampleSelect.value = key;
  input.value = sample.text;
  document.querySelector("#input-hint").textContent = `${sample.label} sample loaded.`;
  renderResult(analyze(input.value, mode), false);
}

function setMode(nextMode) {
  mode = nextMode;
  tabs.forEach((candidate) => {
    const isActive = candidate.dataset.mode === mode;
    candidate.classList.toggle("is-active", isActive);
    candidate.setAttribute("aria-selected", String(isActive));
  });
  label.textContent = mode === "url" ? "Suspicious URL" : "Suspicious email or SMS";
}

function scheduleLiveScan() {
  clearTimeout(scanTimer);
  scanTimer = setTimeout(() => {
    renderResult(analyze(input.value, mode), false);
  }, 220);
}

function extractUrls(text) {
  const matches = text.match(/https?:\/\/[^\s<>"']+/gi) || [];
  return matches.map((url) => url.replace(/[),.;]+$/, ""));
}

function normalizeUrl(value) {
  const clean = value.trim().split(/\s+/)[0];
  if (!clean) return "";
  return /^https?:\/\//i.test(clean) ? clean : `https://${clean}`;
}

function getHost(url) {
  try {
    return new URL(url).hostname.toLowerCase();
  } catch {
    return "";
  }
}

function buildUrlSignalText(url) {
  if (!url) return "";
  try {
    const parsed = new URL(url);
    const pieces = [
      parsed.hostname,
      parsed.pathname,
      parsed.search,
      parsed.hash,
      decodeURIComponentSafe(parsed.pathname),
      decodeURIComponentSafe(parsed.search),
      decodeURIComponentSafe(parsed.hash)
    ];
    return normalizeSignalText(pieces.join(" "));
  } catch {
    return normalizeSignalText(url);
  }
}

function normalizeSignalText(text) {
  return decodeURIComponentSafe(String(text || "")).toLowerCase();
}

function tokenizeSignalText(text) {
  return normalizeSignalText(text).match(/[a-z0-9]+/g) || [];
}

function decodeURIComponentSafe(value) {
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
}

function countHits(text, words, tokens = tokenizeSignalText(text)) {
  const normalizedText = normalizeSignalText(text);
  return words.reduce((count, word) => {
    const normalizedWord = normalizeSignalText(word);
    if (normalizedWord.includes(" ")) {
      return count + (normalizedText.includes(normalizedWord) ? 1 : 0);
    }
    return count + (tokens.includes(normalizedWord) ? 1 : 0);
  }, 0);
}

function hasShortenedLink(text) {
  return /\b(?:bit\.ly|tinyurl|t\.co|is\.gd|cutt\.ly|rebrand\.ly|lnkd\.in)\b/i.test(text);
}

function emptyBrandAnalysis() {
  return {
    brand: "",
    knownLegit: false,
    looksSpoofed: false,
    lookalike: false
  };
}

function findBrandSignals(host) {
  const labels = host.split(".").filter(Boolean);
  for (const brand of brandTargets) {
    const knownLegit = isKnownBrandDomain(host, brand);
    const labelContainsBrand = labels.some((label) => {
      const lowerLabel = label.toLowerCase();
      const cleaned = normalizeLeet(lowerLabel.replace(/[^a-z0-9]/gi, ""));
      const parts = lowerLabel
        .split("-")
        .map((part) => normalizeLeet(part.replace(/[^a-z0-9]/gi, "")))
        .filter(Boolean);

      if (brand.length <= 3) {
        return parts.includes(brand);
      }

      return cleaned.includes(brand) || parts.includes(brand);
    });
    const closeToBrand = labels.some((label) => {
      const cleaned = normalizeLeet(label.replace(/[^a-z0-9]/gi, "").toLowerCase());
      if (brand.length <= 3 || !cleaned || cleaned.length < Math.max(brand.length - 1, 4)) return false;
      const distance = levenshteinDistance(cleaned, brand);
      return distance > 0 && distance <= 1;
    });

    if (labelContainsBrand || closeToBrand) {
      return {
        brand,
        knownLegit,
        looksSpoofed: !knownLegit && labelContainsBrand,
        lookalike: !knownLegit && closeToBrand
      };
    }
  }
  return emptyBrandAnalysis();
}

function normalizeLeet(value) {
  return value
    .replace(/0/g, "o")
    .replace(/1/g, "l")
    .replace(/3/g, "e")
    .replace(/4/g, "a")
    .replace(/5/g, "s")
    .replace(/7/g, "t")
    .replace(/8/g, "b");
}

function levenshteinDistance(left, right) {
  const rows = left.length + 1;
  const cols = right.length + 1;
  const matrix = Array.from({ length: rows }, () => Array(cols).fill(0));

  for (let row = 0; row < rows; row += 1) matrix[row][0] = row;
  for (let col = 0; col < cols; col += 1) matrix[0][col] = col;

  for (let row = 1; row < rows; row += 1) {
    for (let col = 1; col < cols; col += 1) {
      const cost = left[row - 1] === right[col - 1] ? 0 : 1;
      matrix[row][col] = Math.min(
        matrix[row - 1][col] + 1,
        matrix[row][col - 1] + 1,
        matrix[row - 1][col - 1] + cost
      );
    }
  }

  return matrix[rows - 1][cols - 1];
}

function isKnownBrandDomain(host, brand) {
  return (knownBrandDomains[brand] || []).some((domain) => host === domain || host.endsWith(`.${domain}`));
}

function isKnownLegitHost(host) {
  return Object.values(knownBrandDomains)
    .flat()
    .some((domain) => host === domain || host.endsWith(`.${domain}`));
}

function getCommonSignal(items) {
  if (items.length === 0) return "None yet";
  const counts = items.reduce((map, item) => {
    map[item.signal] = (map[item.signal] || 0) + 1;
    return map;
  }, {});
  return Object.entries(counts).sort((a, b) => b[1] - a[1])[0][0];
}

function makeReport() {
  if (!currentResult) return "";
  const lines = [
    "PhishLens report",
    `Report ID: ${currentResult.reportId}`,
    `Mode: ${mode}`,
    `Risk: ${currentResult.level} (${currentResult.score}/100)`,
    `Confidence: ${currentResult.confidence}%`,
    `Host: ${currentResult.details.host}`,
    `Protocol: ${currentResult.details.protocol}`,
    "",
    "Warning signs:",
    ...currentResult.signals.map((signal) => `- ${signal.key}: ${signal.text}`),
    "",
    "Recommended actions:",
    ...currentResult.actions.map((action) => `- ${action}`)
  ];
  return lines.join("\n");
}

function exportReport() {
  if (!currentResult) return;
  downloadFile(
    `phishlens-report-${currentResult.reportId}.json`,
    JSON.stringify(
      {
        reportId: currentResult.reportId,
        mode,
        input: input.value,
        result: currentResult
      },
      null,
      2
    ),
    "application/json"
  );
  showToast("JSON report exported.");
}

function exportHistory() {
  const rows = [
    ["time", "mode", "level", "score", "confidence", "host", "signal", "preview"],
    ...history.map((item) => [
      item.time,
      item.mode,
      item.level,
      item.score,
      item.confidence || "",
      item.host || "",
      item.signal,
      item.preview
    ])
  ];
  const csv = rows.map((row) => row.map(csvCell).join(",")).join("\n");
  downloadFile("phishlens-history.csv", csv, "text/csv");
  showToast("Dashboard CSV exported.");
}

function csvCell(value) {
  return `"${String(value ?? "").replace(/"/g, '""')}"`;
}

function downloadFile(filename, content, type) {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

async function copyText(text, successMessage) {
  let copied = false;
  try {
    await navigator.clipboard.writeText(text);
    copied = true;
  } catch {
    const helper = document.createElement("textarea");
    helper.value = text;
    helper.setAttribute("readonly", "");
    helper.style.position = "fixed";
    helper.style.opacity = "0";
    document.body.appendChild(helper);
    helper.select();
    copied = document.execCommand("copy");
    helper.remove();
  }

  showToast(copied ? successMessage : "Copy was blocked by the browser.");
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove("show"), 2200);
}

function loadHistory() {
  try {
    return JSON.parse(localStorage.getItem(historyStorageKey)) || [];
  } catch {
    return [];
  }
}

function saveHistory(items) {
  try {
    localStorage.setItem(historyStorageKey, JSON.stringify(items));
  } catch {
    // The app still works if storage is disabled; only the local dashboard is temporary.
  }
}

function clearHistory() {
  try {
    localStorage.removeItem(historyStorageKey);
  } catch {
    // Ignore storage failures in private or restricted browsing contexts.
  }
}

function loadPlaybook() {
  try {
    return JSON.parse(localStorage.getItem(playbookStorageKey)) || [];
  } catch {
    return [];
  }
}

function savePlaybook(items) {
  try {
    localStorage.setItem(playbookStorageKey, JSON.stringify(items));
  } catch {
    // Checklist persistence is optional.
  }
}

function makeReportId() {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => {
    const map = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;"
    };
    return map[char];
  });
}

function applyStoredTheme() {
  try {
    if (localStorage.getItem(themeStorageKey) === "dark") {
      document.body.classList.add("dark");
    }
  } catch {
    // Theme storage is optional.
  }
}

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    setMode(tab.dataset.mode);
    const matching = Object.entries(sampleLibrary).find(([, sample]) => sample.mode === mode);
    loadScenario(matching?.[0] || "credential");
    input.focus();
  });
});

sampleSelect.addEventListener("change", () => loadScenario(sampleSelect.value));

sampleButton.addEventListener("click", () => {
  loadScenario(sampleSelect.value);
  input.focus();
});

sensitivity.addEventListener("input", () => {
  sensitivityValue.textContent = sensitivityLabels[Number(sensitivity.value)];
  renderResult(analyze(input.value, mode), false);
});

[brandWatch, strictTld, shortenerWatch].forEach((control) => {
  control.addEventListener("change", () => renderResult(analyze(input.value, mode), false));
});

autoScan.addEventListener("change", () => {
  showToast(autoScan.checked ? "Live scan enabled." : "Live scan paused.");
});

input.addEventListener("input", () => {
  document.querySelector("#input-hint").textContent = autoScan.checked ? "Live scan updated." : "Ready to scan.";
  if (autoScan.checked) scheduleLiveScan();
});

analyzeButton.addEventListener("click", () => {
  renderResult(analyze(input.value, mode), true);
  showToast("Scan added to dashboard.");
});

copyReportButton.addEventListener("click", () => copyText(makeReport(), "Report copied."));
copyNoteButton.addEventListener("click", () => copyText(reportNoteText.textContent, "Report note copied."));
exportReportButton.addEventListener("click", exportReport);
exportHistoryButton.addEventListener("click", exportHistory);

clearButton.addEventListener("click", () => {
  input.value = "";
  document.querySelector("#input-hint").textContent = "Input cleared.";
  renderResult(analyze("", mode), false);
  input.focus();
});

resetDashboard.addEventListener("click", () => {
  history = [];
  clearHistory();
  renderDashboard();
  showToast("Dashboard reset.");
});

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    currentFilter = button.dataset.filter;
    filterButtons.forEach((item) => item.classList.toggle("is-active", item === button));
    renderDashboard();
  });
});

playbookList.querySelectorAll("input").forEach((item, index) => {
  const saved = loadPlaybook();
  item.checked = Boolean(saved[index]);
  item.addEventListener("change", renderPlaybookProgress);
});

nextQuestion.addEventListener("click", () => {
  quizIndex = (quizIndex + 1) % quiz.length;
  renderQuiz();
});

resetQuiz.addEventListener("click", () => {
  quizIndex = 0;
  quizCorrect = 0;
  quizAnswered = 0;
  quizStreakCount = 0;
  renderQuiz();
  showToast("Quiz reset.");
});

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  try {
    localStorage.setItem(themeStorageKey, document.body.classList.contains("dark") ? "dark" : "light");
  } catch {
    // Theme storage is optional.
  }
});

applyStoredTheme();
loadScenario("credential");
renderDashboard();
renderQuiz();
renderPlaybookProgress();
