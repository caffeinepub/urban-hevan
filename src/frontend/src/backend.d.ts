import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export type Time = bigint;
export interface ContactSubmission {
    subject: string;
    name: string;
    email: string;
    message: string;
    timestamp: Time;
    phone?: string;
}
export interface FirmStats {
    yearsOfExperience: bigint;
    clientsCount: bigint;
    awards: bigint;
    projectsCompleted: bigint;
}
export interface backendInterface {
    getAllContactSubmissions(): Promise<Array<ContactSubmission>>;
    getFirmStats(): Promise<FirmStats>;
    submitContactForm(name: string, email: string, phone: string | null, subject: string, message: string): Promise<void>;
    updateFirmStats(yearsOfExperience: bigint, projectsCompleted: bigint, clientsCount: bigint, awards: bigint): Promise<void>;
}
