export const ROLES = {
  SUPER_ADMIN: 'SUPER_ADMIN',
  MAIN_ADMIN: 'MAIN_ADMIN',
  SUB_ADMIN: 'SUB_ADMIN',
  FUNDING_AGENCY: 'FUNDING_AGENCY',
  IMPL_PARTNER: 'IMPL_PARTNER',
  FACIL_COMPANY: 'FACIL_COMPANY',
  COORDINATOR: 'COORDINATOR',
  TRAINER: 'TRAINER',
  STUDENT: 'STUDENT',
};

export const ROLE_LIST = [
  { code: 'SUPER_ADMIN', name: 'Super Admin', level: 1 },
  { code: 'MAIN_ADMIN', name: 'Main Admin', level: 2 },
  { code: 'SUB_ADMIN', name: 'Sub Admin', level: 3 },
  { code: 'FUNDING_AGENCY', name: 'Funding Agency', level: 4 },
  { code: 'IMPL_PARTNER', name: 'Implementation Partner', level: 5 },
  { code: 'FACIL_COMPANY', name: 'Facilitation Company', level: 6 },
  { code: 'COORDINATOR', name: 'Coordinator', level: 7 },
  { code: 'TRAINER', name: 'Trainer', level: 8 },
  { code: 'STUDENT', name: 'Student', level: 9 },
];

export const ADMIN_ROLES = [ROLES.SUPER_ADMIN, ROLES.MAIN_ADMIN, ROLES.SUB_ADMIN];

export default ROLES;