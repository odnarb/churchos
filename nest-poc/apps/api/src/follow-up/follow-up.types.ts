export type FollowUpItem = {
  id: string;
  title: string;
  owner: string;
  due: string;
};

export type FollowUpQueue = {
  items: FollowUpItem[];
};
