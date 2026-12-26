/** The shape of the portal's data. A future database should match these. */
export interface Profile {
  id: string;
  name: string;
  graduationYear: number;
  major: string;
  experience: string;
  timeline: string;
  availability: string[];
  format: string[];
}

export interface PracticeRequest {
  partnerId: string;
  availability: string;
  format: string;
}

/** The prototype always answers "not-sent" / "not-saved". */
export type RequestResult = { status: 'not-sent' } | { status: 'sent' };
export type SaveResult = { status: 'not-saved' } | { status: 'saved' };
