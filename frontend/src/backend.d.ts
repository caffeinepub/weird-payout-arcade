import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Player {
    principal: Principal;
    balance: number;
    payoutBoostActive: boolean;
    adRevenue: number;
    rewards: Array<Reward>;
}
export interface Reward {
    type: string;
    timestamp: number;
    amount: number;
}
export interface MinimalRoom {
    active: boolean;
    code: string;
    host?: Principal;
}
export interface backendInterface {
    createPlayer(): Promise<void>;
    createRoom(code: string): Promise<void>;
    earnReward(amount: number, rewardType: string): Promise<number>;
    getAllPlayersByBalance(): Promise<Array<Player>>;
    getPlayerRewards(): Promise<Array<Reward>>;
    getRoomStatus(code: string): Promise<MinimalRoom>;
    joinRoom(code: string): Promise<void>;
    purchaseBoost(): Promise<void>;
    recordAdImpression(amount: number): Promise<number>;
    setHost(code: string, host: Principal): Promise<void>;
    setReadyStatus(code: string, ready: boolean): Promise<void>;
}
