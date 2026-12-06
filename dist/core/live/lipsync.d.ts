import type { MouthShape } from '../../contracts/face.js';
import { VoiceMouth, analyzeVoiceFrame, type VoiceFeatures, type VoiceMouthOptions, type VoiceMouthState } from '../capture/voice.js';
export interface LipsyncAudioFrame {
    samples: ArrayLike<number>;
    sampleRate: number;
}
export declare function mouthFromVoiceMouth(state: Pick<VoiceMouthState, 'open' | 'round' | 'wide'>): Partial<MouthShape>;
export interface LipsyncFrame extends VoiceMouthState {
    mouth: Partial<MouthShape>;
}
export interface VoiceLipsyncOptions extends VoiceMouthOptions {
    sampleRate?: number;
}
export declare class VoiceLipsync {
    readonly sampleRate: number;
    private readonly mouth;
    constructor(options?: VoiceLipsyncOptions);
    push(samples: ArrayLike<number>, timeMs: number): LipsyncFrame;
    reset(): void;
}
export { analyzeVoiceFrame, VoiceMouth };
export type { VoiceFeatures, VoiceMouthState, VoiceMouthOptions };
