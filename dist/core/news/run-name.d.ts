export declare function newsSlug(source: string): string;
export declare function newsDayStamp(now: string | Date): string;
export interface NewsRunNameInput {
    source: string;
    now: string | Date;
    taken?: readonly string[];
}
export declare function newsRunName(input: NewsRunNameInput): string;
export declare function existingNewsRunName(name: unknown): string | undefined;
