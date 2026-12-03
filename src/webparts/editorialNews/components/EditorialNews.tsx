import * as React from 'react';
import { Icon, SearchBox, Spinner, SpinnerSize } from '@fluentui/react';
import { INewsArticle, NewsLayoutType } from '../../../models/INewsArticle';
import { NewsDataService } from '../../../services/NewsDataService';
import { resolveThemeTokens } from '../../../services/ThemeTokenBridge';
import { ArticleReaderModal } from './ArticleReaderModal';
import { IEditorialNewsProps } from './IEditorialNewsProps';
import styles from './EditorialNews.module.scss';

const LAYOUT_OPTIONS: Array<{ key: NewsLayoutType; label: string; icon: string }> = [
  { key: 'broadsheet', label: 'Broadsheet', icon: 'Header1' },
  { key: 'editorialGrid', label: 'Grid', icon: 'Grid4iewMedium' },
  { key: 'magazineSplit', label: 'Magazine', icon: 'TripleColumn' },
  { key: 'compactBrief', label: 'Brief', icon: 'BulletedList2' },
  { key: 'spotlightCarousel', label: 'Spotlight', icon: 'Slideshow' },
];

const SHOWCASE_LABELS: Record<IEditorialNewsProps['showcaseEdition'], string> = {
  productDesign: 'PRODUCT DESIGN EDITION',
  cloudEngineering: 'CLOUD ENGINEERING EDITION',
  peopleOperations: 'PEOPLE OPERATIONS EDITION',
};

export const EditorialNews: React.FC<IEditorialNewsProps> = (props) => {
  const [articles, setArticles] = React.useState<INewsArticle[]>([]);
  const [loading, setLoading] = React.useState<boolean>(true);
  const [warningMessage, setWarningMessage] = React.useState<string | undefined>(undefined);
  const [resolvedSource, setResolvedSource] = React.useState<string>('SitePages');
  const [activeLayout, setActiveLayout] = React.useState<NewsLayoutType>(props.layout);
  const [selectedCategory, setSelectedCategory] = React.useState<string>('All');
  const [searchQuery, setSearchQuery] = React.useState<string>('');
  const [carouselIndex, setCarouselIndex] = React.useState<number>(0);
  const [readerArticle, setReaderArticle] = React.useState<INewsArticle | null>(null);

  React.useEffect(() => {
    setActiveLayout(props.layout);
  }, [props.layout]);

  const themeTokens = React.useMemo(
    () => resolveThemeTokens(props.themeVariant),
    [props.themeVariant]
  );

  const dataService = React.useMemo(() => new NewsDataService(props.context), [props.context]);

  React.useEffect(() => {
    let isMounted = true;
    setLoading(true);

    dataService
      .fetchNews({
        sourceMode: props.sourceMode,
        showcaseEdition: props.showcaseEdition,
        listTitle: props.customListTitle,
        maxItems: props.maxItems,
        categoryFilter: 'All',
        sortOrder: props.sortOrder,
        onlyFeatured: props.onlyFeatured,
        searchQuery: '',
      })
      .then((res) => {
        if (!isMounted) return;
        setArticles(res.articles);
        setResolvedSource(res.resolvedSource);
        setWarningMessage(res.warningMessage);
        setCarouselIndex(0);
        setSelectedCategory('All');
        setSearchQuery('');
        setLoading(false);
      })
      .catch(() => {
        if (!isMounted) return;
        setLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, [
    dataService,
    props.sourceMode,
    props.showcaseEdition,
    props.customListTitle,
    props.maxItems,
    props.sortOrder,
    props.onlyFeatured,
  ]);

  const categories = React.useMemo(() => {
    const unique = new Set<string>(['All']);
    articles.forEach((a) => unique.add(a.category));
    return Array.from(unique);
  }, [articles]);

  const visibleArticles = React.useMemo(() => {
    return articles.filter((a) => {
      const matchesCat = selectedCategory === 'All' || a.category === selectedCategory;
      const q = searchQuery.trim().toLowerCase();
      const matchesQuery =
        !q ||
        a.title.toLowerCase().includes(q) ||
        a.summary.toLowerCase().includes(q) ||
        a.author.displayName.toLowerCase().includes(q) ||
        a.category.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [articles, selectedCategory, searchQuery]);

  const formatDate = (iso: string): string =>
    new Date(iso).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' });

  const handleOpenArticle = (article: INewsArticle, e: React.MouseEvent): void => {
    if (props.openInQuickReader || article.articleUrl.startsWith('#')) {
      e.preventDefault();
      setReaderArticle(article);
    }
  };

  const renderByline = (article: INewsArticle): React.ReactNode => {
    if (!props.showAuthorInfo && !props.showReadingTime) return null;
    return (
      <div className={styles.bylineRow}>
        {props.showAuthorInfo && (
          <span className={styles.authorInline}>
            <span className={styles.avatarDot}>
              {article.author.displayName
                .split(' ')
                .slice(0, 2)
                .map((s) => s[0])
                .join('')}
            </span>
            <span>{article.author.displayName}</span>
          </span>
        )}
        <span className={styles.metaSep}>&middot;</span>
        <span>{formatDate(article.publishedDate)}</span>
        {props.showReadingTime && (
          <>
            <span className={styles.metaSep}>&middot;</span>
            <span>{article.readingTimeMinutes} min read</span>
          </>
        )}
      </div>
    );
  };

  const renderBroadsheet = (): React.ReactNode => {
    const [lead, ...rest] = visibleArticles;
    const railItems = rest.slice(0, 2);
    const gridItems = rest.slice(2);

    return (
      <div className={styles.broadsheetWrap}>
        <div className={styles.broadsheetTop}>
          {lead && (
            <article className={styles.leadStory}>
              <a
                href={lead.articleUrl}
                onClick={(e) => handleOpenArticle(lead, e)}
                className={styles.cardLink}
              >
                <div className={styles.leadMedia}>
                  <img src={lead.bannerImageUrl} alt={lead.bannerImageAlt} />
                  <div className={styles.mediaBadges}>
                    <span className={styles.categoryTag}>{lead.category}</span>
                    {lead.isFeatured && <span className={styles.featuredBadge}>Featured</span>}
                  </div>
                </div>
                <div className={styles.leadBody}>
                  <h3 className={styles.leadTitle}>{lead.title}</h3>
                  <p className={styles.leadSummary}>{lead.summary}</p>
                  {renderByline(lead)}
                </div>
              </a>
            </article>
          )}

          {railItems.length > 0 && (
            <div className={styles.sideRail}>
              {railItems.map((item) => (
                <article key={item.id} className={styles.railCard}>
                  <a
                    href={item.articleUrl}
                    onClick={(e) => handleOpenArticle(item, e)}
                    className={styles.cardLink}
                  >
                    <div className={styles.railMedia}>
                      <img src={item.bannerImageUrl} alt={item.bannerImageAlt} />
                    </div>
                    <div className={styles.railBody}>
                      <span className={styles.kickerText}>{item.category}</span>
                      <h4 className={styles.railTitle}>{item.title}</h4>
                      <p className={styles.railSummary}>{item.summary}</p>
                      {renderByline(item)}
                    </div>
                  </a>
                </article>
              ))}
            </div>
          )}
        </div>

        {gridItems.length > 0 && (
          <div className={styles.subGrid}>
            {gridItems.map((item) => (
              <article key={item.id} className={styles.standardCard}>
                <a
                  href={item.articleUrl}
                  onClick={(e) => handleOpenArticle(item, e)}
                  className={styles.cardLink}
                >
                  <div className={styles.cardMedia}>
                    <img src={item.bannerImageUrl} alt={item.bannerImageAlt} />
                    <span className={styles.categoryTagOverlay}>{item.category}</span>
                  </div>
                  <div className={styles.cardBody}>
                    <h4 className={styles.cardTitle}>{item.title}</h4>
                    <p className={styles.cardSummary}>{item.summary}</p>
                    {renderByline(item)}
                  </div>
                </a>
              </article>
            ))}
          </div>
        )}
      </div>
    );
  };

  const renderEditorialGrid = (): React.ReactNode => (
    <div className={styles.editorialGrid}>
      {visibleArticles.map((item) => (
        <article key={item.id} className={styles.standardCard}>
          <a
            href={item.articleUrl}
            onClick={(e) => handleOpenArticle(item, e)}
            className={styles.cardLink}
          >
            <div className={styles.cardMedia}>
              <img src={item.bannerImageUrl} alt={item.bannerImageAlt} />
              <span className={styles.categoryTagOverlay}>{item.category}</span>
              {item.isFeatured && <span className={styles.featuredTagOverlay}>Featured</span>}
            </div>
            <div className={styles.cardBody}>
              <h3 className={styles.cardTitle}>{item.title}</h3>
              <p className={styles.cardSummary}>{item.summary}</p>
              {renderByline(item)}
            </div>
          </a>
        </article>
      ))}
    </div>
  );

  const renderMagazineSplit = (): React.ReactNode => (
    <div className={styles.magazineList}>
      {visibleArticles.map((item) => (
        <article key={item.id} className={styles.magazineRow}>
          <a
            href={item.articleUrl}
            onClick={(e) => handleOpenArticle(item, e)}
            className={styles.magazineLink}
          >
            <div className={styles.magazineThumb}>
              <img src={item.bannerImageUrl} alt={item.bannerImageAlt} />
            </div>
            <div className={styles.magazineContent}>
              <div className={styles.magazineKickerRow}>
                <span className={styles.kickerText}>{item.category}</span>
                {item.isFeatured && <span className={styles.featuredBadge}>Featured</span>}
              </div>
              <h3 className={styles.magazineTitle}>{item.title}</h3>
              <p className={styles.magazineSummary}>{item.summary}</p>
              {renderByline(item)}
            </div>
          </a>
        </article>
      ))}
    </div>
  );

  const renderCompactBrief = (): React.ReactNode => (
    <div className={styles.briefTable}>
      {visibleArticles.map((item, idx) => (
        <article key={item.id} className={styles.briefRow}>
          <a
            href={item.articleUrl}
            onClick={(e) => handleOpenArticle(item, e)}
            className={styles.briefLink}
          >
            <span className={styles.briefIndex}>{String(idx + 1).padStart(2, '0')}</span>
            <div className={styles.briefMain}>
              <div className={styles.briefTopLine}>
                <span className={styles.kickerText}>{item.category}</span>
                {item.isFeatured && <span className={styles.featuredBadge}>Featured</span>}
              </div>
              <h4 className={styles.briefTitle}>{item.title}</h4>
            </div>
            <div className={styles.briefMetaRight}>
              <span>{formatDate(item.publishedDate)}</span>
              {props.showReadingTime && <span>{item.readingTimeMinutes}m</span>}
              <Icon iconName="ChevronRight" />
            </div>
          </a>
        </article>
      ))}
    </div>
  );

  const renderSpotlightCarousel = (): React.ReactNode => {
    const safeIndex = carouselIndex % visibleArticles.length;
    const current = visibleArticles[safeIndex];

    return (
      <div className={styles.spotlightStage}>
        <div className={styles.spotlightSlide}>
          <div className={styles.spotlightMedia}>
            <img src={current.bannerImageUrl} alt={current.bannerImageAlt} />
          </div>
          <div className={styles.spotlightPane}>
            <div className={styles.mediaBadges}>
              <span className={styles.categoryTag}>{current.category}</span>
              {current.isFeatured && <span className={styles.featuredBadge}>Featured</span>}
            </div>
            <h3 className={styles.spotlightTitle}>{current.title}</h3>
            <p className={styles.spotlightSummary}>{current.summary}</p>
            {renderByline(current)}
            <div className={styles.spotlightControls}>
              <a
                href={current.articleUrl}
                onClick={(e) => handleOpenArticle(current, e)}
                className={styles.primaryActionBtn}
              >
                Read Story
              </a>
              <div className={styles.carouselNavBtns}>
                <button
                  type="button"
                  aria-label="Previous story"
                  className={styles.navCircleBtn}
                  onClick={() =>
                    setCarouselIndex((prev) => (prev - 1 + visibleArticles.length) % visibleArticles.length)
                  }
                >
                  <Icon iconName="ChevronLeft" />
                </button>
                <span className={styles.slideCounter}>
                  {safeIndex + 1} / {visibleArticles.length}
                </span>
                <button
                  type="button"
                  aria-label="Next story"
                  className={styles.navCircleBtn}
                  onClick={() => setCarouselIndex((prev) => (prev + 1) % visibleArticles.length)}
                >
                  <Icon iconName="ChevronRight" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <section
      className={styles.editorialShell}
      style={themeTokens.cssVariables as React.CSSProperties}
      aria-label={props.headingTitle}
    >
      <header className={styles.masthead}>
        <div className={styles.mastheadTitleBlock}>
          <div className={styles.mastheadEyebrow}>
            <span className={styles.liveDot} />
            <span>{resolvedSource === 'MockShowcase' ? SHOWCASE_LABELS[props.showcaseEdition] : 'LIVE NEWSROOM'}</span>
          </div>
          <h2 className={styles.mastheadTitle}>{props.headingTitle}</h2>
          {props.subtitle && <p className={styles.mastheadSubtitle}>{props.subtitle}</p>}
        </div>

        {props.showToolbar && (
          <div className={styles.layoutSwitcher} role="tablist" aria-label="News layout switcher">
            {LAYOUT_OPTIONS.map((opt) => {
              const active = activeLayout === opt.key;
              return (
                <button
                  key={opt.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  className={`${styles.layoutTab} ${active ? styles.layoutTabActive : ''}`}
                  onClick={() => {
                    setActiveLayout(opt.key);
                    props.onLayoutChange(opt.key);
                  }}
                >
                  <Icon iconName={opt.icon} />
                  <span>{opt.label}</span>
                </button>
              );
            })}
          </div>
        )}
      </header>

      {(props.showCategoryPills || props.showSearch) && (
        <div className={styles.filterBar}>
          {props.showCategoryPills && (
            <div className={styles.categoryPills} role="group" aria-label="Filter by category">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className={`${styles.catPill} ${selectedCategory === cat ? styles.catPillActive : ''}`}
                  onClick={() => setSelectedCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          )}

          {props.showSearch && (
            <div className={styles.searchWrap}>
              <SearchBox
                placeholder="Filter stories, authors, tags..."
                value={searchQuery}
                onChange={(_, val) => setSearchQuery(val || '')}
              />
            </div>
          )}
        </div>
      )}

      {warningMessage && (
        <div className={styles.infoBanner} role="status">
          <Icon iconName="Info" />
          <span>{warningMessage}</span>
        </div>
      )}

      {loading ? (
        <div className={styles.loadingState}>
          <Spinner size={SpinnerSize.large} label="Loading editorial dispatches..." />
        </div>
      ) : visibleArticles.length === 0 ? (
        <div className={styles.emptyState}>
          <Icon iconName="NewsSearch" className={styles.emptyIcon} />
          <h3>No matching stories found</h3>
          <p>Adjust your category filter or search query to explore all published dispatches.</p>
        </div>
      ) : (
        <>
          {activeLayout === 'broadsheet' && renderBroadsheet()}
          {activeLayout === 'editorialGrid' && renderEditorialGrid()}
          {activeLayout === 'magazineSplit' && renderMagazineSplit()}
          {activeLayout === 'compactBrief' && renderCompactBrief()}
          {activeLayout === 'spotlightCarousel' && renderSpotlightCarousel()}
        </>
      )}

      <ArticleReaderModal article={readerArticle} onDismiss={() => setReaderArticle(null)} />
    </section>
  );
};
