import type { ReactElement, ReactNode } from 'react';
import { type Point, type Side, type SolvedArm } from '../contracts/pose.js';
import { type CoatKind } from './coat.js';
import { type VictorianSleevePattern } from './victorian-dress.js';
export interface SleeveTone {
    base: string;
    shade: string;
    rim: string;
    edge: string;
}
export interface CuffWear {
    kind: 'plain' | 'rib';
    fill: string;
    edge: string;
    shade: string;
}
export type SleevePattern = {
    kind: 'check';
    dark: string;
    light: string;
} | {
    kind: 'stripes';
    color: string;
} | VictorianSleevePattern;
export interface SleeveWear {
    tone: SleeveTone;
    pattern?: SleevePattern | undefined;
    cuff: CuffWear | null;
    short?: {
        to: number;
        flare: number;
        band?: {
            color: string;
            width: number;
        } | undefined;
    } | undefined;
    skin: SleeveTone;
    coat?: CoatKind | undefined;
}
export declare const BARE_ARM_SCALE = 0.8;
export interface Bone {
    a: Point;
    ra: number;
    b: Point;
    rb: number;
}
export declare const bonePath: (bone: Bone) => string;
export declare const forearmPath: (arm: SolvedArm, sleeve?: SleeveWear) => string;
export declare const upperArmPath: (arm: SolvedArm) => string;
export declare function SleeveBone(props: {
    bone: Bone;
    clipId: string;
    tone?: Pick<SleeveTone, 'base' | 'shade' | 'rim'> | undefined;
    shape?: string | undefined;
    pattern?: ReactNode;
    children?: ReactNode;
}): ReactElement;
export declare const SLEEVE_CHECK: {
    readonly step: 44;
    readonly band: 15;
    readonly thread: 3;
    readonly dark: 0.4;
    readonly light: 0.45;
};
export interface SleeveProps {
    arm: SolvedArm;
    side: Side;
    ids: (local: string) => string;
    sleeve?: SleeveWear | undefined;
}
export declare function ArmInk({ arm, sleeve }: {
    arm: SolvedArm;
    sleeve?: SleeveWear | undefined;
}): ReactElement;
export declare function UpperArm({ arm, side, ids, sleeve }: SleeveProps): ReactElement;
export declare function UpperArmInk({ arm, sleeve }: {
    arm: SolvedArm;
    sleeve?: SleeveWear | undefined;
}): ReactElement;
export declare function Forearm({ arm, side, ids, ink, sleeve }: SleeveProps & {
    ink: boolean;
}): ReactElement;
export declare function CuffArt({ arm, sleeve }: {
    arm: SolvedArm;
    sleeve?: SleeveWear | undefined;
}): ReactElement | null;
