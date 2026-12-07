export declare const BODY3D_SAMPLES: readonly [{
    readonly id: 'acenar';
    readonly label: 'Acenar (adeus)';
    readonly seconds: 3;
}, {
    readonly id: 'apresentar';
    readonly label: 'Apresentar (braços abertos)';
    readonly seconds: 4;
}, {
    readonly id: 'apontar';
    readonly label: 'Apontar';
    readonly seconds: 3;
}, {
    readonly id: 'pensar';
    readonly label: 'Pensar (mão no queixo)';
    readonly seconds: 4;
}, {
    readonly id: 'palmas';
    readonly label: 'Bater palmas';
    readonly seconds: 2.4;
}, {
    readonly id: 'andar';
    readonly label: 'Andar';
    readonly seconds: 2.4;
}];
export type Body3DSampleId = (typeof BODY3D_SAMPLES)[number]['id'];
export declare const BODY3D_SAMPLE_IDS: readonly Body3DSampleId[];
export declare const isBody3DSampleId: (id: string) => id is Body3DSampleId;
export declare function sampleBvh(id: Body3DSampleId): string;
export declare const sampleFileName: (id: Body3DSampleId) => string;
