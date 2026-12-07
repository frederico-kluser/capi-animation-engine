import type { Vec3 } from '../../contracts/body3d.js';
import type { Point } from '../../contracts/pose.js';
export interface Tube {
    a: Vec3;
    ra: number;
    b: Vec3;
    rb: number;
}
export interface TubeLight {
    n: Point;
    u: Point;
    from: number;
    strength: number;
    rim: number;
    pointing: number;
}
export declare function tubeLight(t: Tube, light: Vec3): TubeLight;
export declare function hemTubePath(t: Tube, light: Pick<TubeLight, 'u' | 'pointing'>): string;
export declare function tubePart(t: Tube, from: number, to: number): Tube;
export declare function tubeFrontAt(t: Tube, p: Point, grow?: number): number;
export declare const tubeDepth: (t: Tube) => number;
