import { SPHttpClient, SPHttpClientResponse } from '@microsoft/sp-http';
import { WebPartContext } from '@microsoft/sp-webpart-base';
import { INewsArticle, INewsFetchResult, INewsQueryOptions } from '../models/INewsArticle';
import { getMockShowcaseArticles } from './MockNewsData';

interface ISitePageItem {
  Id: number;
  UniqueId?: string;
  Title?: string;
  Description?: string;
  FileRef?: string;
  BannerImageUrl?: { Url?: string; Description?: string } | string;
  FirstPublishedDate?: string;
  Modified?: string;
  PromotedState?: number;
  EditorialCategory?: string;
  EditorialFeatured?: boolean;
  EditorialReadingMinutes?: number;
  EditorialSummary?: string;
  Author?: { Id?: number; Title?: string; EMail?: string; JobTitle?: string; Department?: string };
}

interface ICustomListItem {
  Id: number;
  UniqueId?: string;
  Title?: string;
  EditorialSummary?: string;
  Description?: string;
  EditorialCategory?: string;
  Category?: string;
  EditorialFeatured?: boolean;
  IsFeatured?: boolean;
  EditorialReadingMinutes?: number;
  ReadingTime?: number;
  BannerImageUrl?: { Url?: string; Description?: string } | string;
  ImageUrl?: { Url?: string; Description?: string } | string;
  ArticleUrl?: { Url?: string; Description?: string } | string;
  PublishedDate?: string;
  Created?: string;
  Modified?: string;
  Author?: { Id?: number; Title?: string; EMail?: string; JobTitle?: string; Department?: string };
}

export class NewsDataService {
  private readonly context: WebPartContext;

  public constructor(context: WebPartContext) {
    this.context = context;
  }

  public async fetchNews(options: INewsQueryOptions): Promise<INewsFetchResult> {
    if (options.sourceMode === 'mock') {
      return {
        articles: this.applyClientFilters(getMockShowcaseArticles(options.showcaseEdition), options),
        resolvedSource: 'MockShowcase',
        isFallbackMock: false,
      };
    }

    if (options.sourceMode === 'customList') {
      try {
        const listItems = await this.fetchFromCustomList(options.listTitle, options.maxItems, options.showcaseEdition);
        if (listItems.length > 0) {
          return {
            articles: this.applyClientFilters(listItems, options),
            resolvedSource: 'SharePointList',
            isFallbackMock: false,
          };
        }
        return {
          articles: this.applyClientFilters(getMockShowcaseArticles(options.showcaseEdition), options),
          resolvedSource: 'MockShowcase',
          isFallbackMock: true,
          warningMessage: `List "${options.listTitle}" returned 0 items. Displaying curated showcase content.`,
        };
      } catch {
        return {
          articles: this.applyClientFilters(getMockShowcaseArticles(options.showcaseEdition), options),
          resolvedSource: 'MockShowcase',
          isFallbackMock: true,
          warningMessage: `Could not read list "${options.listTitle}". Displaying curated showcase content.`,
        };
      }
    }

    if (options.sourceMode === 'sitePages') {
      try {
        const pageItems = await this.fetchFromSitePages(options.maxItems, options.showcaseEdition);
        return {
          articles: this.applyClientFilters(pageItems, options),
          resolvedSource: 'SitePages',
          isFallbackMock: false,
        };
      } catch {
        return {
          articles: [],
          resolvedSource: 'SitePages',
          isFallbackMock: false,
          warningMessage: 'Unable to query Site Pages library in this context.',
        };
      }
    }

    try {
      const sitePages = await this.fetchFromSitePages(options.maxItems, options.showcaseEdition);
      if (sitePages.length > 0) {
        return {
          articles: this.applyClientFilters(sitePages, options),
          resolvedSource: 'SitePages',
          isFallbackMock: false,
        };
      }
    } catch {
      // Fall through
    }

    if (options.listTitle && options.listTitle.trim().length > 0) {
      try {
        const listItems = await this.fetchFromCustomList(options.listTitle, options.maxItems, options.showcaseEdition);
        if (listItems.length > 0) {
          return {
            articles: this.applyClientFilters(listItems, options),
            resolvedSource: 'SharePointList',
            isFallbackMock: false,
          };
        }
      } catch {
        // Fall through
      }
    }

    return {
      articles: this.applyClientFilters(getMockShowcaseArticles(options.showcaseEdition), options),
      resolvedSource: 'MockShowcase',
      isFallbackMock: true,
      warningMessage:
        'No published SharePoint news posts found on this site yet. Showing showcase articles (switchable in Property Pane).',
    };
  }

  private async fetchFromSitePages(maxItems: number, edition: INewsQueryOptions['showcaseEdition']): Promise<INewsArticle[]> {
    const webUrl = this.context.pageContext.web.absoluteUrl;
    const top = Math.max(12, maxItems * 2);

    const extendedSelect =
      'Id,UniqueId,Title,Description,FileRef,BannerImageUrl,FirstPublishedDate,Modified,PromotedState,' +
      'EditorialCategory,EditorialFeatured,EditorialReadingMinutes,EditorialSummary,' +
      'Author/Id,Author/Title,Author/EMail,Author/JobTitle,Author/Department';

    const baseSelect =
      'Id,UniqueId,Title,Description,FileRef,BannerImageUrl,FirstPublishedDate,Modified,PromotedState,' +
      'Author/Id,Author/Title,Author/EMail';

    let response: SPHttpClientResponse = await this.context.spHttpClient.get(
      `${webUrl}/_api/web/lists/getbytitle('Site Pages')/items?$select=${extendedSelect}&$expand=Author&$filter=PromotedState eq 2&$orderby=FirstPublishedDate desc&$top=${top}`,
      SPHttpClient.configurations.v1
    );

    if (!response.ok) {
      response = await this.context.spHttpClient.get(
        `${webUrl}/_api/web/lists/getbytitle('Site Pages')/items?$select=${baseSelect}&$expand=Author&$filter=PromotedState eq 2&$orderby=FirstPublishedDate desc&$top=${top}`,
        SPHttpClient.configurations.v1
      );
    }

    if (!response.ok) {
      throw new Error(`SitePages query failed with HTTP ${response.status}`);
    }

    const payload = await response.json();
    const rows: ISitePageItem[] = Array.isArray(payload?.value) ? payload.value : [];
    return rows.map((row, index) => this.mapSitePageToArticle(row, index, edition));
  }

  private async fetchFromCustomList(
    listTitle: string,
    maxItems: number,
    edition: INewsQueryOptions['showcaseEdition']
  ): Promise<INewsArticle[]> {
    const webUrl = this.context.pageContext.web.absoluteUrl;
    const encodedTitle = encodeURIComponent(listTitle.trim());
    const top = Math.max(12, maxItems * 2);

    const response: SPHttpClientResponse = await this.context.spHttpClient.get(
      `${webUrl}/_api/web/lists/getbytitle('${encodedTitle}')/items?$expand=Author&$orderby=Created desc&$top=${top}`,
      SPHttpClient.configurations.v1
    );

    if (!response.ok) {
      throw new Error(`Custom list query failed with HTTP ${response.status}`);
    }

    const payload = await response.json();
    const rows: ICustomListItem[] = Array.isArray(payload?.value) ? payload.value : [];
    return rows.map((row, index) => this.mapListItemToArticle(row, index, edition));
  }

  private mapSitePageToArticle(
    row: ISitePageItem,
    index: number,
    edition: INewsQueryOptions['showcaseEdition']
  ): INewsArticle {
    const showcase = getMockShowcaseArticles(edition);
    const fallbackMock = showcase[index % showcase.length];
    const title = row.Title || 'Untitled News Post';
    const summary =
      row.EditorialSummary ||
      row.Description ||
      'Read the full story on SharePoint for complete updates and team context.';

    const bannerUrl = this.extractUrl(row.BannerImageUrl) || fallbackMock.bannerImageUrl;
    const webServerRelative = this.context.pageContext.web.serverRelativeUrl;
    const origin = window.location.origin;
    const articleUrl = row.FileRef
      ? `${origin}${row.FileRef.startsWith('/') ? '' : webServerRelative + '/'}${row.FileRef}`
      : '#';

    const wordEstimate = Math.max(2, Math.round((title.length + summary.length) / 55));

    return {
      id: `sp-page-${row.Id}`,
      uniqueId: row.UniqueId,
      title,
      summary,
      category: row.EditorialCategory || 'Company News',
      tags: [row.EditorialCategory || 'News', 'SharePoint'],
      publishedDate: row.FirstPublishedDate || row.Modified || new Date().toISOString(),
      modifiedDate: row.Modified,
      readingTimeMinutes: row.EditorialReadingMinutes || wordEstimate,
      isFeatured: Boolean(row.EditorialFeatured),
      bannerImageUrl: bannerUrl,
      bannerImageAlt: title,
      articleUrl,
      author: {
        id: row.Author?.Id,
        displayName: row.Author?.Title || 'Editorial Desk',
        jobTitle: row.Author?.JobTitle,
        department: row.Author?.Department,
        email: row.Author?.EMail,
        avatarUrl: row.Author?.EMail
          ? `${this.context.pageContext.web.absoluteUrl}/_layouts/15/userphoto.aspx?size=M&accountname=${encodeURIComponent(row.Author.EMail)}`
          : undefined,
      },
      sourceOrigin: 'SitePages',
    };
  }

  private mapListItemToArticle(
    row: ICustomListItem,
    index: number,
    edition: INewsQueryOptions['showcaseEdition']
  ): INewsArticle {
    const showcase = getMockShowcaseArticles(edition);
    const fallbackMock = showcase[index % showcase.length];
    const title = row.Title || 'Untitled News Item';
    const summary = row.EditorialSummary || row.Description || fallbackMock.summary;
    const bannerUrl =
      this.extractUrl(row.BannerImageUrl) ||
      this.extractUrl(row.ImageUrl) ||
      fallbackMock.bannerImageUrl;
    const articleUrl = this.extractUrl(row.ArticleUrl) || '#';

    return {
      id: `sp-list-${row.Id}`,
      uniqueId: row.UniqueId,
      title,
      summary,
      category: row.EditorialCategory || row.Category || 'Company News',
      tags: [row.EditorialCategory || row.Category || 'Update'],
      publishedDate: row.PublishedDate || row.Created || new Date().toISOString(),
      modifiedDate: row.Modified,
      readingTimeMinutes: row.EditorialReadingMinutes || row.ReadingTime || 4,
      isFeatured: Boolean(row.EditorialFeatured ?? row.IsFeatured),
      bannerImageUrl: bannerUrl,
      bannerImageAlt: title,
      articleUrl,
      author: {
        id: row.Author?.Id,
        displayName: row.Author?.Title || 'Newsroom Contributor',
        jobTitle: row.Author?.JobTitle,
        department: row.Author?.Department,
        email: row.Author?.EMail,
        avatarUrl: row.Author?.EMail
          ? `${this.context.pageContext.web.absoluteUrl}/_layouts/15/userphoto.aspx?size=M&accountname=${encodeURIComponent(row.Author.EMail)}`
          : undefined,
      },
      sourceOrigin: 'SharePointList',
    };
  }

  private extractUrl(field: { Url?: string } | string | undefined): string {
    if (!field) return '';
    if (typeof field === 'string') return field;
    return field.Url || '';
  }

  private applyClientFilters(articles: INewsArticle[], options: INewsQueryOptions): INewsArticle[] {
    let filtered = [...articles];

    if (options.onlyFeatured) {
      filtered = filtered.filter((a) => a.isFeatured);
    }
    if (options.categoryFilter && options.categoryFilter !== 'All') {
      const targetCat = options.categoryFilter.toLowerCase();
      filtered = filtered.filter((a) => a.category.toLowerCase() === targetCat);
    }
    if (options.searchQuery && options.searchQuery.trim().length > 0) {
      const q = options.searchQuery.trim().toLowerCase();
      filtered = filtered.filter(
        (a) =>
          a.title.toLowerCase().includes(q) ||
          a.summary.toLowerCase().includes(q) ||
          a.category.toLowerCase().includes(q) ||
          a.author.displayName.toLowerCase().includes(q) ||
          a.tags.some((t) => t.toLowerCase().includes(q))
      );
    }

    filtered.sort((a, b) => {
      if (options.sortOrder === 'featuredFirst') {
        if (a.isFeatured !== b.isFeatured) return a.isFeatured ? -1 : 1;
        return new Date(b.publishedDate).getTime() - new Date(a.publishedDate).getTime();
      }
      if (options.sortOrder === 'oldest') {
        return new Date(a.publishedDate).getTime() - new Date(b.publishedDate).getTime();
      }
      if (options.sortOrder === 'titleAsc') {
        return a.title.localeCompare(b.title);
      }
      return new Date(b.publishedDate).getTime() - new Date(a.publishedDate).getTime();
    });

    return filtered.slice(0, Math.max(1, options.maxItems));
  }
}
