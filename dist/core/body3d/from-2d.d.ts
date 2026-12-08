import type { Body3DCamera, BodyPose3D, Frame3, LimbSide } from '../../contracts/body3d.js';
import { type HandMorph, type HandShape, type Point } from '../../contracts/pose.js';
import type { ResolvedAnchorState } from '../../contracts/state.js';
export declare const SEAT3D_YAW: 14;
export declare const SEAT3D_PITCH = 10;
export declare const SEAT3D_SCREEN: Point;
export declare function seatCamera3D(mirror: boolean): Body3DCamera;
export declare const ARM_SCALE: number;
export declare function fingerCurls(shape: HandShape, morph?: HandMorph): number[];
export declare function turnNodTilt(turnDeg: number, nodDeg: number, tiltDeg: number): Frame3;
export interface Neighbor2D {
    state: ResolvedAnchorState;
    arm: number;
    hand: number;
    rest: number;
}
export declare const SMOOTH_FRAMES: {
    readonly arm: 5;
    readonly hand: 9;
    readonly rest: 12;
};
export declare function bodyPoseFrom2D(state: ResolvedAnchorState, camera: Body3DCamera, neighbors?: readonly Neighbor2D[]): BodyPose3D;
export declare function bodyPoseFrom2DAt(stateAt: (frame: number) => ResolvedAnchorState, frame: number, camera: Body3DCamera): BodyPose3D;
export declare function wristScreenError(pose: BodyPose3D, state: ResolvedAnchorState, camera: Body3DCamera): Record<LimbSide, number>;
