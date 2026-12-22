# Mohammed Farman — Full-Stack, Android (GenAI) & Cybersecurity Portfolio

A minimal, subtle, industry-standard static portfolio built with **semantic HTML5, CSS3, and vanilla JavaScript**. Hosted separately as a dedicated project repository (`mohammed-farman-dev-portfolio`) so [farman868.github.io](https://farman868.github.io) (focused on SOC / Cybersecurity roles) remains untouched.

- **Development-First Ordering:** Full-Stack Web, Native Android (Kotlin/GenAI), and Applied AI projects appear first, followed by Defensive Cybersecurity & DevSecOps labs.
- **Zero frameworks or build steps** (no React/Next.js overhead)
- **Zero trackers, ads, analytics, or third-party scripts**
- **Print / Save-as-PDF friendly** (`@media print` styling included)
- **Privacy-conscious** (private phone number omitted from public HTML, metadata, and redacted PDF resume)

---

## Live URLs
- **This Portfolio (Development-First):** `https://farman868.github.io/mohammed-farman-dev-portfolio/`
- **Separate SOC / Cybersecurity Portfolio (unchanged):** `https://farman868.github.io/`

---

## Project Structure

```text
mohammed-farman-dev-portfolio/
├── index.html                                    # Main semantic page with commented edit markers
├── css/
│   └── styles.css                                # Minimal light/dark editorial theme + print CSS
├── js/
│   └── script.js                                 # Filters, mobile nav, theme toggle, copy email, print
├── assets/
│   ├── Mohammed_Farman_Resume_Redacted.pdf       # Public 2-page ATS-friendly resume (phone omitted)
│   ├── images/
│   │   ├── dental-ai-pipeline.svg                # Verified DentalAI web & ML pipeline diagram
│   │   ├── soc-devsecops-architecture.svg        # Conceptual Home SOC & DevSecOps architecture diagram
│   │   └── manekelsa/                            # Verified Android emulator screenshots (5 screens)
│   └── README.md
├── .gitignore
└── README.md
```

---

## Publishing via GitHub Pages (New Repository)

1. Create a new **public** GitHub repository named **`mohammed-farman-dev-portfolio`** under `farman868` (do **not** initialize with README or license).
2. Push this folder:
   ```bash
   git remote add origin https://github.com/farman868/mohammed-farman-dev-portfolio.git
   git push -u origin main
   ```
3. Go to **Settings → Pages → Build and deployment → Deploy from a branch**, select **`main`** and **`/ (root)`**, and click **Save**.
4. Your site will be live at **`https://farman868.github.io/mohammed-farman-dev-portfolio/`** without altering `https://farman868.github.io/`.

---

## Preview Locally

With Node.js installed:
```bash
node -e "/* or double-click index.html */"
```
Simply double-click `index.html`, or open it in any browser.

---

## Privacy Note

- Private phone number is omitted from all public files and `assets/Mohammed_Farman_Resume_Redacted.pdf`.
- All external links include `target="_blank" rel="noopener noreferrer"`.
