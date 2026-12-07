import type { Point } from '../../contracts/pose.js';
import { type BoxDims, type BoxProjection } from './box3d.js';
import type { Point3 } from './solid.js';
export declare function roundedHull(hull: readonly Point[], r: number): Point[];
export declare function projectRoundedBox(dims: BoxDims, turnDeg: number, nodDeg: number, round: number): BoxProjection;
export declare function roundedBoxWarp(dims: BoxDims, round: number): (p: Point3) => Point3;
