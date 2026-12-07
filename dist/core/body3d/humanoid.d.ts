import type { FingerName, HumanBoneName, HumanoidMap, LimbSide, SourceJoint, Vec3 } from '../../contracts/body3d.js';
export declare const BODY3D_RIG: {
    readonly pelvis: {
        readonly x: 500;
        readonly y: 836;
        readonly z: 0;
    };
    readonly chest: {
        readonly x: 500;
        readonly y: 600;
        readonly z: 0;
    };
    readonly neckBase: {
        readonly x: 500;
        readonly y: 426;
        readonly z: -6;
    };
    readonly neckTop: {
        readonly x: 500;
        readonly y: number;
        readonly z: 0;
    };
    readonly headCenterLocal: {
        readonly x: 0;
        readonly y: number;
        readonly z: 0;
    };
    readonly shoulderLocal: {
        readonly x: 140;
        readonly y: -96;
        readonly z: -4;
    };
    readonly clavicleLocal: {
        readonly x: 40;
        readonly y: -158;
        readonly z: -4;
    };
    readonly arm: {
        readonly upper: 190;
        readonly fore: 172;
    };
    readonly hipLocal: {
        readonly x: 70;
        readonly y: 16;
        readonly z: 0;
    };
    readonly leg: {
        readonly upper: 205;
        readonly lower: 190;
        readonly ankleHeight: 46;
        readonly toe: 160;
        readonly heel: 60;
    };
    readonly radius: {
        readonly shoulder: 46;
        readonly elbow: 42;
        readonly wrist: 34;
        readonly hip: 72;
        readonly knee: 63;
        readonly ankle: 57;
        readonly neck: number;
    };
};
export declare const BODY3D_LEG: number;
export declare const BODY3D_FLOOR_Y: number;
export declare const BODY3D_SPINE: {
    readonly low: number;
    readonly high: number;
    readonly neck: number;
};
export declare const BODY3D_CLAVICLE: number;
export declare const SIDE_SIGN: Readonly<Record<LimbSide, 1 | -1>>;
export declare const sided: (p: Vec3, side: LimbSide) => Vec3;
export interface NormalizedName {
    base: string;
    side: LimbSide | null;
}
export declare function normalizeBoneName(raw: string): NormalizedName;
export type FingerChains = Partial<Record<FingerName, number[]>>;
export interface HumanoidMapping {
    map: HumanoidMap;
    fingers: Record<LimbSide, FingerChains>;
    warnings: string[];
}
export declare function mapHumanoid(joints: readonly SourceJoint[], given?: HumanoidMap): HumanoidMapping;
export declare const REQUIRED_BONES: readonly HumanBoneName[];
