import type { ReactElement } from 'react';
import type { Body3DStage } from '../../contracts/body3d.js';
import type { CharacterSpec } from '../../contracts/character.js';
import type { ResolvedFace } from '../../contracts/face.js';
import { type Outfit } from '../../contracts/outfit.js';
import { type Body3DProjection } from '../../core/body3d/project.js';
import { type Palette } from '../palette.js';
export interface Body3DArtProps {
    body: Body3DProjection;
    stage: Body3DStage;
    ids: (local: string) => string;
    face: ResolvedFace;
    outfit?: Outfit | undefined;
    character?: CharacterSpec | undefined;
    palette?: Palette | undefined;
    furniture?: boolean | undefined;
}
export declare function Body3DArt({ body, stage, ids, face, outfit, character, palette, furniture }: Body3DArtProps): ReactElement;
