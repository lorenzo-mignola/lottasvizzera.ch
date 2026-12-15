// Intentionally lightweight: imported by client error/not-found boundaries.
export interface SystemContent {
  clubAcronym: string;
  closeLabel: string;
  notFound: {
    title: string;
    body: string;
    backHome: string;
  };
  errorPage: {
    title: string;
    body: string;
    retry: string;
    backHome: string;
  };
}
