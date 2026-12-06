import type { Item } from './gilded-rose';
import { DegradingItemUpdater } from './degrading-item-updater';

export class ConjuredItemUpdater extends DegradingItemUpdater {
  protected updateQualityBeforeSellDate(item: Item): void {
    this.decreaseQuality(item);
    this.decreaseQuality(item);
  }

  protected updateQualityAfterSellDate(item: Item): void {
    this.decreaseQuality(item);
    this.decreaseQuality(item);
  }
}
