export interface Vec3 {
    x: number;
    y: number;
    z: number;
}
export interface Quat {
    x: number;
    y: number;
    z: number;
    w: number;
}
export interface Frame3 {
    origin: Vec3;
    x: Vec3;
    y: Vec3;
    z: Vec3;
}
export type LimbSide = 'left' | 'right';
export declare const LIMB_SIDES: readonly ["left", "right"];
export declare const HUMAN_BONES: readonly ['hips', 'spine', 'chest', 'upperChest', 'neck', 'head', 'leftShoulder', 'leftUpperArm', 'leftLowerArm', 'leftHand', 'rightShoulder', 'rightUpperArm', 'rightLowerArm', 'rightHand', 'leftUpperLeg', 'leftLowerLeg', 'leftFoot', 'leftToes', 'rightUpperLeg', 'rightLowerLeg', 'rightFoot', 'rightToes', 'leftThumbMetacarpal', 'leftThumbProximal', 'leftThumbDistal', 'leftIndexProximal', 'leftIndexIntermediate', 'leftIndexDistal', 'leftMiddleProximal', 'leftMiddleIntermediate', 'leftMiddleDistal', 'leftRingProximal', 'leftRingIntermediate', 'leftRingDistal', 'leftLittleProximal', 'leftLittleIntermediate', 'leftLittleDistal', 'rightThumbMetacarpal', 'rightThumbProximal', 'rightThumbDistal', 'rightIndexProximal', 'rightIndexIntermediate', 'rightIndexDistal', 'rightMiddleProximal', 'rightMiddleIntermediate', 'rightMiddleDistal', 'rightRingProximal', 'rightRingIntermediate', 'rightRingDistal', 'rightLittleProximal', 'rightLittleIntermediate', 'rightLittleDistal'];
export type HumanBoneName = (typeof HUMAN_BONES)[number];
export declare const FINGERS: readonly ['thumb', 'index', 'middle', 'ring', 'little'];
export type FingerName = (typeof FINGERS)[number];
export type HumanoidMap = Partial<Record<HumanBoneName, number>>;
export type BodyFileFormat = 'bvh' | 'fbx' | 'gltf' | 'vrma';
export declare const BODY_FILE_FORMATS: readonly ["bvh", "fbx", "gltf", "vrma"];
export interface SourceJoint {
    name: string;
    parent: number;
    restT: Vec3;
    restR: Quat;
    restS: Vec3;
}
export interface SourceClip {
    format: BodyFileFormat;
    name: string;
    fps: number;
    frames: number;
    joints: SourceJoint[];
    rotations: Float32Array;
    translations: Float32Array;
    scales?: Float32Array | undefined;
    humanoid?: HumanoidMap | undefined;
    unitMeters?: number | undefined;
    warnings: string[];
}
export interface BodyMotionChannels {
    root: Float32Array;
    pelvis: Float32Array;
    chest: Float32Array;
    spineLow: Float32Array;
    spineHigh: Float32Array;
    neck: Float32Array;
    head: Float32Array;
    leftShoulder: Float32Array;
    leftUpperArm: Float32Array;
    leftLowerArm: Float32Array;
    leftHand: Float32Array;
    rightShoulder: Float32Array;
    rightUpperArm: Float32Array;
    rightLowerArm: Float32Array;
    rightHand: Float32Array;
    leftUpperLeg: Float32Array;
    leftLowerLeg: Float32Array;
    leftFoot: Float32Array;
    rightUpperLeg: Float32Array;
    rightLowerLeg: Float32Array;
    rightFoot: Float32Array;
    leftFingers?: Float32Array | undefined;
    rightFingers?: Float32Array | undefined;
    leftContact: Float32Array;
    rightContact: Float32Array;
    heading: Float32Array;
}
export interface BodyMotionReport {
    mapped: Partial<Record<HumanBoneName, string>>;
    missing: HumanBoneName[];
    legLength: number;
    reference: 'rest' | 'frame0';
    facingDeg: number;
    fingers: boolean;
    warnings: string[];
}
export interface BodyMotion {
    version: 1;
    name: string;
    format: BodyFileFormat;
    fps: number;
    frames: number;
    durationMs: number;
    channels: BodyMotionChannels;
    report: BodyMotionReport;
}
export interface BodyArm3D {
    clavicle: Vec3;
    shoulder: Vec3;
    elbow: Vec3;
    wrist: Vec3;
    hand: Frame3;
    fingers?: readonly number[] | undefined;
    rest: number;
}
export interface BodyLeg3D {
    hip: Vec3;
    knee: Vec3;
    ankle: Vec3;
    foot: Frame3;
    contact: number;
}
export interface BodyPose3D {
    pelvis: Frame3;
    chest: Frame3;
    neckBase: Vec3;
    neckTop: Vec3;
    head: Frame3;
    arms: Record<LimbSide, BodyArm3D>;
    legs: Record<LimbSide, BodyLeg3D>;
    floorY: number;
}
export type Body3DStage = 'standing' | 'seated';
export declare const BODY3D_STAGES: readonly ["standing", "seated"];
export type Body3DRootMode = 'inPlace' | 'turnInPlace' | 'free';
export declare const BODY3D_ROOT_MODES: readonly ["inPlace", "turnInPlace", "free"];
export interface Body3DSolveOptions {
    stage?: Body3DStage | undefined;
    root?: Body3DRootMode | undefined;
    tableRest?: boolean | undefined;
    footLock?: boolean | undefined;
}
export interface Body3DCamera {
    yaw: number;
    pitch: number;
    zoom: number;
    target: Vec3;
}
export interface BodyFileImport {
    format: BodyFileFormat;
    clips: SourceClip[];
    warnings: string[];
}
