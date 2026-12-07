import type { ContentLanguageId } from '../../contracts/languages.js';
import { type TutorialLabels } from '../../contracts/tutorial.js';
export declare const TUTORIAL_LABELS: Partial<Record<ContentLanguageId, TutorialLabels>>;
export declare function tutorialLabels(language?: ContentLanguageId | string | undefined): TutorialLabels;
