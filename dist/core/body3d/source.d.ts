import type { Quat, SourceClip, Vec3 } from '../../contracts/body3d.js';
import { type Affine } from './vec.js';
export declare function sourceLocal(clip: SourceClip, frame: number, joint: number): {
    t: Vec3;
    r: Quat;
    s: Vec3;
};
export declare function sourceWorld(clip: SourceClip, frame: number): Affine[];
export declare function sourceRestWorld(clip: SourceClip): Affine[];
export declare const sourcePositions: (clip: SourceClip, frame: number) => Vec3[];
export declare function restFilledTracks(joints: SourceClip['joints'], frames: number, withScales: boolean): {
    rotations: Float32Array;
    translations: Float32Array;
    scales?: Float32Array;
};
export declare function writeLocal(tracks: {
    rotations: Float32Array;
    translations: Float32Array;
    scales?: Float32Array | undefined;
}, jointCount: number, frame: number, joint: number, value: {
    t?: Vec3 | undefined;
    r?: Quat | undefined;
    s?: Vec3 | undefined;
}): void;
export declare function topologicalOrder(parents: readonly number[]): {
    order: number[];
    remap: number[];
};
