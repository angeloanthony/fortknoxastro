// business.ts — central business data for Fort Knox Self Storage.
//
// Start of a single source of truth for business-wide values. Older pages
// still hardcode some of these (e.g. the review link appears inline across
// src/pages); new code should import from here instead.

export const BUSINESS = {
  // Opens Google's "write a review" dialog for the Business Profile directly.
  // Used by the header badge (Header.astro) and GoogleReviewButton.astro.
  googleWriteReview: "https://g.page/r/CSmK2QrCv3uxEBM/review",
} as const;
