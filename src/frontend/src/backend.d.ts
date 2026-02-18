import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface SensorRecord {
    queueCount: bigint;
    sensorId: string;
    lastUpdatedTime: Time;
    locationName: string;
    crowdStatus: CrowdStatus;
}
export type Time = bigint;
export interface Contact {
    fullName: string;
    isFavorite: boolean;
    phoneNumber: string;
}
export enum CrowdStatus {
    low = "low",
    high = "high",
    medium = "medium"
}
export interface backendInterface {
    getAllSensors(): Promise<Array<SensorRecord>>;
    getSensor(sensorId: string): Promise<SensorRecord>;
    populateSampleContacts(): Promise<Array<Contact>>;
    updateSensor(sensorId: string, locationName: string, queueCount: bigint): Promise<void>;
}
