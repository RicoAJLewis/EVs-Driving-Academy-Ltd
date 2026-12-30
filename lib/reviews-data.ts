export type ReviewSource = "Google" | "EVs Driving Academy Ltd";

export type SiteReview = {
  id: string;
  name: string;
  rating: number;
  comment: string;
  source: ReviewSource;
  profile?: string;
  date?: string;
};
