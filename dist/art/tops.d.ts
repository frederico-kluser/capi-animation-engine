import type { ReactElement } from 'react';
import type { CharacterId } from '../contracts/character.js';
import { type Outfit, type TopColorId, type TopId } from '../contracts/outfit.js';
import { type SolvedPose } from '../contracts/pose.js';
import { type SleeveTone, type SleeveWear } from './arm.js';
import { type Palette } from './palette.js';
import { type SuitTone, type TorsoShade } from './torso.js';
export type TopTone = SleeveTone;
export declare const TOP_TONES: Record<TopColorId, TopTone>;
interface SleeveStyle {
    length: 'long' | {
        to: number;
        flare: number;
        band?: 'shade' | 'trim' | undefined;
    };
    cuff: 'shirt' | 'fabric' | 'rib' | 'none';
    fabric?: 'shirt' | undefined;
    pattern?: 'check' | 'stripes' | 'victorian' | undefined;
}
export declare const TOP_SLEEVES: Record<TopId, SleeveStyle>;
export interface Wear {
    top: TopId;
    color: TopColorId;
    tone: TopTone;
    trim: {
        base: string;
        shade: string;
    };
    inner: TopTone;
    tie: {
        base: string;
        shade: string;
    };
    neck: {
        base: string;
        shade: string;
    };
    sleeve: SleeveWear;
    suit?: SuitTone | undefined;
    badge?: ChestBadgeId | undefined;
}
export type ChestBadgeId = 'tux';
export interface CharacterWardrobe {
    suit?: {
        color: TopColorId;
        jacketTone?: TopTone;
        tie: {
            base: string;
            shade: string;
        };
        tieStripe?: string;
        tieDots?: string;
        vest?: {
            base: string;
            shade: string;
        };
        button?: string;
        necktab?: boolean;
        navyInsignia?: boolean;
    };
    badge?: ChestBadgeId;
}
export declare const CHARACTER_WARDROBE: Partial<Record<CharacterId, CharacterWardrobe>>;
export declare function wearOf(outfit: Pick<Outfit, 'top' | 'topColor'> | undefined, palette?: Palette, character?: CharacterId): Wear | undefined;
export interface WearProps {
    wear: Wear | undefined;
    turn: number;
    accompany?: number | undefined;
    ids: (local: string) => string;
    shade: TorsoShade;
}
export declare function WearInk(props: WearProps): ReactElement;
export declare function WearBack(props: WearProps): ReactElement;
export declare function WearNeck({ wear, pose, palette }: {
    wear: Wear | undefined;
    pose: SolvedPose;
    palette?: Palette | undefined;
}): ReactElement;
export declare function WearFront(props: WearProps): ReactElement;
export {};
