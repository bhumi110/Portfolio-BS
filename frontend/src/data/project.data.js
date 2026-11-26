
import ecommerceSales from "../assets/performance_analysis.png";
import ecommerceLogistics from "../assets/Logistic_analysis.png";
import customerChurn from "../assets/churn_analysis.png";
import airlinePassengerSatisfaction from "../assets/airline.png";
import ikea from "../assets/IKEA.png";
import nykaaCampaign from "../assets/nykaaCampaign.png";
import driverPerformance from "../assets/Rapido.png";
import youtube from "../assets/Youtube.png";

const projects = [
  {
  id: 1,
  title: "Customer Analytics & RFM Segmentation Dashboard",
  year: "2026",
  kpi: { value: "5.8k", label: "customers segmented" },
  summary:
    "Analysed over 1 million retail transactions to identify high-value customers, segment purchasing behaviour and flag potential retention risks for a fictional UK gifting and home decor retailer.",
  highlights: [
    "Cleaned and validated 1M+ retail transaction records using SQL Server, resolving mixed date formats, invalid records and 32,907 duplicate rows.",
    "Applied RFM analysis in Python to segment 5,881 customers into six groups based on recency, purchase frequency and monetary value.",
    "Built a three-page interactive Power BI dashboard to track revenue, customer value and retention, finding that Champions represented approximately 22% of customers but generated 68% of revenue."
  ],
  tech: ["SQL Server", "Python", "Pandas", "Power BI", "DAX"],
  image: ikea,
  source: "https://github.com/bhumi110/Customer-Analytics-and-RFM-Segmentation",
  demo: "",
},
  

  {
  id: 2,
  title: "Marketing Campaign Performance & ROAS Optimization",
  year: "2026",
  kpi: { value: "55.5K", label: "campaign records analyzed" },
  summary:
    "Marketing campaign performance analyzed through revenue, spend, conversions, and ROAS to support data-driven optimization.",
  highlights: [
    "Evaluated revenue, campaign spend, conversions, clicks, and impressions across 55,555 campaign records.",
    "Compared ROAS across campaign types and channel combinations, and tracked monthly revenue and spend trends.",
    "Built an interactive Power BI dashboard with DAX KPIs, customer-segment conversion analysis, and campaign performance monitoring.",
  ],
  tech: ["Power BI", "DAX", "Python", "Excel", "Data Analysis"],
  image: nykaaCampaign,
  source: "https://github.com/bhumi110/Nykaa-Marketing-Analysis-ROAS-Optimization",
  demo: "",
},
{
  id: 3,
  title: "Driver Performance & Earnings Intelligence Dashboard",
  year: "2026",
  kpi: { value: "17.3k", label: "Rapido drivers analysed" },
  summary:
    "Driver performance across earnings, trip completion, service quality and recruitment: identifying operational gaps and opportunities to improve driver engagement.",
  highlights: [
    "Cleaned and analyzed a heavily unclean ride-hailing dataset containing 50,000 records and 33 columns, focusing on Rapido driver operations.",
    "Evaluated driver activation, daily earnings, trip completion, ratings, customer feedback and recruitment performance.",
    "Built a multi-page Power BI dashboard with DAX KPIs, interactive slicers and performance views to support data-driven operational decisions.",
  ],
  tech: ["Power BI", "DAX", "SQL Server"],
  image: driverPerformance,
  source: "https://github.com/bhumi110/Rapido-Drive-Performance-Earning-Intelligence.git",
  demo: "",
},

{
  id: 4,
  title: "YouTube Global Market Intelligence & Content Performance Analysis",
  year: "2026",
  kpi: { value: "1.33M", label: "Trending appearances analysed" },
  summary:
    "Global content and market intelligence across five countries: exploring category popularity, audience engagement, cross-market reach and trending patterns.",
  highlights: [
    "Combined 1.33M+ historical YouTube Trending records across India, USA, Great Britain, Japan and Canada using SQL Server, integrating category metadata through Python-based JSON-to-CSV conversion.",
    "Performed SQL-based exploratory data analysis on 189K+ unique videos, calculating like, comment and engagement rates to examine category performance, market differences and cross-country reach.",
    "Built an interactive Power BI dashboard with DAX KPIs, slicers and trend visualizations, revealing that Entertainment accounted for 26.8% of trending appearances and only 21.76% of videos trended in multiple countries."
  ],
  tech: ["SQL Server", "Python", "Power BI", "DAX"],
  image: youtube,
  source: "https://github.com/bhumi110/YouTube-Content-Performance-Analysis.git",
  demo: "",
},


];

export default projects;
