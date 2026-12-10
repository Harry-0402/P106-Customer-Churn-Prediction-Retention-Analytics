# Customer Churn Prediction System

**Customer Churn Prediction System Using Machine Learning and Business Analytics**  
*Project 1 Portfolio Solution | INTERN Choice*

---

## 1. Project Overview & Scope

Customer churn is one of the premier challenges in subscription and contract-based businesses. This system analyzes customer behavioral trends, demographic markers, transaction histories, and service usage patterns to:
1. Proactively predict customer churn risk prior to cancellation.
2. Uncover the primary operational and contractual drivers of attrition.
3. Classify customers into actionable risk tiers (Low, Medium, High).
4. Provide targeted, commercial retention playbooks and an interactive web-based Business Intelligence dashboard.

---

## 2. Updated Technology Architecture (Web-Based Platform)

> **Important Architectural Update:**  
> To eliminate software licensing limitations (such as Power BI Free Desktop lacking web-publishing privileges), all executive analytics, KPI cards, churn-driver charts, customer exploration tables, and retention playbooks have been engineered into a **100% free, portable, and open-source Web Analytics Platform**.

* **Machine Learning & Analytics**: Python 3.12 (Pandas, NumPy, Scikit-Learn, Jupyter Notebook)
* **Database & Querying**: SQL, MySQL Relational Database Schema
* **Business Intelligence & Presentation**: Interactive Web Analytics (HTML5, CSS3, JavaScript, Chart.js)
* **Deployment & Sharing**: Zero licensing barrier; double-click `index.html` or host freely on GitHub Pages, Netlify, or Vercel.

---

## 3. End-to-End System Workflow

$$\text{Data Ingestion (SQL/CSV)} \longrightarrow \text{Data Cleaning \& Audit} \longrightarrow \text{Exploratory Data Analysis (EDA)} \longrightarrow \text{Supervised ML Modeling} \longrightarrow \text{Model Evaluation \& Calibration} \longrightarrow \text{Web BI Dashboard \& Simulator}$$

---

## 4. Web Application Structure (`website/`)

```text
website/
├── index.html          # Executive Home: Business Problem, Objectives, Workflow Stepper, Scope
├── analytics.html      # BI Dashboard: KPIs, Churn Ratios, Contract Breakdown, Cohort Curves, ML Benchmarks
├── prediction.html     # Interactive Risk Simulator: Real-time parameter sliders, probability meter, targeted actions
├── retention.html      # Retention Playbook: Customer Risk Explorer with live search, tier filtering, and action plans
├── about.html          # Technical Documentation: Multi-layer Architecture, Data Dictionary, Student Contributions
├── css/
│   └── styles.css      # Professional, responsive business analytics stylesheet
├── js/
│   ├── charts.js       # Chart.js visualizer configurations and dynamic contract filters
│   ├── predictor.js    # Client-side calibrated logistic scoring engine & preset scenarios
│   └── retention.js    # Filterable customer risk table and playbook integration
└── data/
    ├── kpis.json               # Key executive metrics and revenue-at-risk aggregates
    ├── churn-analysis.json     # Feature importances, tenure cohort attrition, payment method distributions
    ├── model-metrics.json      # Model benchmark table (Logistic, Decision Tree, Random Forest, XGBoost)
    └── customer-risk-demo.json # Sample customer profiles with risk scores and recommendations
```

---

## 5. How to Run the Project

### A. Launching the Web Platform
No backend server, npm installation, or database setup is required to run the presentation and analytics platform:
1. Navigate to the `website/` directory.
2. Double-click [index.html](file:///c:/Users/haris/OneDrive/Desktop/Customer_Churn_Prediction_Project_Documentation_Pack/website/index.html) in your browser (Chrome, Edge, Firefox, Safari).
3. Alternatively, launch a lightweight local server:
   ```powershell
   python -m http.server 8000 --directory website
   ```
   and visit `http://localhost:8000`.

### B. Machine Learning & Notebooks
The Python data cleaning and modeling notebooks utilize standard libraries:
```bash
pip install pandas numpy scikit-learn matplotlib seaborn jupyter openpyxl
```

---

## 6. Project Documentation Index

* `01_Project_Requirements_Document.docx` — Formal functional requirements and scope boundaries.
* `02_System_Architecture_and_Workflow.docx` — Complete architectural specifications.
* `03_Data_Dictionary_and_Data_Quality.xlsx` — Data dictionary & 8-point data quality checklist.
* `04_ML_Model_Development_Specification.docx` — Algorithmic roadmap, metric priorities, and thresholding.
* `06_Static_Website_UI_Specification.docx` — UI component standards and accessibility criteria.
* `07_Antigravity_Master_Prompt.md` — Implementation specifications and guidelines.
* `08_Testing_and_Validation_Plan.docx` — Comprehensive test plan across Data, Model, and Web layers.
* `09_Final_Project_Report_Template.docx` — 20-section capstone report template for evaluation.
* `10_README.md` — This quick-start and repository guide.
