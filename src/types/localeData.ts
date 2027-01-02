export type TitleGroup = {
  templates: string[];
  words: Record<string, string[]>;
};

export type ReviewGroup = {
  openings: string[];
  details: string[];
  verdicts: string[];
};

export type LocaleData = {
  fakerLocale: string;
  genres: string[];
  titleGroups: TitleGroup[];
  reviews: ReviewGroup[];
  trailer: {
    taglines: string[];
    starringLabels: string[];
  };
};
