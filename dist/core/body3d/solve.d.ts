import type { BodyMotion, BodyPose3D, Body3DSolveOptions, Body3DStage } from '../../contracts/body3d.js';
export declare function solveBodyPose(motion: BodyMotion, timeMs: number, options?: Body3DSolveOptions, loop?: boolean): BodyPose3D;
export declare function restBodyPose(stage?: Body3DStage): BodyPose3D;
export declare const floorOf: (stage: 'standing' | 'seated') => number;
