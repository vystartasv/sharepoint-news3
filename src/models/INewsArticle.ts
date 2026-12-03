export type NewsLayoutType =
  | 'broadsheet'
  | 'editorialGrid'
  | 'magazineSplit'
  | 'compactBrief'
  | 'spotlightCarousel';

export type NewsDataSourceMode = 'auto' | 'sitePages' | 'customList' | 'mock';
export type NewsSortOrder = 'featuredFirst' | 'newest' | 'oldest' | 'titleAsc';
export type ShowcaseEdition = 'productDesign' | 'cloudEngineering' | 'peopleOperations';

export interface INewsAuthor {
  id?: number;
  displayName: string;
  jobTitle?: string;
  department?: string;
  email?: string;
  avatarUrl?: string;
}

export interface INewsArticle {
  id: string;
  uniqueId?: string;
  title: string;
  summary: string;
  category: string;
  tags: string[];
  publishedDate: string;
  modifiedDate?: string;
  readingTimeMinutes: number;
  isFeatured: boolean;
  isBreaking?: boolean;
  bannerImageUrl: string;
  bannerImageAlt: string;
  articleUrl: string;
  author: INewsAuthor;
  viewsCount?: number;
  likesCount?: number;
  commentsCount?: number;
  sourceOrigin: 'SitePages' | 'SharePointList' | 'MockShowcase';
}

export interface INewsQueryOptions {
  sourceMode: NewsDataSourceMode;
  showcaseEdition: ShowcaseEdition;
  listTitle: string;
  maxItems: number;
  categoryFilter: string;
  sortOrder: NewsSortOrder;
  onlyFeatured: boolean;
  searchQuery: string;
}

export interface INewsFetchResult {
  articles: INewsArticle[];
  resolvedSource: 'SitePages' | 'SharePointList' | 'MockShowcase';
  isFallbackMock: boolean;
  warningMessage?: string;
}
