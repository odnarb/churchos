export type TeamRecord = {
  id: string;
  churchId: string;
  name: string;
  description: string;
  leaderId: string | null;
};

export type TeamSummary = {
  id: string;
  name: string;
  description: string;
};

export type TeamDetail = TeamSummary & {
  churchId: string;
  leaderId: string | null;
};
