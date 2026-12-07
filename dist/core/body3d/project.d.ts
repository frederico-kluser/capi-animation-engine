import type { BodyPose3D, LimbSide, Vec3 } from '../../contracts/body3d.js';
import { type HeadPose, type Point, type Side } from '../../contracts/pose.js';
import type { Body3DView } from './camera.js';
import { type SuitPanel } from './torso.js';
import { type Tube } from './tube.js';
export declare const TORSO_RING_YS: readonly number[];
export declare const TORSO_RING_POINTS = 44;
export declare const TORSO_LIGHT: {
    readonly shade: -0.28;
    readonly soft: -0.17;
};
export interface FrontPoint {
    p: Vec3;
    facing: number;
}
export interface ProjectedTorso {
    silhouette: string;
    slices: Vec3[][];
    shade: string;
    soft: string;
    rims: string[];
    inFrontOf: (tube: Tube) => string;
    backSeam: string | null;
    vent: string | null;
    front: (dx: number, y: number, inset?: number, lift?: number) => FrontPoint;
    facing: number;
    depthCenter: number;
    depthFront: number;
}
export declare function projectTorso(pose: BodyPose3D, view: Body3DView): ProjectedTorso;
export interface ProjectedPanel {
    id: string;
    on: SuitPanel['on'];
    d: string;
    lift: number;
}
export interface ProjectedSuit {
    shirt: string;
    panels: ProjectedPanel[];
    button: {
        c: Point;
        r: number;
    } | null;
}
export declare function projectSuit(torso: ProjectedTorso): ProjectedSuit;
export interface ProjectedHead {
    head: HeadPose & {
        center: Point;
    };
    depth: number;
    back: boolean;
    round: number;
}
export declare const HEAD_ROUND: {
    readonly max: 72;
    readonly from: 50;
    readonly to: 80;
};
export declare function headRound(turnDeg: number, nodDeg: number): number;
export declare function projectHead(pose: BodyPose3D, view: Body3DView): ProjectedHead;
export interface ProjectedNeck {
    column: Point[];
    shade: Point[];
}
export declare function projectNeck(pose: BodyPose3D, view: Body3DView, torso: ProjectedTorso): ProjectedNeck;
export interface ProjectedArm {
    side: LimbSide;
    art: Side;
    upper: Tube;
    fore: Tube;
    cuff: Tube;
    glove: number[];
    wrist: Point;
    foreAngle: number;
    model: {
        shoulder: Vec3;
        elbow: Vec3;
        wrist: Vec3;
        hand: Vec3;
    };
    depth: {
        shoulder: number;
        elbow: number;
        wrist: number;
        hand: number;
    };
    upperOver: string;
    upperFront: boolean;
    foreFront: boolean;
    handFront: boolean;
    handFirst: boolean;
    rest: number;
}
export interface Ball {
    c: Vec3;
    r: number;
}
export declare const PELVIS_BALLS: ReadonlyArray<{
    p: Vec3;
    r: number;
}>;
export declare const SHOE: {
    readonly balls: readonly [{
        readonly p: {
            readonly x: 0;
            readonly y: -8;
            readonly z: -4;
        };
        readonly r: 36;
    }, {
        readonly p: {
            readonly x: 0;
            readonly y: 16;
            readonly z: -32;
        };
        readonly r: 30;
    }, {
        readonly p: {
            readonly x: 0;
            readonly y: 0;
            readonly z: 50;
        };
        readonly r: 36;
    }, {
        readonly p: {
            readonly x: 24;
            readonly y: 18;
            readonly z: 96;
        };
        readonly r: 28;
    }, {
        readonly p: {
            readonly x: -24;
            readonly y: 18;
            readonly z: 96;
        };
        readonly r: 28;
    }, {
        readonly p: {
            readonly x: 0;
            readonly y: 18;
            readonly z: 134;
        };
        readonly r: 28;
    }];
    readonly soleY: 46;
    readonly sole: {
        readonly thick: 11;
        readonly out: 3;
    };
    readonly heel: -62;
    readonly toe: 162;
    readonly halfBall: 52;
    readonly halfHeel: 32;
};
export declare function shoePoints(): Vec3[];
export interface ProjectedShoe {
    balls: Ball[];
    sole: Point[];
    glint: Point;
    depth: number;
}
export interface ProjectedLeg {
    side: LimbSide;
    thigh: Tube;
    shin: Tube;
    shoe: ProjectedShoe;
    crease: Point[] | null;
    sole: Vec3;
    contact: number;
    model: {
        hip: Vec3;
        knee: Vec3;
        ankle: Vec3;
        shoe: Vec3[];
    };
    depth: number;
    front: boolean;
}
export interface ProjectedPelvis {
    balls: Ball[];
    model: Array<{
        p: Vec3;
        r: number;
    }>;
}
export interface Body3DProjection {
    view: Body3DView;
    pose: BodyPose3D;
    torso: ProjectedTorso;
    suit: ProjectedSuit;
    head: ProjectedHead;
    neck: ProjectedNeck;
    arms: Record<LimbSide, ProjectedArm>;
    pelvis: ProjectedPelvis;
    legs: Record<LimbSide, ProjectedLeg>;
}
export declare function projectBody(pose: BodyPose3D, view: Body3DView): Body3DProjection;
