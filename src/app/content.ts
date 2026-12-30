export const mergedSearchUrl =
  'https://github.com/search?q=author%3Akabishou11+is%3Apr+is%3Amerged+-user%3Akabishou11+-org%3Asuperaidc&type=issues'

export const facts = {
  name: 'Peter Zhu / 朱磊',
  handle: 'kabishou11',
  location: 'Suzhou, China',
  work: 'ECARX (Geely Holding)',
  focus: 'Inference · retrieval · agents',
}

export const aboutTitle = 'Production inference, retrieval, and agents'

export const aboutParagraphs = [
  'I’m Peter Zhu (朱磊). I live in Suzhou and work on large-model systems at ECARX (Geely Holding).',
  'The work is production inference, retrieval, and agents in one stack: serving models on Hopper-class GPUs, keeping search honest when BM25 and vector scores disagree, and giving an agent a policy trail when it reaches the web.',
  'I keep a small public set that matches that job, and I send the rest upstream. As of 2026-12-29, GitHub indexes 68 merged pull requests outside my own repositories.',
]

export const heroAboutZh = [
  '我是 Peter Zhu（朱磊），在苏州、在 ECARX（亿咖通，吉利控股）做大模型系统。白天把推理跑稳，把检索在关键词和向量对不上的时候也做诚实，让 Agent 碰到网页时留得住策略痕迹。',
  '开源是正经工作。截至 2026-12-29，GitHub 索引显示我在自己仓库之外有 68 个已合并的上游 PR。我自己养的仓库对着同一件事：',
]

export const heroAboutEn = [
  'Most days at ECARX go into production inference, retrieval, and agents — serving models, keeping search honest when BM25 and vector scores disagree, and giving agent tools a policy trail instead of a raw pipe to the web.',
  'Off the keyboard I lift, walk the hills around Suzhou, and cook for people I like feeding. No performance — just a life next to the work.',
]

export const hobbies = [
  {
    title: 'Fitness',
    titleZh: '健身',
    body: 'Weights a few evenings a week. Nothing fancy — just so sitting all day doesn’t get the last word.',
  },
  {
    title: 'Hiking',
    titleZh: '徒步',
    body: 'When the week lets go, I walk. Hills around Suzhou, or a longer trail if I can steal a weekend.',
  },
  {
    title: 'Cooking',
    titleZh: '做饭',
    cook: true,
    body: 'I cook for the people I like feeding. Simple pots, slow evenings, more rice than recipes.',
  },
] as const

export const projects = [
  {
    name: 'deepinfer-hopper',
    href: 'https://github.com/kabishou11/deepinfer-hopper',
    tag: 'Python · CUDA',
    line: 'Hopper / H200 inference',
    blurb:
      'LLM inference built for NVIDIA H200 / Hopper (SM90): a DeepInfer adaptation with an SM90 path and H200-first configs, not a generic CUDA checkbox build.',
  },
  {
    name: 'search-gateway',
    href: 'https://github.com/kabishou11/search-gateway',
    tag: 'TypeScript · MCP',
    line: 'self-hosted Web Search MCP',
    blurb:
      'Self-hosted Web Search MCP for data-sensitive agents. Policy-controlled egress, PII-minimized queries, audited citations. Official APIs or your own SearXNG — not search-engine scraping.',
  },
  {
    name: 'os-hybrid-kit',
    href: 'https://github.com/kabishou11/os-hybrid-kit',
    tag: 'Python · OpenSearch',
    line: 'OpenSearch hybrid search (BM25 + kNN)',
    blurb:
      'Portable OpenSearch hybrid search: BM25 plus kNN, fused with RRF or weighted scores. Thin adapters for Dify, LangChain, and LlamaIndex so it drops into an existing pipeline.',
  },
] as const

export const featuredPrs = [
  {
    project: 'vLLM',
    projectUrl: 'https://github.com/vllm-project/vllm',
    number: 77459,
    url: 'https://github.com/vllm-project/vllm/pull/77459',
    what: 'Validate prompt token IDs in BaseRenderer._process_tokens',
    isNew: false,
  },
  {
    project: 'promptfoo',
    projectUrl: 'https://github.com/promptfoo/promptfoo',
    number: 11667,
    url: 'https://github.com/promptfoo/promptfoo/pull/11667',
    what: 'Accept JSON and JSONL test files with a UTF-8 BOM',
    isNew: true,
  },
  {
    project: 'promptfoo',
    projectUrl: 'https://github.com/promptfoo/promptfoo',
    number: 11736,
    url: 'https://github.com/promptfoo/promptfoo/pull/11736',
    what: 'Reject non-finite and negative costs in threshold cost checks',
    isNew: true,
  },
  {
    project: 'promptfoo',
    projectUrl: 'https://github.com/promptfoo/promptfoo',
    number: 11668,
    url: 'https://github.com/promptfoo/promptfoo/pull/11668',
    what: 'Strip UTF-8 BOM when loading external CSV and JSON files',
    isNew: true,
  },
  {
    project: 'Haystack',
    projectUrl: 'https://github.com/deepset-ai/haystack',
    number: 14013,
    url: 'https://github.com/deepset-ai/haystack/pull/14013',
    what: 'Count mixed-type metadata values as distinct',
    isNew: false,
  },
  {
    project: 'Pillow',
    projectUrl: 'https://github.com/python-pillow/Pillow',
    number: 10676,
    url: 'https://github.com/python-pillow/Pillow/pull/10676',
    what: 'Preserve canvas transparency when decoding WebP',
    isNew: false,
  },
  {
    project: 'FlashRAG',
    projectUrl: 'https://github.com/RUC-NLPIR/FlashRAG',
    number: 285,
    url: 'https://github.com/RUC-NLPIR/FlashRAG/pull/285',
    what: 'Preserve completion prompts that already fit the token limit',
    isNew: false,
  },
  {
    project: 'LightRAG',
    projectUrl: 'https://github.com/HKUDS/LightRAG',
    number: 4643,
    url: 'https://github.com/HKUDS/LightRAG/pull/4643',
    what: 'Isolate default hosts for cross-provider LLM roles',
    isNew: false,
  },
  {
    project: 'promptfoo',
    projectUrl: 'https://github.com/promptfoo/promptfoo',
    number: 11812,
    url: 'https://github.com/promptfoo/promptfoo/pull/11812',
    what: 'Return no output instead of throwing when a Nova message has no content',
    isNew: false,
  },
  {
    project: 'qwen-code',
    projectUrl: 'https://github.com/QwenLM/qwen-code',
    number: 14383,
    url: 'https://github.com/QwenLM/qwen-code/pull/14383',
    what: 'Treat grep -n as a flag so its file reads are still checked',
    isNew: false,
  },
  {
    project: 'dify',
    projectUrl: 'https://github.com/langgenius/dify',
    number: 41871,
    url: 'https://github.com/langgenius/dify/pull/41871',
    what: 'Persist Chatflow Agent V2 memory by conversation_id',
    isNew: false,
  },
  {
    project: 'ag2',
    projectUrl: 'https://github.com/ag2ai/ag2',
    number: 3441,
    url: 'https://github.com/ag2ai/ag2/pull/3441',
    what: 'Reject cross-provider files in Chat Completions messages',
    isNew: false,
  },
  {
    project: 'FlashRAG',
    projectUrl: 'https://github.com/RUC-NLPIR/FlashRAG',
    number: 254,
    url: 'https://github.com/RUC-NLPIR/FlashRAG/pull/254',
    what: 'Resolve BART and T5 refiner models in get_refiner',
    isNew: false,
  },
  {
    project: 'ragflow',
    projectUrl: 'https://github.com/infiniflow/ragflow',
    number: 19698,
    url: 'https://github.com/infiniflow/ragflow/pull/19698',
    what: 'Require explicit edges for DataOperations query refs',
    isNew: false,
  },
  {
    project: 'qwen-code',
    projectUrl: 'https://github.com/QwenLM/qwen-code',
    number: 11925,
    url: 'https://github.com/QwenLM/qwen-code/pull/11925',
    what: 'Drop oversized ACP notifications instead of tearing down the channel',
    isNew: false,
  },
  {
    project: 'SAG',
    projectUrl: 'https://github.com/Zleap-AI/SAG',
    number: 209,
    url: 'https://github.com/Zleap-AI/SAG/pull/209',
    what: 'Support self-hosted MinerU 4.x via the V1 API',
    isNew: false,
  },
  {
    project: 'agentscope',
    projectUrl: 'https://github.com/agentscope-ai/agentscope',
    number: 3345,
    url: 'https://github.com/agentscope-ai/agentscope/pull/3345',
    what: 'Keep frontmatter when the closing fence ends the text',
    isNew: false,
  },
  {
    project: 'promptfoo',
    projectUrl: 'https://github.com/promptfoo/promptfoo',
    number: 11366,
    url: 'https://github.com/promptfoo/promptfoo/pull/11366',
    what: 'Insert nested var values literally when they contain $ patterns',
    isNew: false,
  },
  {
    project: 'MNN',
    projectUrl: 'https://github.com/alibaba/MNN',
    number: 4834,
    url: 'https://github.com/alibaba/MNN/pull/4834',
    what: 'Fail fast on out-of-range TFLite tensor/buffer indices',
    isNew: false,
  },
  {
    project: 'qdrant-client',
    projectUrl: 'https://github.com/qdrant/qdrant-client',
    number: 1599,
    url: 'https://github.com/qdrant/qdrant-client/pull/1599',
    what: 'Ignore extra fields on formula geo points in local mode',
    isNew: false,
  },
  {
    project: 'ms-swift',
    projectUrl: 'https://github.com/modelscope/ms-swift',
    number: 10048,
    url: 'https://github.com/modelscope/ms-swift/pull/10048',
    what: 'Preserve 2D predictions in predict_with_generate DDP eval',
    isNew: false,
  },
] as const

export const contacts = [
  { label: 'GitHub', href: 'https://github.com/kabishou11' },
  { label: 'www.kabishou.com', href: 'https://www.kabishou.com' },
  { label: 'X · @Zlxhappy0_0', href: 'https://x.com/Zlxhappy0_0' },
  { label: 'Xiaohongshu / 小红书', href: 'https://xhslink.cn/o/1bGkastHIJd' },
  { label: 'Email', href: 'mailto:woicyou@gmail.com' },
] as const
