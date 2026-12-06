import type { Item } from './gilded-rose';
import type { ItemUpdater } from './item-updater';

export abstract class BaseItemUpdater implements ItemUpdater {
  private static readonly MIN_QUALITY = 0;
  private static readonly MAX_QUALITY = 50;

  update(item: Item): void {
    this.updateQualityBeforeSellDate(item);
    this.decreaseSellIn(item);

    if (item.sellIn < 0) {
      this.updateQualityAfterSellDate(item);
    }
  }

  protected abstract updateQualityBeforeSellDate(item: Item): void;

  protected updateQualityAfterSellDate(item: Item): void {
    this.updateQualityBeforeSellDate(item);
  }

  protected increaseQuality(item: Item): void {
    if (item.quality < BaseItemUpdater.MAX_QUALITY) {
      item.quality++;
    }
  }

  protected decreaseQuality(item: Item): void {
    if (item.quality > BaseItemUpdater.MIN_QUALITY) {
      item.quality--;
    }
  }

  private decreaseSellIn(item: Item): void {
    item.sellIn--;
  }
}
