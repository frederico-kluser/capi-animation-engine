import type { Point, Pose } from '../../contracts/pose.js';
import type { PoseLoop } from '../loops.js';
export type DraftCollection = 'aula' | 'raciocinio' | 'mesa' | 'tempo' | 'reacoes';
export interface PoseDraft {
    collection: DraftCollection;
    label: string;
    says: string;
    cues: readonly string[];
    expressions: string;
    tableOf?: string;
    gaze?: Point;
    pose: Pose;
    loop?: PoseLoop;
}
export declare const TABLE_DRAFTS: Readonly<Record<string, PoseDraft>>;
export declare const TABLE_DRAFT_IDS: readonly string[];
