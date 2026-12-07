import type { BodyMotion, SourceClip } from '../../contracts/body3d.js';
export interface RetargetOptions {
    name?: string;
}
export declare function retargetClip(clip: SourceClip, options?: RetargetOptions): BodyMotion;
