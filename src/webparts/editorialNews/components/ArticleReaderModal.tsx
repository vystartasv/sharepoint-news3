import * as React from 'react';
import { IconButton, Panel, PanelType } from '@fluentui/react';
import { INewsArticle } from '../../../models/INewsArticle';
import styles from './EditorialNews.module.scss';

export interface IArticleReaderModalProps {
  article: INewsArticle | null;
  onDismiss: () => void;
}

export const ArticleReaderModal: React.FC<IArticleReaderModalProps> = ({ article, onDismiss }) => {
  if (!article) return null;

  const formattedDate = new Date(article.publishedDate).toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <Panel
      isOpen={Boolean(article)}
      onDismiss={onDismiss}
      type={PanelType.medium}
      closeButtonAriaLabel="Close story reader"
      headerText={article.category}
    >
      <div className={styles.readerPanel}>
        <div className={styles.readerHeroWrap}>
          <img
            src={article.bannerImageUrl}
            alt={article.bannerImageAlt}
            className={styles.readerHeroImg}
          />
        </div>

        <div className={styles.readerMetaRow}>
          {article.isFeatured && <span className={styles.featuredBadge}>Featured</span>}
          <span>{formattedDate}</span>
          <span>&middot;</span>
          <span>{article.readingTimeMinutes} min read</span>
        </div>

        <h2 className={styles.readerTitle}>{article.title}</h2>

        <div className={styles.readerAuthorCard}>
          <div className={styles.authorMonogram}>
            {article.author.displayName
              .split(' ')
              .slice(0, 2)
              .map((p) => p[0])
              .join('')}
          </div>
          <div>
            <div className={styles.authorName}>{article.author.displayName}</div>
            <div className={styles.authorRole}>
              {[article.author.jobTitle, article.author.department].filter(Boolean).join(' · ') ||
                'Editorial Contributor'}
            </div>
          </div>
        </div>

        <p className={styles.readerLead}>{article.summary}</p>

        <div className={styles.readerBody}>
          <p>
            This dispatch is surfaced via the <strong>Editorial News Hub</strong> ({article.sourceOrigin}{' '}
            provider). In production SharePoint sites, opening the full page navigates directly to the
            modern SharePoint news canvas with full comments, reactions, and page analytics.
          </p>
          {article.tags.length > 0 && (
            <div className={styles.readerTags}>
              {article.tags.map((tag) => (
                <span key={tag} className={styles.tagChip}>
                  #{tag}
                </span>
              ))}
            </div>
          )}
        </div>

        <div className={styles.readerActions}>
          {article.articleUrl && !article.articleUrl.startsWith('#') && (
            <a
              href={article.articleUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.primaryActionBtn}
            >
              Open Full SharePoint Page
            </a>
          )}
          <IconButton
            iconProps={{ iconName: 'Cancel' }}
            text="Close"
            onClick={onDismiss}
            ariaLabel="Close preview"
          />
        </div>
      </div>
    </Panel>
  );
};
