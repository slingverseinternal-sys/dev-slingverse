export const slugifyCaseStudyName = (value: unknown): string => {
  return String(value || '')
    .trim()
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
};

export interface CaseStudyUrlData {
  id?: number;
  slug?: string;
  title?: string;
  shortTitle?: string;
}

export const getCaseStudySlug = (caseStudy: CaseStudyUrlData | null | undefined): string => {
  return caseStudy?.slug || slugifyCaseStudyName(caseStudy?.title || caseStudy?.shortTitle || caseStudy?.id);
};

export const getCaseStudyHref = (caseStudy: CaseStudyUrlData | null | undefined): string => {
  return `/case-study/${getCaseStudySlug(caseStudy)}`;
};

export const findCaseStudyByParam = <T extends CaseStudyUrlData>(caseStudies: T[] = [], param: string): T | undefined => {
  const normalizedParam = slugifyCaseStudyName(param);
  const numericId = Number(param);

  return caseStudies.find((caseStudy) => {
    if (!Number.isNaN(numericId) && caseStudy.id === numericId) {
      return true;
    }

    return getCaseStudySlug(caseStudy) === normalizedParam;
  });
};
