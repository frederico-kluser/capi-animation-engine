import type { ReactElement } from 'react';
import { VoiceLipsync, type LipsyncFrame, type VoiceLipsyncOptions } from '../../core/live/lipsync.js';
import { type AnchorProps } from '../../render/Anchor.js';
export declare const MIC_FFT_SIZE = 2048;
export declare const MIC_LIPSYNC_FPS = 30;
export interface Microphone {
    readonly context: AudioContext;
    readonly stream: MediaStream;
    readonly analyser: AnalyserNode;
    stop(): void;
}
export interface MicrophoneOptions {
    deviceId?: string;
    fftSize?: number;
    audioContext?: AudioContext;
}
export interface AnalyserLike {
    getFloatTimeDomainData(array: Float32Array): void;
    readonly context?: {
        sampleRate: number;
    };
}
export declare function openMicrophone(options?: MicrophoneOptions): Promise<Microphone>;
export declare class AnalyserLipsync {
    private readonly buffer;
    private readonly lipsync;
    private readonly analyser;
    constructor(analyser: AnalyserLike, lipsync: VoiceLipsync);
    read(timeMs: number): LipsyncFrame;
    reset(): void;
}
export declare function createAnalyserLipsync(analyser: AnalyserLike, options?: VoiceLipsyncOptions): AnalyserLipsync;
export interface MicrophoneLipsync {
    readonly microphone: Microphone;
    read(timeMs: number): LipsyncFrame;
    stop(): void;
}
export declare function startMicrophoneLipsync(options?: MicrophoneOptions & VoiceLipsyncOptions): Promise<MicrophoneLipsync>;
export interface UseMicrophoneLipsyncOptions extends MicrophoneOptions, VoiceLipsyncOptions {
    fps?: number;
}
export interface UseMicrophoneLipsync {
    frame: LipsyncFrame | null;
    running: boolean;
    error: string | null;
    start(): void;
    stop(): void;
}
export declare function useMicrophoneLipsync(options?: UseMicrophoneLipsyncOptions): UseMicrophoneLipsync;
export type AnchorMicAnchorProps = Omit<AnchorProps, 'mouth' | 'speech' | 'capture' | 'timeline' | 'frame' | 'fps'>;
export interface AnchorMicProps extends AnchorMicAnchorProps {
    sensitivity?: number;
    gateDb?: number;
    started?: boolean;
    autoStart?: boolean;
    fps?: number;
    onFrame?: (frame: LipsyncFrame) => void;
    onError?: (message: string) => void;
}
export declare function AnchorMic(props: AnchorMicProps): ReactElement;
