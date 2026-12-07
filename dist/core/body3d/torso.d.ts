import type { BodyPose3D, Frame3, Vec3 } from '../../contracts/body3d.js';
export interface TorsoSection {
    y: number;
    w: number;
    front: number;
    back: number;
    n: number;
}
export declare const TORSO_SECTIONS: readonly TorsoSection[];
export declare const SUIT3D: {
    readonly vTop: {
        readonly dx: 56;
        readonly y: 402;
    };
    readonly vBottom: 726;
    readonly cutFrom: 772;
    readonly cutHem: 84;
    readonly hemY: 905;
    readonly button: {
        readonly dx: 0;
        readonly y: 749;
        readonly r: 9;
    };
    readonly lift: {
        readonly lapel: 7;
        readonly collar: 6;
        readonly tie: 5;
        readonly knot: 9;
        readonly flap: 4;
        readonly welt: 3;
    };
    readonly shirtInset: 7;
};
export declare function openingAt(y: number): number;
export interface SuitPanel {
    id: string;
    points: ReadonlyArray<readonly [number, number]>;
    on: 'shirt' | 'jacket';
    lift: number;
}
export declare const SUIT3D_PANELS: readonly SuitPanel[];
export declare function sectionAt(y: number): TorsoSection;
export declare function torsoFrameAt(pose: Pick<BodyPose3D, 'chest' | 'pelvis'>, y: number): {
    frame: Frame3;
    localY: number;
};
export declare function sectionPoint(frame: Frame3, localY: number, x: number, z: number): Vec3;
export declare function sectionDir(frame: Frame3, x: number, z: number): Vec3;
export declare function sectionOutline(s: TorsoSection, count?: number): Array<{
    x: number;
    z: number;
    nx: number;
    nz: number;
}>;
export declare function frontAt(s: TorsoSection, dx: number): {
    z: number;
    nx: number;
    nz: number;
};
