import type { ReactElement } from 'react';
import type { Body3DCamera } from '../contracts/body3d.js';
import type { PodcastMicId } from '../contracts/set.js';
import type { AnchorInput, AnchorView } from '../contracts/state.js';
import type { AnchorProps } from './Anchor.js';
export declare function viewCamera3D(base: Body3DCamera, view: AnchorView | undefined, mirror: boolean): Body3DCamera;
export interface Seat3DProps {
    input: AnchorInput;
    viewBox?: string | undefined;
    width: number | string;
    height: number | string;
    idPrefix: string;
    title?: string | undefined;
    furniture?: boolean | undefined;
    mic?: boolean | undefined;
}
export declare function Seat3D(props: Seat3DProps): ReactElement;
export declare function micDrop(camera: Body3DCamera, model: PodcastMicId, mirror: boolean): number | null;
export declare function seatInput(anchor: AnchorProps): AnchorInput;
