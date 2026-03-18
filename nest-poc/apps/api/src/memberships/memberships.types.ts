export type ChurchRole = 'owner' | 'admin' | 'leader' | 'coordinator';
export type MembershipStatus = 'active' | 'invited' | 'disabled';

export type ChurchMembershipRecord = {
  id: string;
  churchId: string;
  userId: string;
  roles: ChurchRole[];
  status: MembershipStatus;
};

export type SafeChurchMembership = {
  id: string;
  churchId: string;
  churchName: string;
  churchSlug: string;
  roles: ChurchRole[];
  status: MembershipStatus;
};
