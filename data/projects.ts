export type Project = {
  slug: string;
  title: string;
  tagline: string;
  stat: string;
  statLabel: string;
  description: string;
  problem: string;
  approach: string[];
  stack: string[];
  contribution: string;
  github: string;
  logLines: string[];
};

export const projects: Project[] = [
  {
    slug: "rag-document-search",
    title: "RAG Document Search System",
    tagline: "Retrieval-augmented Q&A over private documents",
    stat: "Hybrid",
    statLabel: "BM25 + dense retrieval",
    description:
      "A retrieval-augmented generation system that lets users ask natural-language questions over a private document set and get grounded, cited answers instead of hallucinated ones.",
    problem:
      "Plain LLM calls hallucinate when asked about documents they weren't trained on. The goal was to ground responses in actual retrieved passages.",
    approach: [
      "Chunked and embedded documents using HuggingFace sentence embeddings",
      "Indexed vectors in FAISS for fast approximate nearest-neighbor search",
      "Combined dense retrieval with BM25 keyword search for hybrid recall",
      "Built a Streamlit interface for live querying and source inspection",
    ],
    stack: ["LangChain", "FAISS", "BM25", "HuggingFace", "Streamlit", "Python"],
    contribution:
      "Owned the end-to-end Streamlit frontend — query input, response streaming, and source-passage display.",
    github: "https://github.com/DennisMB5",
    logLines: [
      "$ loading embeddings model...",
      "$ indexing documents → faiss.index",
      "$ hybrid_retrieve(query, k=5)",
      "$ context assembled · generating answer",
    ],
  },
  {
    slug: "sentiment-analyzer",
    title: "Sentiment Analyzer",
    tagline: "SVM + NLP pipeline for text sentiment classification",
    stat: "89%",
    statLabel: "classification accuracy",
    description:
      "A natural language processing pipeline that classifies text sentiment using classical ML, built to understand the full preprocessing-to-prediction lifecycle before reaching for deep learning.",
    problem:
      "Raw text is noisy — classification accuracy depends as much on preprocessing quality as on the model itself.",
    approach: [
      "Built a text cleaning pipeline: tokenization, stopword removal, lemmatization",
      "Vectorized text using TF-IDF",
      "Trained and tuned a Support Vector Machine classifier",
      "Evaluated with precision/recall/F1 across sentiment classes",
    ],
    stack: ["Python", "scikit-learn", "NLTK", "TF-IDF", "SVM"],
    contribution:
      "Designed and implemented the full text preprocessing pipeline that fed the model.",
    github: "https://github.com/DennisMB5",
    logLines: [
      "$ cleaning corpus...",
      "$ tfidf_vectorize(text)",
      "$ training svm classifier",
      "$ accuracy: 0.89",
    ],
  },
  {
    slug: "stock-market-pipeline",
    title: "Stock Market Predictive Analytics Pipeline",
    tagline: "End-to-end pipeline from raw market data to dashboard",
    stat: "E2E",
    statLabel: "ingestion → storage → viz",
    description:
      "A complete analytics pipeline that pulls historical market data, stores it relationally, and surfaces trends through interactive dashboards.",
    problem:
      "Market data needed a repeatable pipeline — not a one-off notebook — to reliably go from raw API data to something decision-useful.",
    approach: [
      "Pulled historical price data using yfinance",
      "Stored structured data in SQLite for repeatable querying",
      "Engineered features for trend and volatility analysis",
      "Built interactive Tableau dashboards for visualization",
    ],
    stack: ["Python", "yfinance", "SQLite", "Pandas", "Tableau"],
    contribution:
      "Built the pipeline end-to-end, from data ingestion through to dashboard delivery.",
    github: "https://github.com/DennisMB5",
    logLines: [
      "$ fetching OHLCV data...",
      "$ writing to sqlite://market.db",
      "$ computing rolling features",
      "$ dashboard ready → tableau",
    ],
  },
  {
    slug: "rydora-internship",
    title: "Rydora — Backend Developer Internship",
    tagline: "ZeroxPoint · ride-hailing application backend",
    stat: "Mar–Jun",
    statLabel: "2025 · ZeroxPoint",
    description:
      "Backend development work on Rydora, a ride-hailing application, during a hands-on internship focused on real production backend systems.",
    problem:
      "Translate ride-hailing business logic — matching, trip state, requests — into reliable backend services.",
    approach: [
      "Built and maintained backend services supporting core app functionality",
      "Worked within an existing production codebase and engineering workflow",
      "Collaborated on debugging and feature delivery under real deadlines",
    ],
    stack: ["Backend Development", "APIs", "Databases"],
    contribution:
      "Contributed directly to backend services for the Rydora ride-hailing platform.",
    github: "https://github.com/DennisMB5",
    logLines: [
      "$ service: rydora-backend",
      "$ status: deployed",
      "$ role: backend developer",
      "$ duration: mar 2025 – jun 2025",
    ],
  },
];
