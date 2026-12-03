import * as React from 'react';
import * as ReactDom from 'react-dom';
import { Version } from '@microsoft/sp-core-library';
import {
  IPropertyPaneConfiguration,
  PropertyPaneDropdown,
  PropertyPaneSlider,
  PropertyPaneTextField,
  PropertyPaneToggle,
} from '@microsoft/sp-property-pane';
import { BaseClientSideWebPart } from '@microsoft/sp-webpart-base';
import { IReadonlyTheme, ThemeChangedEventArgs, ThemeProvider } from '@microsoft/sp-component-base';
import * as strings from 'EditorialNewsWebPartStrings';
import { EditorialNews } from './components/EditorialNews';
import { IEditorialNewsProps } from './components/IEditorialNewsProps';
import { NewsDataSourceMode, NewsLayoutType, NewsSortOrder, ShowcaseEdition } from '../../models/INewsArticle';

export interface IEditorialNewsWebPartProps {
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
}

const SHOWCASE_COPY: Record<ShowcaseEdition, { headingTitle: string; subtitle: string }> = {
  productDesign: {
    headingTitle: 'Studio Dispatch',
    subtitle: 'Design systems, customer research, and accessibility across the product studio.',
  },
  cloudEngineering: {
    headingTitle: 'Cloud Engineering Briefing',
    subtitle: 'Platform resilience, engineering craft, and operations across the cloud organization.',
  },
  peopleOperations: {
    headingTitle: 'People & Culture',
    subtitle: 'The programs, guidance, and stories that help teams do their best work.',
  },
};

export default class EditorialNewsWebPart extends BaseClientSideWebPart<IEditorialNewsWebPartProps> {
  private _themeProvider: ThemeProvider | undefined;
  private _themeVariant: IReadonlyTheme | undefined;

  protected onInit(): Promise<void> {
    this._themeProvider = this.context.serviceScope.consume(ThemeProvider.serviceKey);
    this._themeVariant = this._themeProvider.tryGetTheme();
    this._themeProvider.themeChangedEvent.add(this, this._handleThemeChangedEvent);
    return super.onInit();
  }

  private _handleThemeChangedEvent = (args: ThemeChangedEventArgs): void => {
    this._themeVariant = args.theme;
    this.render();
  };

  public render(): void {
    const showcaseEdition = this.properties.showcaseEdition || 'cloudEngineering';
    const showcaseCopy = SHOWCASE_COPY[showcaseEdition];
    const element: React.ReactElement<IEditorialNewsProps> = React.createElement(EditorialNews, {
      context: this.context,
      themeVariant: this._themeVariant,
      headingTitle: this.properties.headingTitle || showcaseCopy.headingTitle,
      subtitle: this.properties.subtitle || showcaseCopy.subtitle,
      layout: this.properties.layout || 'broadsheet',
      sourceMode: this.properties.sourceMode || 'auto',
      showcaseEdition,
      customListTitle: this.properties.customListTitle || 'Editorial News',
      maxItems: this.properties.maxItems || 6,
      sortOrder: this.properties.sortOrder || 'featuredFirst',
      onlyFeatured: Boolean(this.properties.onlyFeatured),
      showToolbar: this.properties.showToolbar !== false,
      showSearch: this.properties.showSearch !== false,
      showCategoryPills: this.properties.showCategoryPills !== false,
      showAuthorInfo: this.properties.showAuthorInfo !== false,
      showReadingTime: this.properties.showReadingTime !== false,
      showEngagementMetrics: this.properties.showEngagementMetrics !== false,
      openInQuickReader: this.properties.openInQuickReader !== false,
      onLayoutChange: (nextLayout: NewsLayoutType) => {
        this.properties.layout = nextLayout;
        this.render();
      },
    });

    ReactDom.render(element, this.domElement);
  }

  protected onDispose(): void {
    if (this._themeProvider) {
      this._themeProvider.themeChangedEvent.remove(this, this._handleThemeChangedEvent);
    }
    ReactDom.unmountComponentAtNode(this.domElement);
  }

  protected get dataVersion(): Version {
    return Version.parse('1.0');
  }

  protected getPropertyPaneConfiguration(): IPropertyPaneConfiguration {
    return {
      pages: [
        {
          header: { description: strings.PropertyPaneDescription },
          groups: [
            {
              groupName: strings.LayoutGroupName,
              groupFields: [
                PropertyPaneTextField('headingTitle', {
                  label: 'Section Heading',
                }),
                PropertyPaneTextField('subtitle', {
                  label: 'Editorial Deck / Subtitle',
                  multiline: true,
                }),
                PropertyPaneDropdown('layout', {
                  label: 'Default Editorial Layout',
                  options: [
                    { key: 'broadsheet', text: 'Broadsheet (Flagship Hero + Side Ledger)' },
                    { key: 'editorialGrid', text: 'Editorial Grid (3-Column Cards)' },
                    { key: 'magazineSplit', text: 'Magazine Split (Horizontal Feature Rows)' },
                    { key: 'compactBrief', text: 'Compact Brief (Executive Digest)' },
                    { key: 'spotlightCarousel', text: 'Spotlight Carousel (Interactive Stage)' },
                  ],
                }),
              ],
            },
            {
              groupName: strings.DataGroupName,
              groupFields: [
                PropertyPaneDropdown('sourceMode', {
                  label: 'Data Source Mode',
                  options: [
                    { key: 'auto', text: 'Auto (Site Pages -> Custom List -> Showcase)' },
                    { key: 'sitePages', text: 'SharePoint Site Pages (Promoted News)' },
                    { key: 'customList', text: 'Custom SharePoint News List' },
                    { key: 'mock', text: 'Curated Showcase Dataset (Demo / QA)' },
                  ],
                }),
                PropertyPaneTextField('customListTitle', {
                  label: 'Custom List Title (when using List or Auto)',
                }),
                PropertyPaneDropdown('showcaseEdition', {
                  label: 'Showcase Pitch Edition',
                  options: [
                    { key: 'productDesign', text: 'Product Design' },
                    { key: 'cloudEngineering', text: 'Cloud Engineering' },
                    { key: 'peopleOperations', text: 'People Operations' },
                  ],
                }),
                PropertyPaneSlider('maxItems', {
                  label: 'Maximum Stories Displayed',
                  min: 3,
                  max: 12,
                  step: 1,
                }),
                PropertyPaneDropdown('sortOrder', {
                  label: 'Story Ordering',
                  options: [
                    { key: 'featuredFirst', text: 'Featured Stories First, Then Newest' },
                    { key: 'newest', text: 'Newest Published First' },
                    { key: 'oldest', text: 'Oldest First' },
                    { key: 'titleAsc', text: 'Alphabetical (A-Z)' },
                  ],
                }),
                PropertyPaneToggle('onlyFeatured', {
                  label: 'Filter to Featured Stories Only',
                }),
              ],
            },
            {
              groupName: strings.DisplayGroupName,
              groupFields: [
                PropertyPaneToggle('showToolbar', { label: 'Show Interactive Layout Switcher Bar' }),
                PropertyPaneToggle('showSearch', { label: 'Show Live Search Input' }),
                PropertyPaneToggle('showCategoryPills', { label: 'Show Category Filter Pills' }),
                PropertyPaneToggle('showAuthorInfo', { label: 'Show Author & Role Byline' }),
                PropertyPaneToggle('showReadingTime', { label: 'Show Reading Time Estimate' }),
                PropertyPaneToggle('showEngagementMetrics', { label: 'Show Views / Reactions Metadata' }),
                PropertyPaneToggle('openInQuickReader', { label: 'Open Stories in Slide-Over Reader Drawer' }),
              ],
            },
          ],
        },
      ],
    };
  }
}
