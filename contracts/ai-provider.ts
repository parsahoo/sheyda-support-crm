// AiProvider contract (D-24). Every implementation lives behind this interface.
// Inputs MUST already be masked by `maskPii()` — the provider never receives phone, name,
// national id, card number or tracking code. Implementations: `mock`, `live` (selected by AI_ADAPTER).

export type CategoryCode = 'C1' | 'C2' | 'B1' | 'B3' | 'B4' | 'TV' | 'F2' | 'UNK';

export interface MaskedText {
  readonly text: string; // tokens like ⟨PHONE_1⟩, ⟨CARD_1⟩, ⟨TRACKING_1⟩
  readonly masked: true;
}

export interface RetrievedSource {
  readonly kbItemId: string;
  readonly version: number;
  readonly answer: string;
  readonly score: number; // cosine similarity 0..1
}

export interface ReplySuggestion {
  readonly text: string;
  readonly sourceKbItemId: string | null; // null => UI shows warning only (FR-AI-03)
  readonly confidence: number; // 0..1
  readonly modelVersion: string;
}

export interface CategorySuggestion {
  readonly category: CategoryCode;
  readonly confidence: number;
  readonly modelVersion: string;
}

export interface AiProvider {
  /** 1024-dim embedding for KbQuestion.embedding and learning clusters. */
  embed(input: readonly MaskedText[]): Promise<readonly number[][]>;
  /** Grounded reply from retrieved live sources only (L9). Must return sourceKbItemId of a provided source or null. */
  suggestReply(conversation: MaskedText, sources: readonly RetrievedSource[]): Promise<ReplySuggestion>;
  suggestCategory(conversation: MaskedText): Promise<CategorySuggestion>;
  /** Generalize an agent answer for learning (L2, L3). */
  generalize(answer: MaskedText): Promise<MaskedText>;
  /** Persian speech to text (v3). Returns masked segments. */
  transcribe?(audio: ArrayBuffer, lang: 'fa'): Promise<readonly { side: 'agent' | 'customer'; text: string; t: number }[]>;
}

/** Timeout and circuit-breaker contract shared by all adapters. */
export const AI_TIMEOUT_MS = 4000;
export const AI_MIN_CONFIDENCE = 0.7;
