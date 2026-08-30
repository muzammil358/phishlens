# PhishLens

PhishLens is a static cybersecurity hackathon prototype for analyzing suspicious URLs, emails, and SMS messages.

Built by Mohammed Muzammil, Syed Nakheel Ahamed, and Syed Kabir Hydri, students of the DCET ECE Department.

## Features

- URL and message phishing scan modes
- Scenario samples for common phishing patterns
- Relaxed, balanced, and strict scan sensitivity
- Toggleable brand, TLD, and short-link detectors
- Live scan mode
- Explainable risk score from local rules
- Warning signs and safer next steps
- Browser warning preview
- Copyable report note and downloadable JSON report
- Local threat dashboard using `localStorage`
- Dashboard filtering and CSV export
- Incident response checklist
- Phishing awareness quiz with streak tracking

## Run

Open `index.html` in a browser, or serve the folder with a simple static server.

```powershell
python -m http.server 5173
```

Then visit `http://localhost:5173`.
