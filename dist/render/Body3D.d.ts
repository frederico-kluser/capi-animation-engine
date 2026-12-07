import { type CSSProperties, type ReactElement } from 'react';
import type { Body3DCamera, Body3DRootMode, Body3DStage, BodyMotion, BodyPose3D } from '../contracts/body3d.js';
import type { CharacterId } from '../contracts/character.js';
import type { AnchorInput } from '../contracts/state.js';
export interface Body3DProps {
    motion?: BodyMotion | null | undefined;
    timeMs?: number | undefined;
    loop?: boolean | undefined;
    pose?: BodyPose3D | undefined;
    stage?: Body3DStage | undefined;
    root?: Body3DRootMode | undefined;
    tableRest?: boolean | undefined;
    footLock?: boolean | undefined;
    camera?: Partial<Body3DCamera> | undefined;
    character?: CharacterId | undefined;
    expression?: AnchorInput['expression'];
    mouth?: AnchorInput['mouth'];
    look?: AnchorInput['look'];
    blink?: AnchorInput['blink'];
    outfit?: AnchorInput['outfit'];
    seed?: number | undefined;
    width?: number | string | undefined;
    height?: number | string | undefined;
    idPrefix?: string | undefined;
    className?: string | undefined;
    style?: CSSProperties | undefined;
}
export declare function Body3D(props: Body3DProps): ReactElement;
