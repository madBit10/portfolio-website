export const projects = [
  {
    name: "Credit Risk ML CLI",
    blurb:
      "Predicts loan-applicant default. Random Forest tuned for recall on defaulters (a missed defaulter costs more than a false alarm), selected via 5-fold CV against Logistic Regression, XGBoost and Naive Bayes.",
    stack: ["Python", "scikit-learn", "Random Forest", "FastAPI"],
    metrics: [
      { label: "Recall (defaulters)", value: "77.4%" },
      { label: "Accuracy", value: "88.5%" },
    ],
    github: "https://github.com/madBit10/credit-risk-ml-cli-app",
  },
  {
    name: "E-commerce Churn ML",
    blurb:
      "Predicts which customers will churn from raw transaction logs. RFM feature engineering + a threshold-tuned Random Forest to hit recall >= 0.85 on the churn class. Includes K-Means customer segmentation.",
    stack: ["Python", "scikit-learn", "RFM", "K-Means"],
    metrics: [
      { label: "Recall (churn)", value: "85.8%" },
      { label: "Customers", value: "5.3k" },
    ],
    github: "https://github.com/madBit10/ecommerce-churn-ml",
  },
  {
    name: "Loan Amount Prediction",
    blurb:
      "Regression on credit data to predict loan amount. Linear / Ridge / Lasso wrapped in sklearn Pipelines; IQR outlier removal lifted R² from 0.60 to 0.80. Careful leakage handling on engineered features.",
    stack: ["Python", "scikit-learn", "Ridge / Lasso", "Pipelines"],
    metrics: [
      { label: "R²", value: "0.80" },
      { label: "MAE", value: "$1.5k" },
    ],
    github: "https://github.com/madBit10/loan-amount-prediction",
  },
  {
    name: "Webhook Delivery Service",
    blurb:
      "Backend service for reliable webhook delivery — endpoint registration, Postgres persistence, and retry / queue handling. A backend-fundamentals project building toward production ML serving.",
    stack: ["Python", "FastAPI", "PostgreSQL"],
    metrics: [{ label: "Status", value: "In progress" }],
    github: "https://github.com/madBit10",
  },
];
