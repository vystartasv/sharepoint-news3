import { WebPartContext } from '@microsoft/sp-webpart-base';
import { IReadonlyTheme } from '@microsoft/sp-component-base';
import { NewsDataSourceMode, NewsLayoutType, NewsSortOrder, ShowcaseEdition } from '../../../models/INewsArticle';

export interface IEditorialNewsProps {
  context: WebPartContext;
  themeVariant?: IReadonlyTheme;
  headingTitle: string;
  subtitle: string;
  layout: NewsLayoutType;
  sourceMode: NewsDataSourceMode;
  showcaseEdition: ShowcaseEdition;
  customListTitle: string;
  maxItems: number;
  sortOrder: NewsSortOrder;
  onlyFeatured: boolean;
  showToolbar: boolean;
  showSearch: boolean;
  showCategoryPills: boolean;
  showAuthorInfo: boolean;
  showReadingTime: boolean;
  showEngagementMetrics: boolean;
  openInQuickReader: boolean;
  onLayoutChange: (layout: NewsLayoutType) => void;
}
