import type { PracticeRequest, Profile, RequestResult, SaveResult } from './types.ts';

/**
 * Everything the interface needs from the outside world. To make the portal
 * real, write a second class that talks to a UF-approved backend and swap it
 * in at the top of portal.ts. The interface code does not need to change.
 */
export interface PortalService {
  listPartners(): Promise<Profile[]>;
  requestPractice(request: PracticeRequest): Promise<RequestResult>;
  saveProfile(profile: Profile): Promise<SaveResult>;
}

/** Prototype: fictional profiles, no network calls, no storage. */
export class DemoService implements PortalService {
  private profiles: Profile[];
  constructor(profiles: Profile[]) { this.profiles = profiles; }
  async listPartners() { return this.profiles; }
  async requestPractice(_request: PracticeRequest): Promise<RequestResult> { return { status: 'not-sent' }; }
  async saveProfile(_profile: Profile): Promise<SaveResult> { return { status: 'not-saved' }; }
}
