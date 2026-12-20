// Edit your content here: projects, experience, and skills.

const projects = [
  {
    name: "doc-rag",
    tag: "Agentic RAG API for document Q&A",
    points: [
      "Answers questions from TXT and PDF files with citations to the exact page.",
      "Hybrid search (dense + BM25) with cross-encoder reranking; images inside PDFs are indexed with a vision LLM.",
      "Agent endpoint that uses retrieval as a tool, rewrites queries and searches in Arabic and English.",
      "Retrieval and answer evaluation with Ragas, used to tune the relevance threshold and the prompts."
    ],
    stack: "FastAPI · LangChain · Qdrant · Ragas",
    links: [["GitHub", "https://github.com/saher31/doc-rag"]],
    nums: [["0.95", "Hit@3, page-level retrieval"], ["0.97", "Agent faithfulness (from 0.73)"], ["5 / 5", "Out-of-scope questions refused"]]
  },
  {
    name: "AI-Powered ML Assistant",
    tag: "Arabic LLM fine-tuned for machine learning questions",
    points: [
      "Fine-tuned Mistral-7B with QLoRA (PEFT) and NF4 4-bit quantization on Arabic ML instruction data.",
      "Merged the LoRA adapters into the base model and published it to Hugging Face Hub."
    ],
    stack: "PyTorch · Hugging Face · PEFT · QLoRA",
    links: [["GitHub", "https://github.com/saher31/arabic-ml-assistant"], ["Hugging Face", "https://huggingface.co/saher3/ml-assistant"]],
    nums: [["0.53", "Validation loss"], ["1,124", "Arabic instruction samples"]]
  },
  {
    name: "EchoMind",
    tag: "Cardiac MRI classifier",
    points: [
      "Preprocessed and standardized 63,325 cardiac MRI slices for binary disease classification.",
      "Fine-tuned MobileNetV2 with a two-phase strategy (unfreezing the last 24 layers), then tested on an external dataset."
    ],
    stack: "TensorFlow · MobileNetV2 · OpenCV",
    links: [["GitHub", "https://github.com/saher31/echomind"]],
    nums: [["97.26%", "Test accuracy"], ["90%", "External ACDC dataset"]]
  }
];

const jobs = [
  {
    when: "Oct 2026 – Present", title: "Teaching Assistant", org: "New Mansoura University, Faculty of Computer Science & Engineering",
    points: ["Teach undergraduate Computer Science lab sections and prepare lab materials and coding exercises.", "Guide students through hands-on coding tasks and assess their work."]
  },
  {
    when: "Jul 2026 – Present", title: "Freelance AI Engineer", org: "Multi-modal generative AI platform, client project, remote",
    points: ["Built a GenAI backend in FastAPI that connects external image and video model APIs (Google Veo 3.1, Kling 3.0, Ideogram, Recraft) through modular provider interfaces.", "Designed a bilingual (Arabic/English) prompt-enhancement pipeline with language detection and LLM-driven context to improve visual output quality."]
  }
];

const rows = [
  ["LLM engineering", "RAG, hybrid search, reranking, AI agents, LangChain, LangGraph, MCP, LLM APIs, evaluation with Ragas"],
  ["Machine learning", "Deep learning, NLP, generative AI, prompt engineering, fine-tuning with LoRA / QLoRA"],
  ["Libraries", "PyTorch, TensorFlow, Hugging Face, Scikit-Learn, Pandas, NumPy, OpenCV"],
  ["Backend & tools", "Python, C++, FastAPI, Qdrant, Docker, SQL, Git, uv"],
  ["Education", "<b>B.Sc. in Artificial Intelligence Science</b>, New Mansoura University, 2022–2026. GPA 3.6/4.0, ranked 5th in the class."],
  ["Training", "<b>ITI</b> AI &amp; Machine Learning, 125+ hours (2025) · <b>IBM</b> AI Fundamentals with Capstone Project (2025) · <b>NVIDIA</b> Getting Started with Deep Learning (2023)"]
];
