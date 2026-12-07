import type { BodyMotion, BodyPose3D, Frame3, LimbSide, Quat, Vec3 } from '../../contracts/body3d.js';
import { quatConj } from './vec.js';
export interface MotionSample {
    root: Vec3;
    pelvis: Quat;
    chest: Quat;
    head: Quat;
    spineLow: Vec3;
    spineHigh: Vec3;
    neck: Vec3;
    arms: Record<LimbSide, {
        shoulder: Vec3;
        upper: Vec3;
        lower: Vec3;
        hand: Quat;
        fingers: number[] | null;
    }>;
    legs: Record<LimbSide, {
        upper: Vec3;
        lower: Vec3;
        foot: Quat;
        contact: number;
    }>;
    heading: number;
}
export declare function motionFrameAt(motion: BodyMotion, timeMs: number, loop?: boolean): number;
export declare function sampleMotion(motion: BodyMotion, timeMs: number, loop?: boolean): MotionSample;
export declare function rotateSample(s: MotionSample, q: Quat): MotionSample;
export declare const yawQuat: (angle: number) => Quat;
export declare function applyRootMode(s: MotionSample, mode: 'inPlace' | 'turnInPlace' | 'free'): MotionSample;
export declare const BODY3D_ANKLE_FLOOR_Y: number;
export declare const hipCenterOf: (s: MotionSample) => Vec3;
export declare function buildStanding(s: MotionSample): BodyPose3D;
export declare function buildFrom(s: MotionSample, pelvis: Frame3, legs?: BodyPose3D['legs']): BodyPose3D;
export declare function soleLowestY(foot: Frame3): number;
export declare const invQuat: typeof quatConj;
