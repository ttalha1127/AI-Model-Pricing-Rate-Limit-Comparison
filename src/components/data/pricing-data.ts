export interface PricingData {
  platform: string;
  model: string;
  tier: string;
  category: string;
  input: string;
  cachedInput: string;
  output: string;
}

export interface RateLimitData {
  platform: string;
  model: string;
  usageTier: string;
  category: string;
  rpm: string;
  tpm: string;
  rpd: string;
  tpd?: string;
  ash?: string;
  asd?: string;
  other?: string;
}

// OpenAI Pricing Data with categories
export const openAIData: PricingData[] = [
  // Text tokens - Batch
  { platform: "OpenAI", model: "gpt-5", tier: "Batch", category: "Text tokens", input: "$0.625", cachedInput: "$0.0625", output: "$5.00" },
  { platform: "OpenAI", model: "gpt-5-mini", tier: "Batch", category: "Text tokens", input: "$0.125", cachedInput: "$0.0125", output: "$1.00" },
  { platform: "OpenAI", model: "gpt-5-nano", tier: "Batch", category: "Text tokens", input: "$0.025", cachedInput: "$0.0025", output: "$0.20" },
  { platform: "OpenAI", model: "gpt-5-pro", tier: "Batch", category: "Text tokens", input: "$7.50", cachedInput: "-", output: "$60.00" },
  { platform: "OpenAI", model: "gpt-4.1", tier: "Batch", category: "Text tokens", input: "$1.00", cachedInput: "-", output: "$4.00" },
  { platform: "OpenAI", model: "gpt-4.1-mini", tier: "Batch", category: "Text tokens", input: "$0.20", cachedInput: "-", output: "$0.80" },
  { platform: "OpenAI", model: "gpt-4.1-nano", tier: "Batch", category: "Text tokens", input: "$0.05", cachedInput: "-", output: "$0.20" },
  { platform: "OpenAI", model: "gpt-4o", tier: "Batch", category: "Text tokens", input: "$1.25", cachedInput: "-", output: "$5.00" },
  { platform: "OpenAI", model: "gpt-4o-2024-05-13", tier: "Batch", category: "Text tokens", input: "$2.50", cachedInput: "-", output: "$7.50" },
  { platform: "OpenAI", model: "gpt-4o-mini", tier: "Batch", category: "Text tokens", input: "$0.075", cachedInput: "-", output: "$0.30" },
  { platform: "OpenAI", model: "o1", tier: "Batch", category: "Text tokens", input: "$7.50", cachedInput: "-", output: "$30.00" },
  { platform: "OpenAI", model: "o1-pro", tier: "Batch", category: "Text tokens", input: "$75.00", cachedInput: "-", output: "$300.00" },
  { platform: "OpenAI", model: "o3-pro", tier: "Batch", category: "Text tokens", input: "$10.00", cachedInput: "-", output: "$40.00" },
  { platform: "OpenAI", model: "o3", tier: "Batch", category: "Text tokens", input: "$1.00", cachedInput: "-", output: "$4.00" },
  { platform: "OpenAI", model: "o3-deep-research", tier: "Batch", category: "Text tokens", input: "$5.00", cachedInput: "-", output: "$20.00" },
  { platform: "OpenAI", model: "o4-mini", tier: "Batch", category: "Text tokens", input: "$0.55", cachedInput: "-", output: "$2.20" },
  { platform: "OpenAI", model: "o4-mini-deep-research", tier: "Batch", category: "Text tokens", input: "$1.00", cachedInput: "-", output: "$4.00" },
  { platform: "OpenAI", model: "o3-mini", tier: "Batch", category: "Text tokens", input: "$0.55", cachedInput: "-", output: "$2.20" },
  { platform: "OpenAI", model: "o1-mini", tier: "Batch", category: "Text tokens", input: "$0.55", cachedInput: "-", output: "$2.20" },
  { platform: "OpenAI", model: "computer-use-preview", tier: "Batch", category: "Text tokens", input: "$1.50", cachedInput: "-", output: "$6.00" },

  // Text tokens - Flex
  { platform: "OpenAI", model: "gpt-5", tier: "Flex", category: "Text tokens", input: "$0.625", cachedInput: "$0.0625", output: "$5.00" },
  { platform: "OpenAI", model: "gpt-5-mini", tier: "Flex", category: "Text tokens", input: "$0.125", cachedInput: "$0.0125", output: "$1.00" },
  { platform: "OpenAI", model: "gpt-5-nano", tier: "Flex", category: "Text tokens", input: "$0.025", cachedInput: "$0.0025", output: "$0.20" },
  { platform: "OpenAI", model: "o3", tier: "Flex", category: "Text tokens", input: "$1.00", cachedInput: "$0.25", output: "$4.00" },
  { platform: "OpenAI", model: "o4-mini", tier: "Flex", category: "Text tokens", input: "$0.55", cachedInput: "$0.138", output: "$2.20" },

  // Text tokens - Standard
  { platform: "OpenAI", model: "gpt-5", tier: "Standard", category: "Text tokens", input: "$1.25", cachedInput: "$0.125", output: "$10.00" },
  { platform: "OpenAI", model: "gpt-5-mini", tier: "Standard", category: "Text tokens", input: "$0.25", cachedInput: "$0.025", output: "$2.00" },
  { platform: "OpenAI", model: "gpt-5-nano", tier: "Standard", category: "Text tokens", input: "$0.05", cachedInput: "$0.005", output: "$0.40" },
  { platform: "OpenAI", model: "gpt-5-chat-latest", tier: "Standard", category: "Text tokens", input: "$1.25", cachedInput: "$0.125", output: "$10.00" },
  { platform: "OpenAI", model: "gpt-5-codex", tier: "Standard", category: "Text tokens", input: "$1.25", cachedInput: "$0.125", output: "$10.00" },
  { platform: "OpenAI", model: "gpt-5-pro", tier: "Standard", category: "Text tokens", input: "$15.00", cachedInput: "-", output: "$120.00" },
  { platform: "OpenAI", model: "gpt-4.1", tier: "Standard", category: "Text tokens", input: "$2.00", cachedInput: "$0.50", output: "$8.00" },
  { platform: "OpenAI", model: "gpt-4.1-mini", tier: "Standard", category: "Text tokens", input: "$0.40", cachedInput: "$0.10", output: "$1.60" },
  { platform: "OpenAI", model: "gpt-4.1-nano", tier: "Standard", category: "Text tokens", input: "$0.10", cachedInput: "$0.025", output: "$0.40" },
  { platform: "OpenAI", model: "gpt-4o", tier: "Standard", category: "Text tokens", input: "$2.50", cachedInput: "$1.25", output: "$10.00" },
  { platform: "OpenAI", model: "gpt-4o-2024-05-13", tier: "Standard", category: "Text tokens", input: "$5.00", cachedInput: "-", output: "$15.00" },
  { platform: "OpenAI", model: "gpt-4o-mini", tier: "Standard", category: "Text tokens", input: "$0.15", cachedInput: "$0.075", output: "$0.60" },
  { platform: "OpenAI", model: "o1", tier: "Standard", category: "Text tokens", input: "$15.00", cachedInput: "$7.50", output: "$60.00" },
  { platform: "OpenAI", model: "o1-pro", tier: "Standard", category: "Text tokens", input: "$150.00", cachedInput: "-", output: "$600.00" },
  { platform: "OpenAI", model: "o3-pro", tier: "Standard", category: "Text tokens", input: "$20.00", cachedInput: "-", output: "$80.00" },
  { platform: "OpenAI", model: "o3", tier: "Standard", category: "Text tokens", input: "$2.00", cachedInput: "$0.50", output: "$8.00" },
  { platform: "OpenAI", model: "o3-deep-research", tier: "Standard", category: "Text tokens", input: "$10.00", cachedInput: "$2.50", output: "$40.00" },
  { platform: "OpenAI", model: "o4-mini", tier: "Standard", category: "Text tokens", input: "$1.10", cachedInput: "$0.275", output: "$4.40" },
  { platform: "OpenAI", model: "o4-mini-deep-research", tier: "Standard", category: "Text tokens", input: "$2.00", cachedInput: "$0.50", output: "$8.00" },
  { platform: "OpenAI", model: "o3-mini", tier: "Standard", category: "Text tokens", input: "$1.10", cachedInput: "$0.55", output: "$4.40" },
  { platform: "OpenAI", model: "o1-mini", tier: "Standard", category: "Text tokens", input: "$1.10", cachedInput: "$0.55", output: "$4.40" },
  { platform: "OpenAI", model: "codex-mini-latest", tier: "Standard", category: "Text tokens", input: "$1.50", cachedInput: "$0.375", output: "$6.00" },
  { platform: "OpenAI", model: "gpt-5-search-api", tier: "Standard", category: "Text tokens", input: "$1.25", cachedInput: "$0.125", output: "$10.00" },
  { platform: "OpenAI", model: "gpt-4o-mini-search-preview", tier: "Standard", category: "Text tokens", input: "$0.15", cachedInput: "-", output: "$0.60" },
  { platform: "OpenAI", model: "gpt-4o-search-preview", tier: "Standard", category: "Text tokens", input: "$2.50", cachedInput: "-", output: "$10.00" },
  { platform: "OpenAI", model: "computer-use-preview", tier: "Standard", category: "Text tokens", input: "$3.00", cachedInput: "-", output: "$12.00" },

  // Audio tokens - Standard
  { platform: "OpenAI", model: "gpt-realtime", tier: "Standard", category: "Audio tokens", input: "$4.00", cachedInput: "$0.40", output: "$16.00" },
  { platform: "OpenAI", model: "gpt-realtime-mini", tier: "Standard", category: "Audio tokens", input: "$0.60", cachedInput: "$0.06", output: "$2.40" },
  { platform: "OpenAI", model: "gpt-4o-realtime-preview", tier: "Standard", category: "Audio tokens", input: "$5.00", cachedInput: "$2.50", output: "$20.00" },
  { platform: "OpenAI", model: "gpt-4o-mini-realtime-preview", tier: "Standard", category: "Audio tokens", input: "$0.60", cachedInput: "$0.30", output: "$2.40" },
  { platform: "OpenAI", model: "gpt-audio", tier: "Standard", category: "Audio tokens", input: "$2.50", cachedInput: "-", output: "$10.00" },
  { platform: "OpenAI", model: "gpt-audio-mini", tier: "Standard", category: "Audio tokens", input: "$0.60", cachedInput: "-", output: "$2.40" },
  { platform: "OpenAI", model: "gpt-4o-audio-preview", tier: "Standard", category: "Audio tokens", input: "$2.50", cachedInput: "-", output: "$10.00" },
  { platform: "OpenAI", model: "gpt-4o-mini-audio-preview", tier: "Standard", category: "Audio tokens", input: "$0.15", cachedInput: "-", output: "$0.60" },

  // Image tokens - Standard
  { platform: "OpenAI", model: "gpt-image-1", tier: "Standard", category: "Image tokens", input: "$5.00", cachedInput: "$1.25", output: "-" },
  { platform: "OpenAI", model: "gpt-image-1-mini", tier: "Standard", category: "Image tokens", input: "$2.00", cachedInput: "$0.20", output: "-" },

  // Text tokens - Priority
  { platform: "OpenAI", model: "gpt-5", tier: "Priority", category: "Text tokens", input: "$2.50", cachedInput: "$0.25", output: "$20.00" },
  { platform: "OpenAI", model: "gpt-5-mini", tier: "Priority", category: "Text tokens", input: "$0.45", cachedInput: "$0.045", output: "$3.60" },
  { platform: "OpenAI", model: "gpt-5-codex", tier: "Priority", category: "Text tokens", input: "$2.50", cachedInput: "$0.25", output: "$20.00" },
  { platform: "OpenAI", model: "gpt-4.1", tier: "Priority", category: "Text tokens", input: "$3.50", cachedInput: "$0.875", output: "$14.00" },
  { platform: "OpenAI", model: "gpt-4.1-mini", tier: "Priority", category: "Text tokens", input: "$0.70", cachedInput: "$0.175", output: "$2.80" },
  { platform: "OpenAI", model: "gpt-4.1-nano", tier: "Priority", category: "Text tokens", input: "$0.20", cachedInput: "$0.05", output: "$0.80" },
  { platform: "OpenAI", model: "gpt-4o", tier: "Priority", category: "Text tokens", input: "$4.25", cachedInput: "$2.125", output: "$17.00" },
  { platform: "OpenAI", model: "gpt-4o-2024-05-13", tier: "Priority", category: "Text tokens", input: "$8.75", cachedInput: "-", output: "$26.25" },
  { platform: "OpenAI", model: "gpt-4o-mini", tier: "Priority", category: "Text tokens", input: "$0.25", cachedInput: "$0.125", output: "$1.00" },
  { platform: "OpenAI", model: "o3", tier: "Priority", category: "Text tokens", input: "$3.50", cachedInput: "$0.875", output: "$14.00" },
  { platform: "OpenAI", model: "o4-mini", tier: "Priority", category: "Text tokens", input: "$2.00", cachedInput: "$0.50", output: "$8.00" },
  
  // Embeddings - Standard
  { platform: "OpenAI", model: "text-embedding-3-small", tier: "Standard", category: "Embeddings", input: "$0.02", cachedInput: "-", output: "-" },
  { platform: "OpenAI", model: "text-embedding-3-large", tier: "Standard", category: "Embeddings", input: "$0.13", cachedInput: "-", output: "-" },
  { platform: "OpenAI", model: "text-embedding-ada-002", tier: "Standard", category: "Embeddings", input: "$0.10", cachedInput: "-", output: "-" },

  // Embeddings - Batch
  { platform: "OpenAI", model: "text-embedding-3-small", tier: "Batch", category: "Embeddings", input: "$0.01", cachedInput: "-", output: "-" },
  { platform: "OpenAI", model: "text-embedding-3-large", tier: "Batch", category: "Embeddings", input: "$0.065", cachedInput: "-", output: "-" },
  { platform: "OpenAI", model: "text-embedding-ada-002", tier: "Batch", category: "Embeddings", input: "$0.05", cachedInput: "-", output: "-" },
];

// Google (formerly Gemini) Pricing Data with categories
export const googleData: PricingData[] = [
  // Text-out models - Google 2.5 Pro - Standard
  { platform: "Google", model: "gemini-2.5-pro (≤200k)", tier: "Standard", category: "Text-out models", input: "$1.25", cachedInput: "$0.125", output: "$10.00" },
  { platform: "Google", model: "gemini-2.5-pro (>200k)", tier: "Standard", category: "Text-out models", input: "$2.50", cachedInput: "$0.25", output: "$15.00" },

  // Text-out models - Google 2.5 Pro - Batch
  { platform: "Google", model: "gemini-2.5-pro (≤200k)", tier: "Batch", category: "Text-out models", input: "$0.625", cachedInput: "$0.125", output: "$5.00" },
  { platform: "Google", model: "gemini-2.5-pro (>200k)", tier: "Batch", category: "Text-out models", input: "$1.25", cachedInput: "$0.25", output: "$7.50" },

  // Text-out models - Google 2.5 Flash - Standard
  { platform: "Google", model: "gemini-2.5-flash (text/image/video)", tier: "Standard", category: "Text-out models", input: "$0.30", cachedInput: "$0.03", output: "$2.50" },
  { platform: "Google", model: "gemini-2.5-flash (audio)", tier: "Standard", category: "Text-out models", input: "$1.00", cachedInput: "$0.10", output: "$2.50" },

  // Text-out models - Google 2.5 Flash - Batch
  { platform: "Google", model: "gemini-2.5-flash (text/image/video)", tier: "Batch", category: "Text-out models", input: "$0.15", cachedInput: "$0.03", output: "$1.25" },
  { platform: "Google", model: "gemini-2.5-flash (audio)", tier: "Batch", category: "Text-out models", input: "$0.50", cachedInput: "$0.10", output: "$1.25" },

  // Text-out models - Google 2.5 Flash-Lite - Standard
  { platform: "Google", model: "gemini-2.5-flash-lite (text/image/video)", tier: "Standard", category: "Text-out models", input: "$0.10", cachedInput: "$0.01", output: "$0.40" },
  { platform: "Google", model: "gemini-2.5-flash-lite (audio)", tier: "Standard", category: "Text-out models", input: "$0.30", cachedInput: "$0.03", output: "$0.40" },

  // Text-out models - Google 2.5 Flash-Lite - Batch
  { platform: "Google", model: "gemini-2.5-flash-lite (text/image/video)", tier: "Batch", category: "Text-out models", input: "$0.05", cachedInput: "$0.01", output: "$0.20" },
  { platform: "Google", model: "gemini-2.5-flash-lite (audio)", tier: "Batch", category: "Text-out models", input: "$0.15", cachedInput: "$0.03", output: "$0.20" },

  // Text-out models - Google 2.0 Flash - Standard
  { platform: "Google", model: "gemini-2.0-flash (text/image/video)", tier: "Standard", category: "Text-out models", input: "$0.10", cachedInput: "$0.025", output: "$0.40" },
  { platform: "Google", model: "gemini-2.0-flash (audio)", tier: "Standard", category: "Text-out models", input: "$0.70", cachedInput: "$0.175", output: "$0.40" },

  // Text-out models - Google 2.0 Flash - Batch
  { platform: "Google", model: "gemini-2.0-flash (text/image/video)", tier: "Batch", category: "Text-out models", input: "$0.05", cachedInput: "$0.025", output: "$0.20" },
  { platform: "Google", model: "gemini-2.0-flash (audio)", tier: "Batch", category: "Text-out models", input: "$0.35", cachedInput: "$0.175", output: "$0.20" },

  // Text-out models - Google 2.0 Flash-Lite - Standard
  { platform: "Google", model: "gemini-2.0-flash-lite", tier: "Standard", category: "Text-out models", input: "$0.075", cachedInput: "-", output: "$0.30" },

  // Text-out models - Google 2.0 Flash-Lite - Batch
  { platform: "Google", model: "gemini-2.0-flash-lite", tier: "Batch", category: "Text-out models", input: "$0.0375", cachedInput: "-", output: "$0.15" },

  // Embeddings
  { platform: "Google", model: "Gemini Embedding", tier: "Standard", category: "Embeddings", input: "$0.15", cachedInput: "-", output: "-" },
  { platform: "Google", model: "Gemini Embedding", tier: "Batch", category: "Embeddings", input: "$0.075", cachedInput: "-", output: "-" },
];

// Groq Pricing Data
export const groqData: PricingData[] = [
  // Production Models
  { platform: "Groq", model: "llama-3.1-8b-instant", tier: "Production", category: "Language Models", input: "$0.05", cachedInput: "-", output: "$0.08" },
  { platform: "Groq", model: "llama-3.3-70b-versatile", tier: "Production", category: "Language Models", input: "$0.59", cachedInput: "-", output: "$0.79" },
  { platform: "Groq", model: "llama-guard-4-12b", tier: "Production", category: "Safety Models", input: "$0.20", cachedInput: "-", output: "$0.20" },
  { platform: "Groq", model: "gpt-oss-120b", tier: "Production", category: "Language Models", input: "$0.15", cachedInput: "-", output: "$0.60" },
  { platform: "Groq", model: "gpt-oss-20b", tier: "Production", category: "Language Models", input: "$0.075", cachedInput: "-", output: "$0.30" },
  { platform: "Groq", model: "whisper-large-v3", tier: "Production", category: "Audio Models", input: "$0.111/hour", cachedInput: "-", output: "-" },
  { platform: "Groq", model: "whisper-large-v3-turbo", tier: "Production", category: "Audio Models", input: "$0.04/hour", cachedInput: "-", output: "-" },

  // Preview Models
  { platform: "Groq", model: "llama-4-maverick-17b-128e", tier: "Preview", category: "Language Models", input: "$0.20", cachedInput: "-", output: "$0.60" },
  { platform: "Groq", model: "llama-4-scout-17b-16e", tier: "Preview", category: "Language Models", input: "$0.11", cachedInput: "-", output: "$0.34" },
  { platform: "Groq", model: "llama-prompt-guard-2-22m", tier: "Preview", category: "Safety Models", input: "$0.03", cachedInput: "-", output: "$0.03" },
  { platform: "Groq", model: "llama-prompt-guard-2-86m", tier: "Preview", category: "Safety Models", input: "$0.04", cachedInput: "-", output: "$0.04" },
  { platform: "Groq", model: "kimi-k2-0905", tier: "Preview", category: "Language Models", input: "$1.00", cachedInput: "-", output: "$3.00" },
  { platform: "Groq", model: "gpt-oss-safeguard-20b", tier: "Preview", category: "Safety Models", input: "$0.075", cachedInput: "-", output: "$0.30" },
  { platform: "Groq", model: "playai-tts", tier: "Preview", category: "Audio Models", input: "$50.00/1M chars", cachedInput: "-", output: "-" },
  { platform: "Groq", model: "playai-tts-arabic", tier: "Preview", category: "Audio Models", input: "$50.00/1M chars", cachedInput: "-", output: "-" },
  { platform: "Groq", model: "qwen3-32b", tier: "Preview", category: "Language Models", input: "$0.29", cachedInput: "-", output: "$0.59" },
];

// DeepSeek Pricing Data
export const deepSeekData: PricingData[] = [
  { platform: "DeepSeek", model: "deepseek-chat (cache hit)", tier: "Standard", category: "Language Models", input: "$0.028", cachedInput: "-", output: "$0.42" },
  { platform: "DeepSeek", model: "deepseek-chat (cache miss)", tier: "Standard", category: "Language Models", input: "$0.28", cachedInput: "-", output: "$0.42" },
  { platform: "DeepSeek", model: "deepseek-reasoner (cache hit)", tier: "Standard", category: "Reasoning Models", input: "$0.028", cachedInput: "-", output: "$0.42" },
  { platform: "DeepSeek", model: "deepseek-reasoner (cache miss)", tier: "Standard", category: "Reasoning Models", input: "$0.28", cachedInput: "-", output: "$0.42" },
];

// Claude (Anthropic) Pricing Data
export const claudeData: PricingData[] = [
  // Standard Pricing
  { platform: "Claude", model: "Claude Opus 4.1", tier: "Standard", category: "Language Models", input: "$15.00", cachedInput: "$1.50", output: "$75.00" },
  { platform: "Claude", model: "Claude Opus 4", tier: "Standard", category: "Language Models", input: "$15.00", cachedInput: "$1.50", output: "$75.00" },
  { platform: "Claude", model: "Claude Sonnet 4.5", tier: "Standard", category: "Language Models", input: "$3.00", cachedInput: "$0.30", output: "$15.00" },
  { platform: "Claude", model: "Claude Sonnet 4", tier: "Standard", category: "Language Models", input: "$3.00", cachedInput: "$0.30", output: "$15.00" },
  { platform: "Claude", model: "Claude Sonnet 3.7", tier: "Standard", category: "Language Models", input: "$3.00", cachedInput: "$0.30", output: "$15.00" },
  { platform: "Claude", model: "Claude Haiku 4.5", tier: "Standard", category: "Language Models", input: "$1.00", cachedInput: "$0.10", output: "$5.00" },
  { platform: "Claude", model: "Claude Haiku 3.5", tier: "Standard", category: "Language Models", input: "$0.80", cachedInput: "$0.08", output: "$4.00" },
  { platform: "Claude", model: "Claude Haiku 3", tier: "Standard", category: "Language Models", input: "$0.25", cachedInput: "$0.03", output: "$1.25" },

  // Batch Pricing (50% discount)
  { platform: "Claude", model: "Claude Opus 4.1", tier: "Batch", category: "Language Models", input: "$7.50", cachedInput: "$0.75", output: "$37.50" },
  { platform: "Claude", model: "Claude Opus 4", tier: "Batch", category: "Language Models", input: "$7.50", cachedInput: "$0.75", output: "$37.50" },
  { platform: "Claude", model: "Claude Sonnet 4.5", tier: "Batch", category: "Language Models", input: "$1.50", cachedInput: "$0.15", output: "$7.50" },
  { platform: "Claude", model: "Claude Sonnet 4", tier: "Batch", category: "Language Models", input: "$1.50", cachedInput: "$0.15", output: "$7.50" },
  { platform: "Claude", model: "Claude Sonnet 3.7", tier: "Batch", category: "Language Models", input: "$1.50", cachedInput: "$0.15", output: "$7.50" },
  { platform: "Claude", model: "Claude Haiku 4.5", tier: "Batch", category: "Language Models", input: "$0.50", cachedInput: "$0.05", output: "$2.50" },
  { platform: "Claude", model: "Claude Haiku 3.5", tier: "Batch", category: "Language Models", input: "$0.40", cachedInput: "$0.04", output: "$2.00" },
  { platform: "Claude", model: "Claude Haiku 3", tier: "Batch", category: "Language Models", input: "$0.125", cachedInput: "$0.015", output: "$0.625" },
];

// Combine all pricing data
export const allPricingData = [...openAIData, ...googleData, ...groqData, ...deepSeekData, ...claudeData];

// OpenAI Rate Limits (simplified selection)
export const openAIRateLimits: RateLimitData[] = [
  // Tier 1
  { platform: "OpenAI", model: "gpt-5", usageTier: "Tier 1", category: "Text tokens", rpm: "500", tpm: "40,000", rpd: "10,000", other: "$100/month limit" },
  { platform: "OpenAI", model: "gpt-4o", usageTier: "Tier 1", category: "Text tokens", rpm: "500", tpm: "30,000", rpd: "10,000", other: "$100/month limit" },
  { platform: "OpenAI", model: "gpt-4o-mini", usageTier: "Tier 1", category: "Text tokens", rpm: "500", tpm: "200,000", rpd: "10,000", other: "$100/month limit" },
  
  // Tier 2
  { platform: "OpenAI", model: "gpt-5", usageTier: "Tier 2", category: "Text tokens", rpm: "5,000", tpm: "450,000", rpd: "10,000", other: "$500/month limit" },
  { platform: "OpenAI", model: "gpt-4o", usageTier: "Tier 2", category: "Text tokens", rpm: "5,000", tpm: "450,000", rpd: "10,000", other: "$500/month limit" },
  { platform: "OpenAI", model: "gpt-4o-mini", usageTier: "Tier 2", category: "Text tokens", rpm: "5,000", tpm: "2,000,000", rpd: "10,000", other: "$500/month limit" },
  
  // Tier 3
  { platform: "OpenAI", model: "gpt-5", usageTier: "Tier 3", category: "Text tokens", rpm: "5,000", tpm: "800,000", rpd: "10,000", other: "$1,000/month limit" },
  { platform: "OpenAI", model: "gpt-4o", usageTier: "Tier 3", category: "Text tokens", rpm: "5,000", tpm: "800,000", rpd: "10,000", other: "$1,000/month limit" },
  { platform: "OpenAI", model: "gpt-4o-mini", usageTier: "Tier 3", category: "Text tokens", rpm: "5,000", tpm: "4,000,000", rpd: "10,000", other: "$1,000/month limit" },
  
  // Tier 4
  { platform: "OpenAI", model: "gpt-5", usageTier: "Tier 4", category: "Text tokens", rpm: "10,000", tpm: "2,000,000", rpd: "10,000", other: "$5,000/month limit" },
  { platform: "OpenAI", model: "gpt-4o", usageTier: "Tier 4", category: "Text tokens", rpm: "10,000", tpm: "2,000,000", rpd: "10,000", other: "$5,000/month limit" },
  { platform: "OpenAI", model: "gpt-4o-mini", usageTier: "Tier 4", category: "Text tokens", rpm: "10,000", tpm: "10,000,000", rpd: "10,000", other: "$5,000/month limit" },
  
  // Tier 5
  { platform: "OpenAI", model: "gpt-5", usageTier: "Tier 5", category: "Text tokens", rpm: "10,000", tpm: "10,000,000", rpd: "10,000", other: "$200,000/month limit" },
  { platform: "OpenAI", model: "gpt-4o", usageTier: "Tier 5", category: "Text tokens", rpm: "10,000", tpm: "10,000,000", rpd: "10,000", other: "$200,000/month limit" },
  { platform: "OpenAI", model: "gpt-4o-mini", usageTier: "Tier 5", category: "Text tokens", rpm: "30,000", tpm: "150,000,000", rpd: "10,000", other: "$200,000/month limit" },
];

// Google Rate Limits
export const googleRateLimits: RateLimitData[] = [
  // Free Tier
  { platform: "Google", model: "Gemini 2.5 Pro", usageTier: "Free", category: "Text-out models", rpm: "2", tpm: "125,000", rpd: "50" },
  { platform: "Google", model: "Gemini 2.5 Flash", usageTier: "Free", category: "Text-out models", rpm: "10", tpm: "250,000", rpd: "250" },
  { platform: "Google", model: "Gemini 2.5 Flash-Lite", usageTier: "Free", category: "Text-out models", rpm: "15", tpm: "250,000", rpd: "1,000" },
  { platform: "Google", model: "Gemini 2.0 Flash", usageTier: "Free", category: "Text-out models", rpm: "15", tpm: "1,000,000", rpd: "200" },
  { platform: "Google", model: "Gemini 2.0 Flash-Lite", usageTier: "Free", category: "Text-out models", rpm: "30", tpm: "1,000,000", rpd: "200" },
  { platform: "Google", model: "Gemini Embedding", usageTier: "Free", category: "Embeddings", rpm: "100", tpm: "30,000", rpd: "1,000" },
  
  // Tier 1
  { platform: "Google", model: "Gemini 2.5 Pro", usageTier: "Tier 1", category: "Text-out models", rpm: "150", tpm: "2,000,000", rpd: "10,000", other: "Batch: 5M tokens" },
  { platform: "Google", model: "Gemini 2.5 Flash", usageTier: "Tier 1", category: "Text-out models", rpm: "1,000", tpm: "1,000,000", rpd: "10,000", other: "Batch: 3M tokens" },
  { platform: "Google", model: "Gemini 2.5 Flash-Lite", usageTier: "Tier 1", category: "Text-out models", rpm: "4,000", tpm: "4,000,000", rpd: "*", other: "Batch: 10M tokens" },
  { platform: "Google", model: "Gemini 2.0 Flash", usageTier: "Tier 1", category: "Text-out models", rpm: "2,000", tpm: "4,000,000", rpd: "*", other: "Batch: 10M tokens" },
  { platform: "Google", model: "Gemini 2.0 Flash-Lite", usageTier: "Tier 1", category: "Text-out models", rpm: "4,000", tpm: "4,000,000", rpd: "*", other: "Batch: 10M tokens" },
  { platform: "Google", model: "Gemini Embedding", usageTier: "Tier 1", category: "Embeddings", rpm: "3,000", tpm: "1,000,000", rpd: "*" },
  
  // Tier 2
  { platform: "Google", model: "Gemini 2.5 Pro", usageTier: "Tier 2", category: "Text-out models", rpm: "1,000", tpm: "5,000,000", rpd: "50,000", other: "Batch: 500M tokens" },
  { platform: "Google", model: "Gemini 2.5 Flash", usageTier: "Tier 2", category: "Text-out models", rpm: "2,000", tpm: "3,000,000", rpd: "100,000", other: "Batch: 400M tokens" },
  { platform: "Google", model: "Gemini 2.5 Flash-Lite", usageTier: "Tier 2", category: "Text-out models", rpm: "10,000", tpm: "10,000,000", rpd: "*", other: "Batch: 500M tokens" },
  { platform: "Google", model: "Gemini 2.0 Flash", usageTier: "Tier 2", category: "Text-out models", rpm: "10,000", tpm: "10,000,000", rpd: "*", other: "Batch: 1B tokens" },
  { platform: "Google", model: "Gemini 2.0 Flash-Lite", usageTier: "Tier 2", category: "Text-out models", rpm: "20,000", tpm: "10,000,000", rpd: "*", other: "Batch: 1B tokens" },
  { platform: "Google", model: "Gemini Embedding", usageTier: "Tier 2", category: "Embeddings", rpm: "5,000", tpm: "5,000,000", rpd: "*" },
  
  // Tier 3
  { platform: "Google", model: "Gemini 2.5 Pro", usageTier: "Tier 3", category: "Text-out models", rpm: "2,000", tpm: "8,000,000", rpd: "*", other: "Batch: 1B tokens" },
  { platform: "Google", model: "Gemini 2.5 Flash", usageTier: "Tier 3", category: "Text-out models", rpm: "10,000", tpm: "8,000,000", rpd: "*", other: "Batch: 1B tokens" },
  { platform: "Google", model: "Gemini 2.5 Flash-Lite", usageTier: "Tier 3", category: "Text-out models", rpm: "30,000", tpm: "30,000,000", rpd: "*", other: "Batch: 1B tokens" },
  { platform: "Google", model: "Gemini 2.0 Flash", usageTier: "Tier 3", category: "Text-out models", rpm: "30,000", tpm: "30,000,000", rpd: "*", other: "Batch: 5B tokens" },
  { platform: "Google", model: "Gemini 2.0 Flash-Lite", usageTier: "Tier 3", category: "Text-out models", rpm: "30,000", tpm: "30,000,000", rpd: "*", other: "Batch: 5B tokens" },
  { platform: "Google", model: "Gemini Embedding", usageTier: "Tier 3", category: "Embeddings", rpm: "10,000", tpm: "10,000,000", rpd: "*" },
];

// Groq Rate Limits
export const groqRateLimits: RateLimitData[] = [
  // Free Tier
  { platform: "Groq", model: "llama-3.1-8b-instant", usageTier: "Free", category: "Language Models", rpm: "30", tpm: "6,000", rpd: "14,400", tpd: "500,000" },
  { platform: "Groq", model: "llama-3.3-70b-versatile", usageTier: "Free", category: "Language Models", rpm: "30", tpm: "12,000", rpd: "1,000", tpd: "100,000" },
  { platform: "Groq", model: "llama-guard-4-12b", usageTier: "Free", category: "Safety Models", rpm: "30", tpm: "15,000", rpd: "14,400", tpd: "500,000" },
  { platform: "Groq", model: "gpt-oss-120b", usageTier: "Free", category: "Language Models", rpm: "30", tpm: "8,000", rpd: "1,000", tpd: "200,000" },
  { platform: "Groq", model: "gpt-oss-20b", usageTier: "Free", category: "Language Models", rpm: "30", tpm: "8,000", rpd: "1,000", tpd: "200,000" },
  { platform: "Groq", model: "whisper-large-v3", usageTier: "Free", category: "Audio Models", rpm: "20", rpd: "2,000", ash: "7,200", asd: "28,800" },
  { platform: "Groq", model: "whisper-large-v3-turbo", usageTier: "Free", category: "Audio Models", rpm: "20", rpd: "2,000", ash: "7,200", asd: "28,800" },
  
  // Developer Tier
  { platform: "Groq", model: "llama-3.1-8b-instant", usageTier: "Developer", category: "Language Models", rpm: "1,000", tpm: "250,000", rpd: "500,000" },
  { platform: "Groq", model: "llama-3.3-70b-versatile", usageTier: "Developer", category: "Language Models", rpm: "1,000", tpm: "300,000", rpd: "500,000" },
  { platform: "Groq", model: "llama-guard-4-12b", usageTier: "Developer", category: "Safety Models", rpm: "100", tpm: "30,000", rpd: "50,000", tpd: "1,000,000" },
  { platform: "Groq", model: "gpt-oss-120b", usageTier: "Developer", category: "Language Models", rpm: "1,000", tpm: "250,000", rpd: "500,000" },
  { platform: "Groq", model: "gpt-oss-20b", usageTier: "Developer", category: "Language Models", rpm: "1,000", tpm: "250,000", rpd: "500,000" },
  { platform: "Groq", model: "whisper-large-v3", usageTier: "Developer", category: "Audio Models", rpm: "300", rpd: "200,000", ash: "200,000", asd: "4,000,000" },
  { platform: "Groq", model: "whisper-large-v3-turbo", usageTier: "Developer", category: "Audio Models", rpm: "400", rpd: "200,000", ash: "400,000", asd: "4,000,000" },
];

// Combine all rate limit data
export const allRateLimitData = [...openAIRateLimits, ...googleRateLimits, ...groqRateLimits];
