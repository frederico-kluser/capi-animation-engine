import { type ContentLanguageId } from '../../contracts/languages.js';
export declare const TRACK_TEMPO: {
    readonly min: 0.75;
    readonly max: 1.25;
};
export declare const PROOF_TOLERANCE = 0.08;
export declare const CHARS_PER_SECOND: Readonly<Record<ContentLanguageId, number>>;
export declare const charsPerSecondOf: (language: ContentLanguageId, measured?: number) => number;
export declare function countSpeechChars(text: string): number;
export declare function estimateSpeechMs(text: string, language: ContentLanguageId, measured?: number): number;
export interface ParagraphBudget {
    index: number;
    source: [number, number];
    budgetMs: number;
}
export declare function paragraphBudgets(words: ReadonlyArray<{
    startMs: number;
    endMs: number;
    paragraph: number;
}>): ParagraphBudget[];
export interface FitVerdict {
    ratio: number;
    tempo: number;
    fits: boolean;
    direction: 'ok' | 'shorten' | 'lengthen';
    targetMs: number;
}
export declare function fitVerdict(measuredMs: number, budgetMs: number, tempo?: Readonly<{
    min: number;
    max: number;
}>): FitVerdict;
export interface FitProof {
    index: number;
    budgetMs: number;
    estimateMs: number;
    declaredMs?: number;
    deviation: number;
    proven: boolean;
}
export declare function proveFit(input: {
    index: number;
    text: string;
    budgetMs: number;
    language: ContentLanguageId;
    declaredSeconds?: number;
    tolerance?: number;
    charsPerSecond?: number;
}): FitProof;
export declare const seconds: (ms: number) => string;
export declare function budgetLines(budgets: readonly ParagraphBudget[], language: ContentLanguageId, tolerance?: number, charsPerSecond?: number): string[];
export declare function buildTimedTranslationMessages(input: {
    paragraphs: readonly string[];
    budgets: readonly ParagraphBudget[];
    source: ContentLanguageId;
    target: ContentLanguageId;
    title?: string;
    tone?: string;
    charsPerSecond?: number;
}): {
    system: string;
    user: string;
};
export declare function buildAdaptationMessages(input: {
    sourceParagraph: string;
    currentText: string;
    language: ContentLanguageId;
    budgetMs: number;
    measuredMs: number;
    ratio: number;
    direction: 'shorten' | 'lengthen';
    estimated?: boolean;
}): {
    system: string;
    user: string;
};
export interface TimedParagraph {
    text: string;
    seconds?: number;
}
export declare function parseTimedParagraphs(content: string, count: number): {
    paragraphs: TimedParagraph[] | null;
    problem?: string;
};
export declare function parseAdaptedParagraph(content: string): {
    paragraph: TimedParagraph | null;
    problem?: string;
};
