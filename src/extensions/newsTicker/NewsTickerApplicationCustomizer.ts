import { BaseApplicationCustomizer, PlaceholderContent, PlaceholderName } from '@microsoft/sp-application-base';
import { ThemeProvider } from '@microsoft/sp-component-base';
import { resolveThemeTokens } from '../../services/ThemeTokenBridge';
import styles from './NewsTickerBanner.module.scss';

export interface INewsTickerProperties {
  enabled?: boolean;
  badgeText?: string;
  message?: string;
  linkText?: string;
  linkUrl?: string;
}

export default class NewsTickerApplicationCustomizer extends BaseApplicationCustomizer<INewsTickerProperties> {
  private _topPlaceholder: PlaceholderContent | undefined;

  public onInit(): Promise<void> {
    this.context.placeholderProvider.changedEvent.add(this, this._renderTopBanner);
    this._renderTopBanner();
    return Promise.resolve();
  }

  private _renderTopBanner = (): void => {
    if (this.properties.enabled === false) {
      return;
    }

    const storageKey = `ed_news_dismissed_${encodeURIComponent(this.properties.message || 'default')}`;
    if (window.sessionStorage.getItem(storageKey) === '1') {
      return;
    }

    if (!this._topPlaceholder) {
      this._topPlaceholder = this.context.placeholderProvider.tryCreateContent(PlaceholderName.Top, {
        onDispose: () => undefined,
      });
    }

    if (!this._topPlaceholder || !this._topPlaceholder.domElement) {
      return;
    }

    const themeProvider = this.context.serviceScope.consume(ThemeProvider.serviceKey);
    const tokens = resolveThemeTokens(themeProvider.tryGetTheme());

    const bar = document.createElement('div');
    bar.className = styles.dispatchBar;
    Object.entries(tokens.cssVariables).forEach(([k, v]) => bar.style.setProperty(k, v));

    const left = document.createElement('div');
    left.className = styles.dispatchLeft;

    const badge = document.createElement('span');
    badge.className = styles.badge;
    badge.textContent = this.properties.badgeText || 'DISPATCH';
    left.appendChild(badge);

    const msg = document.createElement('span');
    msg.textContent =
      this.properties.message || 'Editorial News Suite is active on this site.';
    left.appendChild(msg);

    if (this.properties.linkText && this.properties.linkUrl) {
      const anchor = document.createElement('a');
      anchor.className = styles.link;
      anchor.href = this.properties.linkUrl;
      anchor.textContent = this.properties.linkText;
      left.appendChild(anchor);
    }

    const closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = styles.dismissBtn;
    closeBtn.textContent = 'Dismiss';
    closeBtn.onclick = () => {
      window.sessionStorage.setItem(storageKey, '1');
      bar.remove();
    };

    bar.appendChild(left);
    bar.appendChild(closeBtn);

    this._topPlaceholder.domElement.innerHTML = '';
    this._topPlaceholder.domElement.appendChild(bar);
  };
}
