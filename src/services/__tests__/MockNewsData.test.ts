import { describe, expect, it } from '@jest/globals';
import { MOCK_SHOWCASE_ARTICLES_BY_EDITION, getMockShowcaseArticles } from '../MockNewsData';

describe('editorial pitch editions', () => {
  it('provides complete, distinct stories for each audience', () => {
    const ids = new Set<string>();

    Object.values(MOCK_SHOWCASE_ARTICLES_BY_EDITION).forEach((articles) => {
      expect(articles).toHaveLength(6);
      articles.forEach((article) => {
        expect(ids.has(article.id)).toBe(false);
        ids.add(article.id);
        expect(article.title.length).toBeGreaterThan(20);
        expect(article.summary.length).toBeGreaterThan(80);
        expect(article.bannerImageUrl).toMatch(/^data:image\/svg\+xml/);
        expect(article.author.email).toMatch(/@example\.com$/);
        expect(article.sourceOrigin).toBe('MockShowcase');
      });
    });
  });

  it('returns the selected edition and retains the Cloud Engineering default', () => {
    expect(getMockShowcaseArticles('productDesign')).toBe(
      MOCK_SHOWCASE_ARTICLES_BY_EDITION.productDesign
    );
    expect(getMockShowcaseArticles('peopleOperations')).toBe(
      MOCK_SHOWCASE_ARTICLES_BY_EDITION.peopleOperations
    );
    expect(getMockShowcaseArticles('cloudEngineering')).toBe(
      MOCK_SHOWCASE_ARTICLES_BY_EDITION.cloudEngineering
    );
  });
});
