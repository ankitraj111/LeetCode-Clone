/* ==================== APPLE SOFTWARE ENGINEER: AI (IS&T · AiDP · 200689026-1052) ==================== */
(function () {
  'use strict';

  window.APPLE_AI_DATA = {
    meta: {
      role: 'Software Engineer: AI',
      org: 'Apple IS&T · AI & Data Platforms (AiDP)',
      team: 'Enterprise Data Warehouse & Agentic AI',
      roleNumber: '200689026-1052',
      locations: 'Hyderabad / Bengaluru, India',
      referral: 'Simran Khaneja',
      posted: 'Oct 15, 2026',
      status: 'Application Submitted'
    },

    weights: [
      { id: 'genai', label: 'GenAI, RAG & Agents', pct: 30, color: '#ffa116', desc: 'RAG, Embeddings, Vector DB, Chunking, Agents, Multi-Agent, Enterprise AI' },
      { id: 'dsa', label: 'DSA & Coding (Python)', pct: 25, color: '#4da6ff', desc: '2 problems daily with clear time & space complexity explanation' },
      { id: 'stack', label: 'Python, Java & ML', pct: 20, color: '#b388ff', desc: 'FastAPI, AsyncIO, Spring Boot, JVM/GC, XGBoost, Metrics, Neural Nets' },
      { id: 'sql', label: 'System Design & SQL', pct: 15, color: '#2cbb5d', desc: 'Window functions, Pandas, Petabyte pipelines, Governance & Reliability' },
      { id: 'projects', label: 'Projects & Behavioral', pct: 10, color: '#ff7b72', desc: 'Bharat AI Wealth, DRDO-ISSA, Ownership, Ambiguity & Cross-functional impact' }
    ],

    jdMatrix: [
      { area: 'Programming: Python or Java', type: 'Minimum', have: 'Strong foundation in Java, Spring Boot, Python, FastAPI', gap: 'Practice Python idioms (generators, decorators, AsyncIO, Pandas) & JVM/GC depth.' },
      { area: 'GenAI, RAG, Embeddings, Vector DB, Semantic Search', type: 'Minimum', have: 'AI projects foundation + API integration', gap: 'Master HNSW/IVFFlat (pgvector/ChromaDB), Hybrid Search (BM25 + Dense), Reranking & RAGAS eval.' },
      { area: 'AI Agents (Planning, Memory, Tools, Loops)', type: 'Minimum', have: 'Familiar with LLM workflows', gap: 'Build & explain ReAct loop, tool schemas, short/long-term memory, guardrails & failure recovery.' },
      { area: 'Structured + Unstructured Enterprise Data', type: 'Minimum', have: 'PostgreSQL / MySQL experience', gap: 'Combine Text-to-SQL (structured) + RAG (unstructured) with RBAC & data governance.' },
      { area: 'Multi-Agent Systems & Pipelines', type: 'Preferred', have: 'Backend microservices mindset', gap: 'Supervisor vs Handoff vs Swarm patterns, state graphs, retries & observability traces.' },
      { area: 'Petabyte Data, Batch / Near-RT / Streaming', type: 'Preferred', have: 'REST APIs & relational DBs', gap: 'Learn Kafka/Spark/Iceberg concepts, CDC, window functions & idempotent pipelines.' },
      { area: 'Cloud (AWS preferred) + PyTorch/TF', type: 'Preferred', have: 'Docker / cloud basics', gap: 'Map AWS stack (S3, Glue, EMR, Bedrock, EKS, RDS/pgvector) & PyTorch serving basics.' },
      { area: 'Full-Stack UI + FastAPI/React', type: 'Preferred', have: 'Strong match: React, FastAPI, Spring Boot, PostgreSQL', gap: 'Highlight end-to-end ownership from model/pipeline to production UI.' }
    ],

    studyPlan: [
      {
        week: 'Week 1 — Fundamentals & High-Signal Core',
        focus: 'Python DSA, SQL Window Functions, RAG Basics, Java Internals',
        tasks: [
          { id: 'w1-1', day: 'Day 1', hrs: '3h', text: 'Python DSA (Two Sum, Max Subarray) + Python OOP, decorators, generators' },
          { id: 'w1-2', day: 'Day 2', hrs: '3h', text: 'SQL Joins, CTEs, ROW_NUMBER / RANK / DENSE_RANK + Pandas equivalents' },
          { id: 'w1-3', day: 'Day 3', hrs: '3h', text: 'RAG Fundamentals: Ingestion, Chunking, Embeddings, Cosine Similarity' },
          { id: 'w1-4', day: 'Day 4', hrs: '3h', text: 'Java OOP, SOLID, Collections, HashMap internals & Spring Boot REST lifecycle' },
          { id: 'w1-5', day: 'Day 5', hrs: '3h', text: 'SQL LAG/LEAD & Running Totals (cumulative sales) + Indexing & B+ Trees' },
          { id: 'w1-6', day: 'Day 6', hrs: '3h', text: 'Strings & Sliding Window (Valid Anagram, Longest Substring) + Week 1 Test' },
          { id: 'w1-7', day: 'Day 7', hrs: '2h', text: 'Revise weak notes + draft Bharat AI Wealth architecture diagram' }
        ]
      },
      {
        week: 'Week 2 — Applied AI, Vector DBs, Agents & ML',
        focus: 'Embeddings, pgvector/ChromaDB, Agentic Workflows, FastAPI + ML Metrics',
        tasks: [
          { id: 'w2-1', day: 'Day 8', hrs: '3h', text: 'Vector DB deep dive: pgvector vs ChromaDB, HNSW vs IVFFlat, metadata filtering' },
          { id: 'w2-2', day: 'Day 9', hrs: '3h', text: 'Hybrid Search (BM25 + Dense + RRF), Cross-Encoder Reranking & Hallucination controls' },
          { id: 'w2-3', day: 'Day 10', hrs: '3h', text: 'AI Agents: ReAct loop, tool calling JSON schemas, short/long-term memory, LangChain/LangGraph' },
          { id: 'w2-4', day: 'Day 11', hrs: '3h', text: 'Multi-agent coordination + Structured (SQL) + Unstructured (RAG) routing' },
          { id: 'w2-5', day: 'Day 12', hrs: '3h', text: 'FastAPI AsyncIO, Pydantic validation, PostgreSQL pooling & exception handling' },
          { id: 'w2-6', day: 'Day 13', hrs: '3h', text: 'ML Fundamentals: Logistic/Linear, Trees, Random Forest, XGBoost, L1/L2 regularization' },
          { id: 'w2-7', day: 'Day 14', hrs: '2h', text: 'Evaluation: Precision, Recall, F1, ROC-AUC, Neural Nets/Backprop + Week 2 Tests' }
        ]
      },
      {
        week: 'Week 3 — Enterprise Design & Apple Mock Simulation',
        focus: 'Timed Rounds, Enterprise System Design, Governance, Projects & Behavioral',
        tasks: [
          { id: 'w3-1', day: 'Day 15', hrs: '3h', text: 'Timed Python DSA (Trees & Graphs: Max Depth, Level Order, BFS/DFS) + complexity talk' },
          { id: 'w3-2', day: 'Day 16', hrs: '3h', text: 'Timed SQL + Pandas 45-min round (cumulative sums, dedup, rolling averages)' },
          { id: 'w3-3', day: 'Day 17', hrs: '3h', text: 'System Design: Enterprise RAG Chatbot + Multi-Agent Assistant (RBAC, PII, Audit)' },
          { id: 'w3-4', day: 'Day 18', hrs: '3h', text: 'System Design: Real-Time Ingestion Pipeline + AI Fraud Detection + Analytics Dashboard' },
          { id: 'w3-5', day: 'Day 19', hrs: '3h', text: 'Deep Dive: Bharat AI Wealth + DRDO-ISSA Internship (why, tradeoffs, failures, scale)' },
          { id: 'w3-6', day: 'Day 20', hrs: '3h', text: 'Full Apple Mock Interview (all 8 panel questions in this section)' },
          { id: 'w3-7', day: 'Day 21', hrs: '2h', text: 'Light revision: JD keywords, questions to ask Apple panel, rest & confidence!' }
        ]
      }
    ],

    genaiNotes: `
      <h3>1. Production RAG Architecture (End-to-End)</h3>
      <ul>
        <li><strong>Ingestion Pipeline (Offline):</strong> Load PDFs/Docs/Tables → Parse &amp; clean → <strong>Chunk</strong> (Fixed / Recursive / Semantic / Parent-Child) → Generate <strong>Embeddings</strong> → Upsert vectors + metadata (<code>doc_id, dept, acl_role, timestamp</code>) into <strong>pgvector / ChromaDB</strong>.</li>
        <li><strong>Retrieval Pipeline (Online):</strong> Query rewrite/expand → Enforce <strong>RBAC metadata filter</strong> (critical for Apple enterprise!) → <strong>Hybrid Search</strong> (Dense vector cosine similarity + Sparse BM25 keyword search fused with Reciprocal Rank Fusion) → <strong>Cross-Encoder Reranker</strong> (top 50 → top 5) → Grounded prompt with citations → LLM generation → Guardrail &amp; citation check.</li>
      </ul>
      <h3>2. Embeddings, Cosine Similarity &amp; Vector DBs</h3>
      <ul>
        <li><strong>Embedding Model:</strong> Transformer encoder mapping text to dense normalized vectors (e.g., 384 / 768 / 1536 dims) so semantically similar text lands close in vector space.</li>
        <li><strong>Cosine Similarity:</strong> <code>cos(A, B) = (A · B) / (||A|| · ||B||)</code> ∈ <code>[-1, 1]</code>. Measures angle rather than magnitude (for unit-normalized vectors, dot product == cosine similarity!).</li>
        <li><strong>pgvector vs ChromaDB:</strong> <code>pgvector</code> keeps vectors right inside PostgreSQL with ACID transactions, joins, and SQL RBAC filters — ideal when combining structured + unstructured data! <code>ChromaDB</code> is fast &amp; developer-friendly for rapid POCs and local indexing.</li>
        <li><strong>ANN Indexes:</strong> <strong>HNSW</strong> (graph-based, high recall &amp; fast queries, higher RAM) vs <strong>IVFFlat</strong> (inverted lists/clustering, lower RAM, rebuild needed as data drifts).</li>
      </ul>
      <h3>3. Chunking Strategies</h3>
      <ul>
        <li><strong>Fixed-size + Overlap:</strong> Simple (e.g., 512 tokens, 10–15% overlap), but can split mid-sentence.</li>
        <li><strong>Recursive Character Splitting:</strong> Splits cleanly along <code>\\n\\n → \\n → sentence → space</code>; best default baseline.</li>
        <li><strong>Semantic Chunking:</strong> Splits when cosine similarity between adjacent sentences drops sharply.</li>
        <li><strong>Parent-Child / Small-to-Big:</strong> Embed small crisp child chunks for accurate matching, return the larger parent chunk for rich LLM context.</li>
      </ul>
      <h3>4. AI Agents vs LLM Chains &amp; Multi-Agent Patterns</h3>
      <ul>
        <li><strong>LLM Chain:</strong> Hardcoded deterministic DAG (Step A → B → C). Predictable, low latency.</li>
        <li><strong>AI Agent:</strong> Autonomous <strong>ReAct loop</strong> (Reason → Act/Tool Call → Observe → Repeat) with <strong>Planning</strong>, <strong>Memory</strong> (short-term sliding context + long-term vector/SQL memory), <strong>Tools</strong> (JSON schema functions like Text-to-SQL, RAG retriever, REST APIs), and <strong>Stop/Budget Guardrails</strong>.</li>
        <li><strong>Multi-Agent Coordination:</strong> <em>Supervisor/Router</em> (orchestrator delegates to SQL Agent, RAG Agent, Action Agent), <em>Sequential Handoff</em>, or <em>Parallel Critique/Reflection</em>.</li>
      </ul>
      <h3>5. Reducing Hallucinations &amp; Evaluation (RAGAS)</h3>
      <ul>
        <li>Strict system prompt ("answer ONLY from provided context; say I don't know if missing"), inline citations, low temperature (<code>0–0.2</code>), reranking, query-time freshness check, structured JSON outputs, and faithfulness verification.</li>
        <li><strong>Key Metrics:</strong> Retrieval → <em>Context Precision, Context Recall, MRR/NDCG</em>. Generation → <em>Faithfulness (groundedness), Answer Relevance</em>. Ops → <em>TTFT, p95 latency, tokens/query, cost/query</em>.</li>
      </ul>
    `,

    genaiFaqs: [
      { q: 'What is RAG and why do we need it over plain LLMs?', a: 'RAG (Retrieval-Augmented Generation) retrieves relevant, up-to-date, authorized context from external enterprise stores at query time and injects it into the LLM prompt. It solves 4 core LLM limits: stale training cutoff, lack of private enterprise data, hallucinations, and missing source citations/access control.', tag: 'Must Know' },
      { q: 'RAG vs Fine-Tuning — when do you choose each?', a: 'Use RAG for changing facts, private documents, citations, and per-user RBAC permissions. Use Fine-Tuning to adapt tone, domain jargon, strict output formatting, or specialized reasoning style on stable distributions. In enterprise production, they complement each other (fine-tuned model + RAG grounding).', tag: 'Must Know' },
      { q: 'How does an embedding model work and what is cosine similarity?', a: 'An embedding model (bi-encoder transformer) maps text tokens through self-attention and pooling into a fixed-length dense vector trained via contrastive loss so semantically similar pairs have high similarity. Cosine similarity measures the cosine of the angle between two vectors: (A·B)/(||A||·||B||).', tag: 'Must Know' },
      { q: 'How does a vector database store and search billions of vectors fast?', a: 'Exact brute-force k-NN is O(N·d), too slow at scale. Vector DBs store vectors alongside metadata and build Approximate Nearest Neighbor (ANN) indexes like HNSW (multi-layer proximity graph) or IVFFlat (clustered posting lists) plus quantization (PQ/SQ) to achieve millisecond sub-linear retrieval with high recall.', tag: 'Apple Focus' },
      { q: 'How would you reduce hallucinations in an enterprise AI assistant?', a: '1) Improve retrieval first (hybrid BM25 + dense + reranking + good chunking). 2) Enforce strict grounding prompt with "cite exact doc ID or abstain". 3) Set low temperature. 4) Apply post-generation faithfulness/entailment checks and schema validation. 5) Filter out unauthorized or stale documents before generation.', tag: 'Apple Focus' },
      { q: 'What is the difference between an AI Agent and an LLM Chain?', a: 'An LLM chain follows a fixed, pre-programmed sequence of steps. An AI agent uses the LLM dynamically as a reasoning controller in a loop: choosing which tools to call, inspecting observations, updating memory, retrying on errors, and deciding when it has enough evidence to finish.', tag: 'Must Know' },
      { q: 'How do tool calling and agent memory work?', a: 'Tool calling passes typed JSON schemas of available functions to the LLM; the model emits structured arguments instead of prose, our runtime validates permissions/types and executes the function safely, then feeds results back into context. Memory splits into short-term (conversation buffer/summary) and long-term (persisted user facts/episodic logs in PostgreSQL/vector DB).', tag: 'Apple Focus' },
      { q: 'How do you combine Structured (SQL Warehouse) + Unstructured (Docs) data?', a: 'Use a Router/Supervisor Agent with two grounded tools: a Text-to-SQL Agent (schema-aware, read-only role, EXPLAIN cost guard, parameterized templates) for KPIs/transactions, and a Hybrid RAG Tool for policies/manuals/tickets. Synthesize both outputs with separate source attributions.', tag: 'AiDP Team' },
      { q: 'How do you secure a RAG system for enterprise RBAC & privacy?', a: 'Never filter permissions only AFTER generation. Attach ACL/group metadata to every chunk during ingestion and apply pre-retrieval mandatory WHERE filters inside pgvector/OpenSearch based on the authenticated user JWT. Redact PII before external LLM calls and log every prompt/tool call for audit governance.', tag: 'Apple Privacy' },
      { q: 'How do you evaluate whether a RAG pipeline improved after changing chunk size?', a: 'Build a golden evaluation set of (question, expected answer, ground-truth doc IDs). Track Context Recall/Precision (did we retrieve the right chunks?) separately from Faithfulness & Answer Relevance (LLM-as-a-judge / RAGAS), plus p95 latency and token cost.', tag: 'Production' }
    ],

    sqlDesignNotes: `
      <h3>1. SQL &amp; Window Functions (High-Priority AiDP Round!)</h3>
      <pre class="aa-code"><code>-- Cumulative sales per employee ordered by date
SELECT employee_id, transaction_date, sales,
       SUM(sales) OVER (
         PARTITION BY employee_id
         ORDER BY transaction_date
         ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW
       ) AS cumulative_sales
FROM transactions;

-- Pandas equivalent:
# df = df.sort_values(['employee_id', 'transaction_date'])
# df['cumulative_sales'] = df.groupby('employee_id')['sales'].cumsum()</code></pre>
      <ul>
        <li><code>ROW_NUMBER()</code> — Unique sequential rank (great for deduplicating latest event per user).</li>
        <li><code>RANK()</code> vs <code>DENSE_RANK()</code> — Gaps on ties vs no gaps on ties.</li>
        <li><code>LAG(col, 1)</code> / <code>LEAD(col, 1)</code> — Day-over-day delta, sessionization, churn detection.</li>
        <li><strong>Performance:</strong> Avoid <code>SELECT *</code>, push filters early in CTEs/subqueries, partition tables by date, use covering indexes &amp; <code>EXPLAIN ANALYZE</code>.</li>
      </ul>
      <h3>2. Petabyte Data Warehouse Concepts</h3>
      <ul>
        <li><strong>Batch vs Near-RT vs Streaming:</strong> Batch (Spark/Airflow, hourly/daily), Near-RT (micro-batches / CDC via Debezium), Streaming (Kafka + Flink, millisecond events).</li>
        <li><strong>Lakehouse Formats:</strong> Columnar <strong>Parquet</strong> + open table formats (<strong>Apache Iceberg / Delta Lake</strong>) for ACID transactions, time travel &amp; schema evolution on S3.</li>
        <li><strong>Data Governance:</strong> Schema registry, data quality checks (nulls/drift/freshness), lineage tracking, PII tokenization, RBAC &amp; audit logs.</li>
      </ul>
    `,

    systemDesigns: [
      {
        title: '1. Enterprise RAG Chatbot (Retail / Support / Finance)',
        focus: 'Apple AiDP Core',
        bullets: [
          '<strong>Ingestion:</strong> S3/SharePoint CDC → Parser (OCR/Tables) → Semantic/Recursive Chunker → Embedding workers (Kafka queue) → pgvector / OpenSearch with ACL metadata.',
          '<strong>Query Path:</strong> API Gateway (JWT + Rate Limit) → Query Rewriter → Pre-retrieval RBAC filter → Hybrid BM25 + Dense Search → Cross-Encoder Reranker → Guardrailed LLM → Streaming SSE response with citations.',
          '<strong>Reliability &amp; Governance:</strong> Semantic cache (Redis), PII redaction, token budgets, circuit breakers, OpenTelemetry traces, immutable audit logs, RAGAS CI evals.'
        ]
      },
      {
        title: '2. Real-Time Data Ingestion Pipeline (Petabyte Scale)',
        focus: 'Data Warehouse',
        bullets: [
          '<strong>Flow:</strong> Producers (Retail/App events) → Kafka (partitioned by tenant/date) → Flink/Spark Structured Streaming (dedup via event_id, windowing, schema validation) → S3 Parquet / Apache Iceberg Bronze→Silver→Gold.',
          '<strong>Reliability:</strong> Exactly-once semantics (idempotent upserts), dead-letter queue (DLQ) for malformed schemas, watermarks for late-arriving data, backfill replay.',
          '<strong>Observability:</strong> Consumer lag, freshness SLA alerts, row-count anomaly checks, lineage metadata.'
        ]
      },
      {
        title: '3. AI-Powered Fraud Detection System',
        focus: 'Real-Time ML',
        bullets: [
          '<strong>Hot Path (&lt;50ms):</strong> Transaction API → Feature Store (Redis online features: tx_count_5m, avg_amount_30d, device_mismatch) → Fast Rules + XGBoost/LightGBM scorer → Allow / Step-up Auth / Block.',
          '<strong>Cold Path:</strong> Confirmed fraud labels → Offline Feature Store → Retraining pipeline (handle class imbalance with PR-AUC &amp; cost matrix) → Canary / Shadow deployment + drift monitoring.',
          '<strong>Audit:</strong> Log feature snapshot + model version + SHAP reason codes for every blocked transaction.'
        ]
      },
      {
        title: '4. Multi-Agent Enterprise Assistant',
        focus: 'Agentic AI',
        bullets: [
          '<strong>Architecture:</strong> Supervisor Agent routes user intent to specialized agents: <em>SQL Warehouse Agent</em> (read-only parameterized queries), <em>Policy RAG Agent</em>, <em>Ticketing Action Agent</em> (human-in-the-loop approval for writes!).',
          '<strong>Safety:</strong> Max-step loop cap, per-tool timeout &amp; retry, sandboxed execution, RBAC propagated via signed context token, full step-by-step trace logging.'
        ]
      },
      {
        title: '5. Large-Scale Analytics Dashboard',
        focus: 'Full-Stack + Data',
        bullets: [
          '<strong>Storage:</strong> Pre-aggregated OLAP rollups (ClickHouse / Druid / Star Schema materialized views) for sub-second slice-and-dice across billions of rows.',
          '<strong>API &amp; UI:</strong> FastAPI/Spring Boot with cursor pagination, Redis query caching (TTL + invalidation), React virtualized tables &amp; async export jobs.'
        ]
      }
    ],

    stackNotes: `
      <h3>Python (Coding + Backend + AI)</h3>
      <ul>
        <li><strong>Decorators &amp; Generators:</strong> Decorators wrap functions (logging/retries/auth); generators (<code>yield</code>) stream huge files lazily with O(1) memory.</li>
        <li><strong>AsyncIO:</strong> Cooperative single-thread event loop ideal for I/O-bound LLM/DB calls (<code>asyncio.gather</code>); use multiprocessing for CPU-bound tasks (GIL).</li>
        <li><strong>FastAPI + Pydantic:</strong> Type-safe request/response validation, auto OpenAPI docs, dependency injection, async endpoints.</li>
      </ul>
      <h3>Java &amp; Spring Boot</h3>
      <ul>
        <li><strong>HashMap Internals:</strong> Array of buckets; Java 8+ treeifies bucket chains into Red-Black Tree when length ≥ 8 (O(n) → O(log n)). Always override both <code>equals()</code> &amp; <code>hashCode()</code>.</li>
        <li><strong>JVM &amp; GC:</strong> Stack (frames/locals) vs Heap (Young: Eden/S0/S1, Old/Tenured) vs Metaspace; G1GC/ZGC for low-latency pauses.</li>
        <li><strong>Multithreading:</strong> <code>ExecutorService</code>, <code>CompletableFuture</code>, <code>ConcurrentHashMap</code>, <code>volatile</code> (visibility, NOT atomicity), avoiding deadlocks via lock ordering.</li>
      </ul>
      <h3>Machine Learning Fundamentals</h3>
      <ul>
        <li><strong>Bias–Variance &amp; Regularization:</strong> L1 (Lasso → sparse features) vs L2 (Ridge → shrinks weights smoothly); Dropout / Early Stopping for neural nets.</li>
        <li><strong>Ensembles:</strong> <strong>Random Forest</strong> (bagging → reduces variance) vs <strong>XGBoost / Gradient Boosting</strong> (boosting sequentially on residuals → reduces bias).</li>
        <li><strong>Imbalanced Metrics:</strong> Never rely on Accuracy alone! Use <strong>Precision</strong> (avoid false alarms), <strong>Recall</strong> (catch real fraud/positives), <strong>F1</strong>, <strong>PR-AUC</strong> &amp; <strong>ROC-AUC</strong>.</li>
      </ul>
    `,

    dsaChecklist: [
      { id: 'py-1', title: 'Two Sum', topic: 'Arrays / Hash Map', comp: 'O(n) / O(n)', refTitle: 'Two Sum' },
      { id: 'py-2', title: 'Maximum Subarray (Kadane)', topic: 'Arrays', comp: 'O(n) / O(1)', refTitle: "Kadane's Algorithm" },
      { id: 'py-3', title: 'Valid Anagram', topic: 'Strings / Hash Map', comp: 'O(n) / O(1)', refTitle: '' },
      { id: 'py-4', title: 'Longest Substring Without Repeating Chars', topic: 'Sliding Window', comp: 'O(n) / O(k)', refTitle: 'Longest Substring Without Repeating Characters' },
      { id: 'py-5', title: 'Group Anagrams', topic: 'Hash Map', comp: 'O(n·k) / O(n·k)', refTitle: '' },
      { id: 'py-6', title: 'Reverse Linked List', topic: 'Linked List', comp: 'O(n) / O(1)', refTitle: 'Reverse a LL' },
      { id: 'py-7', title: 'Valid Parentheses', topic: 'Stack', comp: 'O(n) / O(n)', refTitle: '' },
      { id: 'py-8', title: 'Search in Rotated Sorted Array', topic: 'Binary Search', comp: 'O(log n) / O(1)', refTitle: 'Search in rotated sorted array-II' },
      { id: 'py-9', title: 'Maximum Depth of Binary Tree', topic: 'Trees', comp: 'O(n) / O(h)', refTitle: '' },
      { id: 'py-10', title: 'Binary Tree Level Order Traversal', topic: 'Trees (BFS)', comp: 'O(n) / O(n)', refTitle: 'Level Order Traversal' },
      { id: 'py-11', title: 'Graph BFS & Number of Islands', topic: 'Graphs', comp: 'O(V+E) / O(V)', refTitle: 'Number of islands' },
      { id: 'py-12', title: 'Climbing Stairs & House Robber', topic: 'Dynamic Programming', comp: 'O(n) / O(1)', refTitle: 'House robber' }
    ],

    projects: [
      {
        name: 'Bharat AI Wealth',
        subtitle: 'Primary Flagship Project (Spring Boot + FastAPI + PostgreSQL + AI/ML)',
        questions: [
          { q: 'Why did you build Bharat AI Wealth?', a: 'Explain the concrete user problem (fragmented retail financial insights / portfolio planning), target users, and measurable outcome your system delivers.' },
          { q: 'Why split backend between Spring Boot AND FastAPI?', a: 'Spring Boot handles core transactional APIs, auth/JWT security, business rules, and reliability. FastAPI hosts Python AI/ML inference, data preprocessing, and LLM/RAG orchestration asynchronously with Pydantic schemas — clean polyglot separation of concerns.' },
          { q: 'Why PostgreSQL over MongoDB?', a: 'Financial portfolios and transactions need strong ACID guarantees, relational integrity, window functions for analytics, and future pgvector support for combining structured + unstructured data in one engine.' },
          { q: 'How do you handle security, timeouts, retries & failures?', a: 'JWT auth with short expiry + refresh tokens, TLS + encrypted secrets, RBAC checks per user_id, strict HTTP timeouts between Spring Boot → FastAPI, exponential backoff with jitter + circuit breaker, structured logs & correlation IDs.' },
          { q: 'What would you improve for Apple-scale traffic?', a: 'Add Redis caching for hot portfolio reads, async Kafka queue for heavy ML/AI jobs, read replicas/partitioning on transactions table, model versioning & drift monitoring, and OpenTelemetry tracing.' }
        ]
      },
      {
        name: 'DRDO-ISSA Internship Experience',
        subtitle: 'Production Engineering (Java, Spring Boot, MySQL, REST APIs)',
        questions: [
          { q: 'What exact problem did you solve during your DRDO-ISSA internship?', a: 'State the goal clearly, your exact owned modules (Java/Spring Boot REST APIs + MySQL schema), how you validated correctness, and the team/mission impact.' },
          { q: 'How did you optimize or secure your APIs and MySQL queries?', a: 'Prepared statements against SQL injection, input validation, proper indexing on filter/join keys, clean DTO mapping, exception handling, and pagination for large responses.' },
          { q: 'Tell me about a tough bug or technical disagreement you resolved.', a: 'Use STAR: Situation → Task → Action (logs, repro test, root cause fix) → Result (measured reliability/latency improvement).' }
        ]
      }
    ],

    mockQuestions: [
      {
        round: 'Round 1 · Intro & Fit',
        prompt: 'Hi Ankit, could you walk us through your professional background, your experience with Java and Python, and one AI/ML project that demonstrates your engineering capabilities?',
        keywords: ['java', 'spring', 'python', 'fastapi', 'postgresql', 'bharat', 'drdo', 'api', 'ml', 'impact'],
        tip: 'Keep it 90–120 seconds: Background → DRDO-ISSA (Java/Spring Boot/MySQL) → Bharat AI Wealth (Python/FastAPI/AI) → Why Apple AiDP.'
      },
      {
        round: 'Round 2 · RAG Architecture',
        prompt: 'Design a production RAG pipeline for Apple internal enterprise documents. How do you handle chunking, hybrid retrieval, permissions (RBAC), and hallucinations?',
        keywords: ['chunk', 'embedding', 'pgvector', 'bm25', 'hybrid', 'rerank', 'rbac', 'citation', 'hallucination', 'eval'],
        tip: 'Crucial Apple point: mention PRE-retrieval RBAC metadata filtering, citations, low temperature, and golden-set evaluation.'
      },
      {
        round: 'Round 3 · Agentic AI',
        prompt: 'What is the difference between an LLM chain and an AI agent? How would you safely design tool calling and memory for an agent querying both SQL warehouse tables and PDF policies?',
        keywords: ['loop', 'react', 'tool', 'schema', 'memory', 'sql', 'rag', 'guardrail', 'timeout', 'permission'],
        tip: 'Contrast deterministic DAG vs autonomous loop, read-only SQL agent, step budgets, and audit logging.'
      },
      {
        round: 'Round 4 · SQL & Data Pipeline',
        prompt: 'Write/explain how to compute cumulative sales per employee ordered by date in SQL and Pandas. How would you scale ingestion to petabytes of retail events?',
        keywords: ['sum', 'over', 'partition', 'order by', 'cumsum', 'kafka', 'spark', 'parquet', 'idempotent', 'dlq'],
        tip: 'Remember SUM(sales) OVER (PARTITION BY employee_id ORDER BY transaction_date) + Kafka/Spark/Iceberg + DLQ.'
      },
      {
        round: 'Round 5 · Bharat AI Wealth Deep Dive',
        prompt: 'In Bharat AI Wealth, why did you pick both Spring Boot and FastAPI, and what happens if your ML/AI service goes down during peak traffic?',
        keywords: ['separation', 'timeout', 'retry', 'circuit', 'cache', 'fallback', 'log', 'security', 'jwt', 'postgres'],
        tip: 'Talk honestly about concrete tradeoffs, graceful degradation, correlation IDs, and what you would re-architect next.'
      },
      {
        round: 'Round 6 · Apple Privacy & Governance',
        prompt: 'Why is data governance and observability uniquely critical when deploying GenAI inside Apple IS&T, and how do you build it from day one?',
        keywords: ['privacy', 'pii', 'rbac', 'audit', 'trace', 'latency', 'eval', 'compliance', 'monitoring', 'drift'],
        tip: 'Connect privacy-by-design, PII masking, lineage, RAGAS quality gates, and p95 latency/cost monitoring.'
      }
    ],

    tests: [
      {
        id: 'aa-genai-1', group: 'genai', title: 'Test 1: RAG Architecture & Embeddings',
        questions: [
          ['Why is RAG generally preferred over fine-tuning for rapidly changing enterprise knowledge?', ['Fine-tuning cannot read JSON', 'RAG injects live authorized docs at query time with citations and zero retraining', 'RAG uses no prompts', 'Fine-tuning deletes weights'], 1, 'RAG separates dynamic knowledge (retrieval) from reasoning (LLM).'],
          ['For two L2-normalized embedding vectors A and B, cosine similarity equals:', ['Euclidean distance', 'Dot product A · B', 'Sum of lengths', 'Manhattan distance'], 1, 'When ||A|| = ||B|| = 1, (A·B)/(||A||·||B||) simplifies to A·B.'],
          ['What is the key advantage of Hybrid Search (BM25 + Dense Vectors)?', ['Uses zero RAM', 'Combines exact keyword/ID matching with semantic meaning', 'Skips chunking', 'Replaces TLS'], 1, 'Dense misses rare SKUs/acronyms; BM25 nails exact matches.'],
          ['What does a Cross-Encoder Reranker do after initial retrieval?', ['Embeds PDFs', 'Scores (query, chunk) pairs jointly with full attention for much higher top-K precision', 'Deletes old rows', 'Compresses images'], 1, 'Bi-encoders retrieve fast (top 50); cross-encoders rerank accurately (top 5).'],
          ['Why is pgvector attractive for Apple AiDP enterprise apps?', ['No SQL needed', 'Joins vector similarity with ACID relational tables & RBAC WHERE filters in one DB', 'Works only offline', 'Runs in browser'], 1, 'Unifies structured metadata/ACLs with unstructured embeddings.']
        ]
      },
      {
        id: 'aa-genai-2', group: 'genai', title: 'Test 2: Chunking, Vector DBs & Hallucinations',
        questions: [
          ['Which chunking strategy embeds small precise chunks for retrieval but feeds larger surrounding context to the LLM?', ['Fixed no-overlap', 'Parent-Child (Small-to-Big) chunking', 'Random split', 'Line deletion'], 1, 'Improves both matching precision and generation completeness.'],
          ['Compare HNSW vs IVFFlat vector indexes:', ['HNSW is graph-based (higher recall/speed, more RAM); IVFFlat is cluster-based (lower RAM)', 'IVFFlat is always faster', 'HNSW cannot do cosine', 'Both are identical'], 0, 'HNSW excels at low-latency high-recall enterprise queries.'],
          ['Where MUST document RBAC permissions be enforced in an enterprise RAG system?', ['In the browser UI', 'Before generation via mandatory pre-retrieval metadata filters', 'Only inside system prompt text', 'After sending response'], 1, 'Prompt-only rules can be bypassed; pre-retrieval DB filters prevent data leakage.'],
          ['Which metric checks whether the generated answer is strictly supported by retrieved context?', ['Context Recall', 'Faithfulness (Groundedness)', 'BLEU only', 'File size'], 1, 'Low faithfulness indicates hallucinations beyond the provided sources.'],
          ['Which sampling setting minimizes creative hallucinations for factual enterprise Q&A?', ['temperature = 1.5', 'temperature = 0.0 to 0.2', 'Disable system prompt', 'Random top-k = 1000'], 1, 'Low temperature concentrates probability on the highest-confidence grounded tokens.']
        ]
      },
      {
        id: 'aa-genai-3', group: 'genai', title: 'Test 3: AI Agents, Tools & Multi-Agent',
        questions: [
          ['What defines an AI Agent vs a simple LLM Chain?', ['Uses bigger GPU', 'Runs a dynamic control loop (plan → tool call → observe → decide) instead of fixed steps', 'Never calls APIs', 'Uses no prompts'], 1, 'ReAct-style loops adapt actions based on intermediate observations.'],
          ['Why should SQL tools given to an enterprise AI agent use a read-only DB role?', ['Faster SELECT', 'Prevents destructive DROP/DELETE/UPDATE mutations from prompt injection or hallucinated SQL', 'Skips indexes', 'Required by HTTP'], 1, 'Least-privilege sandboxing is essential for safe agentic execution.'],
          ['What guardrail prevents an AI agent from looping infinitely on a failing tool?', ['Infinite retry', 'Max-iteration budget + per-tool timeout + structured error fallback', 'Raise temperature', 'Clear logs'], 1, 'Protects latency, cost, and downstream service stability.'],
          ['In a Multi-Agent enterprise assistant, which pattern routes queries to SQL, RAG, or Action specialists?', ['Supervisor / Router pattern', 'Bubble sort', 'Single global string', 'Static HTML'], 0, 'A central orchestrator delegates tasks cleanly and aggregates results.'],
          ['Long-term agent memory across separate user sessions is typically stored in:', ['CPU registers', 'External persistent DB / Vector store keyed by user/session ID', 'Only temp variable', 'Browser CSS'], 1, 'Short-term context holds current turn window; long-term persists facts/history.']
        ]
      },
      {
        id: 'aa-sql-1', group: 'sql', title: 'Test 4: SQL Window Functions & Pandas',
        questions: [
          ['Which window clause computes cumulative sales per employee ordered by date?', ['GROUP BY employee_id', 'SUM(sales) OVER (PARTITION BY employee_id ORDER BY transaction_date)', 'MAX(sales) WHERE date > 0', 'DISTINCT sales'], 1, 'OVER(PARTITION BY ... ORDER BY ...) preserves rows while computing running totals.'],
          ['Which Pandas expression gives the exact same cumulative sum per employee?', ["df.groupby('employee_id')['sales'].cumsum()", "df['sales'].mean()", "df.drop_duplicates()", "df.pivot()"], 0, 'Sort by employee_id and transaction_date first, then apply groupby().cumsum().'],
          ['Which function accesses the previous row’s value within a partition without self-join?', ['LEAD()', 'LAG()', 'RANK()', 'COALESCE()'], 1, 'LAG(sales, 1) retrieves prior-day/previous-event sales cleanly.'],
          ['Best window function to keep strictly ONE latest row per user_id (no duplicate ties)?', ['RANK()', 'DENSE_RANK()', 'ROW_NUMBER()', 'SUM()'], 2, 'ROW_NUMBER() always assigns unique sequential integers 1, 2, 3...'],
          ['What does EXPLAIN ANALYZE reveal when optimizing slow SQL queries?', ['CSS styles', 'Actual execution plan, scan types (Seq vs Index), row estimates & timing', 'JVM heap', 'DNS cache'], 1, 'Essential tool for diagnosing missing indexes and bad joins.']
        ]
      },
      {
        id: 'aa-sql-2', group: 'sql', title: 'Test 5: Data Pipelines & Enterprise Design',
        questions: [
          ['Why use Apache Iceberg / Delta Lake on top of S3 Parquet files?', ['Replaces Python', 'Adds ACID transactions, schema evolution, and time travel to data lakes', 'Removes networks', 'Faster CSS'], 1, 'Bridges data lake scale with data warehouse reliability.'],
          ['Why must streaming Kafka consumers be designed to be idempotent?', ['Kafka drops all data', 'At-least-once delivery means duplicates can arrive on retries/rebalances', 'No partitions', 'Saves RAM'], 1, 'Upsert/dedup by event_id prevents double-counting metrics.'],
          ['In real-time fraud detection, why serve online features from Redis alongside an offline warehouse?', ['Redis trains deep nets', 'Sub-millisecond hot-path lookup (<50ms SLA) for recent rolling features', 'Cheaper than S3', 'No schema needed'], 1, 'Separates low-latency online inference from petabyte offline training.'],
          ['What is the purpose of a Dead-Letter Queue (DLQ) in data ingestion?', ['Speed up joins', 'Quarantine malformed/failing records for inspection without halting the stream', 'Delete partitions', 'Run SQL'], 1, 'Prevents poison messages from stalling the entire pipeline.'],
          ['Which latency metric matters most for enterprise AI SLA monitoring?', ['Minimum latency', 'p95 / p99 tail latency', 'Best single run', 'Code lines'], 1, 'Captures real worst-case user wait times and slow downstream dependencies.']
        ]
      },
      {
        id: 'aa-stack-1', group: 'stack', title: 'Test 6: Python, FastAPI & Java Internals',
        questions: [
          ['Why use a Python generator (`yield`) instead of returning a list when reading a 50 GB log file?', ['Slower', 'Streams one item lazily using O(1) memory instead of loading 50 GB into RAM', 'Modifies file', 'Bypasses disk'], 1, 'Critical for memory-safe data engineering scripts.'],
          ['In FastAPI, which library powers runtime request validation and automatic OpenAPI schemas?', ['NumPy', 'Pydantic', 'Matplotlib', 'Flask'], 1, 'Type hints + Pydantic catch invalid payloads early with clear 422 errors.'],
          ['When does Python AsyncIO give the biggest speedup?', ['Heavy CPU matrix multiplication', 'I/O-bound concurrent calls (LLM APIs, DB queries, HTTP fetches)', 'Sorting 10M ints', 'Video encoding'], 1, 'Event loop overlaps I/O wait times; CPU-bound tasks hit the GIL.'],
          ['In Java 8+ HashMap, when a bucket’s linked list exceeds threshold 8 (and table ≥ 64), it converts to:', ['Array', 'Red-Black Tree (O(log n) lookup)', 'Stack', 'Queue'], 1, 'Protects against worst-case O(n) hash collision degradation.'],
          ['Why must you override hashCode() whenever you override equals() in Java?', ['Syntax requirement', 'Equal objects must share the same hash bucket in HashMap/HashSet', 'GC fails', 'Faster loops'], 1, 'Violating this breaks hash-based lookups silently.']
        ]
      },
      {
        id: 'aa-stack-2', group: 'stack', title: 'Test 7: Applied ML & Evaluation Metrics',
        questions: [
          ['In fraud detection where only 0.5% of transactions are fraud, why is Accuracy misleading?', ['Always 0%', 'Predicting "not fraud" every time gives 99.5% accuracy while catching 0 frauds', 'Too slow', 'Negative values'], 1, 'Use Precision, Recall, F1, and PR-AUC for heavily imbalanced classes.'],
          ['How does XGBoost differ fundamentally from Random Forest?', ['Random Forest uses boosting', 'Random Forest bags independent trees (low variance); XGBoost boosts trees sequentially on residuals (low bias)', 'No trees used', 'Only regression'], 1, 'Classic Apple/FAANG ML comparison question.'],
          ['Which regularization technique tends to drive irrelevant feature weights to EXACTLY zero?', ['L2 (Ridge)', 'L1 (Lasso)', 'Dropout only', 'Batch norm'], 1, 'Diamond constraint geometry promotes sparsity (feature selection).'],
          ['To minimize FALSE NEGATIVES (missing real fraudulent transactions), optimize primarily for:', ['High Recall', 'Low memory', 'High accuracy', 'High bias'], 0, 'Recall = TP / (TP + FN) measures how many actual positives were caught.'],
          ['What algorithm computes exact gradients layer-by-layer to train neural networks?', ['K-Means', 'Backpropagation (Chain Rule + Gradient Descent)', 'A*', 'Dijkstra'], 1, 'Propagates loss gradients backward from output to weights.']
        ]
      }
    ]
  };

  // Normalize compact tuple questions into { q, options, ans, exp } objects
  window.APPLE_AI_DATA.tests = window.APPLE_AI_DATA.tests.map((t) => ({
    ...t,
    questions: t.questions.map((row) =>
      Array.isArray(row)
        ? { q: row[0], options: row[1], ans: row[2], exp: row[3] }
        : row
    )
  }));
})();
