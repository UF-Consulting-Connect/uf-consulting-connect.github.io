import type { Profile } from './types.ts';

/** An empty value means "any". */
export interface Filters {
  search: string;
  experience: string;
  timeline: string;
  availability: string;
  format: string;
}

export function filterProfiles(profiles: Profile[], filters: Filters): Profile[] {
  const words = filters.search.toLowerCase().split(/\s+/).filter(Boolean);
  return profiles.filter((profile) => {
    const text = `${profile.name} ${profile.major} ${profile.graduationYear}`.toLowerCase();
    return (
      words.every((word) => text.includes(word)) &&
      (!filters.experience || profile.experience === filters.experience) &&
      (!filters.timeline || profile.timeline === filters.timeline) &&
      (!filters.availability || profile.availability.includes(filters.availability)) &&
      (!filters.format || profile.format.includes(filters.format))
    );
  });
}
