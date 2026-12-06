import type { Item } from './gilded-rose';
import { BaseItemUpdater } from './base-item-updater';

export class AgedBrieUpdater extends BaseItemUpdater {
  protected updateQualityBeforeSellDate(item: Item): void {
    this.increaseQuality(item);
  }

  protected updateQualityAfterSellDate(item: Item): void {
    this.increaseQuality(item);
  }
}
