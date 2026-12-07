import type { Vec3 } from '../../contracts/body3d.js';
export interface TwoBoneSolution {
    mid: Vec3;
    end: Vec3;
    clamped: boolean;
}
export declare function solveTwoBone(root: Vec3, target: Vec3, a: number, b: number, pole: Vec3, minReach?: number): TwoBoneSolution;
export declare function bendOf(root: Vec3, mid: Vec3, end: Vec3): Vec3;
export declare function limbStretch(root: Vec3, mid: Vec3, end: Vec3): {
    a: number;
    b: number;
    reach: number;
};
export declare const angleBetween: (u: Vec3, v: Vec3) => number;
