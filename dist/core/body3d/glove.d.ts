import type { BodyArm3D, LimbSide, Vec3 } from '../../contracts/body3d.js';
import type { Body3DView } from './camera.js';
export declare const GLOVE_REST_CURL: readonly number[];
export declare function gloveLocal(curls: readonly number[], t: 1 | -1): Vec3[];
export declare function gloveJoints(arm: BodyArm3D, side: LimbSide, view: Body3DView): number[];
export declare const GLOVE_PALM_CENTER: Vec3;
