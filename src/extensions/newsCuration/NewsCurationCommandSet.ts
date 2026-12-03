import {
  BaseListViewCommandSet,
  Command,
  IListViewCommandSetExecuteEventParameters,
  ListViewStateChangedEventArgs,
} from '@microsoft/sp-listview-extensibility';
import { Dialog } from '@microsoft/sp-dialog';
import { SPHttpClient } from '@microsoft/sp-http';

export interface INewsCurationCommandSetProperties {
  targetFieldInternalName?: string;
}

export default class NewsCurationCommandSet extends BaseListViewCommandSet<INewsCurationCommandSetProperties> {
  public onInit(): Promise<void> {
    const toggleCmd: Command | undefined = this.tryGetCommand('TOGGLE_FEATURED');
    const exportCmd: Command | undefined = this.tryGetCommand('EXPORT_NEWS_JSON');
    if (toggleCmd) toggleCmd.visible = false;
    if (exportCmd) exportCmd.visible = false;

    this.context.listView.listViewStateChangedEvent.add(this, this._onListViewStateChanged);
    return Promise.resolve();
  }

  private _onListViewStateChanged = (_args: ListViewStateChangedEventArgs): void => {
    const selectedCount = this.context.listView.selectedRows?.length || 0;
    const toggleCmd: Command | undefined = this.tryGetCommand('TOGGLE_FEATURED');
    const exportCmd: Command | undefined = this.tryGetCommand('EXPORT_NEWS_JSON');

    if (toggleCmd) toggleCmd.visible = selectedCount === 1;
    if (exportCmd) exportCmd.visible = selectedCount >= 1;
    this.raiseOnChange();
  };

  public async onExecute(event: IListViewCommandSetExecuteEventParameters): Promise<void> {
    const rows = this.context.listView.selectedRows || [];
    if (rows.length === 0) return;

    if (event.itemId === 'EXPORT_NEWS_JSON') {
      const exported = rows.map((r) => ({
        id: r.getValueByName('ID'),
        title: r.getValueByName('Title'),
        fileRef: r.getValueByName('FileRef'),
      }));
      await navigator.clipboard?.writeText(JSON.stringify(exported, null, 2));
      await Dialog.alert(`Copied ${exported.length} editorial item(s) to clipboard as JSON.`);
      return;
    }

    if (event.itemId === 'TOGGLE_FEATURED') {
      const row = rows[0];
      const itemId = row.getValueByName('ID');
      const listId = this.context.pageContext.list?.id.toString();
      const fieldName = this.properties.targetFieldInternalName || 'EditorialFeatured';

      if (!listId) return;

      const currentVal = Boolean(row.getValueByName(fieldName));
      const webUrl = this.context.pageContext.web.absoluteUrl;

      const res = await this.context.spHttpClient.post(
        `${webUrl}/_api/web/lists(guid'${listId}')/items(${itemId})`,
        SPHttpClient.configurations.v1,
        {
          headers: {
            Accept: 'application/json;odata=nometadata',
            'Content-type': 'application/json;odata=nometadata',
            'IF-MATCH': '*',
            'X-HTTP-Method': 'MERGE',
          },
          body: JSON.stringify({ [fieldName]: !currentVal }),
        }
      );

      if (res.ok) {
        await Dialog.alert(`Updated "${row.getValueByName('Title')}" Featured status to ${!currentVal}.`);
      } else {
        await Dialog.alert(
          `Could not update "${fieldName}" (HTTP ${res.status}). Ensure the Editorial News Article content type is added to this library.`
        );
      }
    }
  }
}
