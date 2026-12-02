import { cities, skillLevels, sports } from "../profile/profileValidation";

export const discoveryCities = [...cities];
export const discoverySports = [...sports];
export const discoverySkills = [...skillLevels];

export const emptyDiscoveryFilters = {
  search: "",
  cities: [],
  sports: [],
  skills: [],
};
