import type { BodyFileFormat, BodyFileImport, BodyMotion } from '../../contracts/body3d.js';
import { type RetargetOptions } from './retarget.js';
export declare const BODY_FILE_EXTENSIONS: readonly ['.bvh', '.fbx', '.glb', '.gltf', '.vrma'];
export declare function detectBodyFileFormat(bytes: Uint8Array, fileName?: string): BodyFileFormat | null;
export declare function importBodyFile(bytes: Uint8Array, fileName?: string): BodyFileImport;
export interface LoadedBodyMotions {
    format: BodyFileFormat;
    motions: BodyMotion[];
    warnings: string[];
}
export declare function loadBodyMotions(bytes: Uint8Array, fileName?: string, options?: RetargetOptions): LoadedBodyMotions;
