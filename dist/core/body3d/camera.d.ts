import type { Body3DCamera, Body3DStage, Vec3 } from '../../contracts/body3d.js';
import { type Mat3 } from './vec.js';
export interface Body3DView {
    camera: Body3DCamera;
    m: Mat3;
    at: (p: Vec3) => Vec3;
    dir: (v: Vec3) => Vec3;
    toModel: (v: Vec3) => Vec3;
    light: Vec3;
    lightModel: Vec3;
    viewModel: Vec3;
}
export declare function viewMatrix(yawDeg: number, pitchDeg: number): Mat3;
export declare function makeBody3DView(camera: Body3DCamera, light: Vec3): Body3DView;
export declare const BODY3D_CAMERAS: Readonly<Record<Body3DStage, Body3DCamera>>;
export declare const BODY3D_SCREEN: Readonly<Record<Body3DStage, {
    x: number;
    y: number;
}>>;
