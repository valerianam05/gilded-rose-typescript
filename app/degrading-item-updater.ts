import type { Item } from './gilded-rose';
import { BaseItemUpdater } from './base-item-updater';

export class DegradingItemUpdater extends BaseItemUpdater {
  protected updateQualityBeforeSellDate(item: Item): void {
    this.decreaseQuality(item);
  }

  protected updateQualityAfterSellDate(item: Item): void {
    this.decreaseQuality(item);
  }
}
