import type { Item } from './gilded-rose';
import { BaseItemUpdater } from './base-item-updater';

export class BackstagePassUpdater extends BaseItemUpdater {
  private static readonly DOUBLE_QUALITY_THRESHOLD = 11;
  private static readonly TRIPLE_QUALITY_THRESHOLD = 6;

  protected updateQualityBeforeSellDate(item: Item): void {
    this.increaseQuality(item);

    if (item.sellIn < BackstagePassUpdater.DOUBLE_QUALITY_THRESHOLD) {
      this.increaseQuality(item);
    }
    if (item.sellIn < BackstagePassUpdater.TRIPLE_QUALITY_THRESHOLD) {
      this.increaseQuality(item);
    }
  }

  protected updateQualityAfterSellDate(item: Item): void {
    item.quality = 0;
  }
}
