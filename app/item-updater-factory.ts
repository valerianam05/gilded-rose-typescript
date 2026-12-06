import type { Item } from './gilded-rose';
import { AgedBrieUpdater } from './aged-brie-updater';
import { BackstagePassUpdater } from './backstage-pass-updater';
import { ConjuredItemUpdater } from './conjured-item-updater';
import { DegradingItemUpdater } from './degrading-item-updater';
import { ItemUpdater } from './item-updater';
import { SulfurasUpdater } from './sulfuras-updater';

export class ItemUpdaterFactory {
  private static readonly AGED_BRIE = 'Aged Brie';
  private static readonly SULFURAS = 'Sulfuras, Hand of Ragnaros';
  private static readonly BACKSTAGE_PASSES =
    'Backstage passes to a TAFKAL80ETC concert';
  private static readonly CONJURED_PREFIX = 'Conjured';

  private static readonly degradingItemUpdater = new DegradingItemUpdater();
  private static readonly conjuredItemUpdater = new ConjuredItemUpdater();
  private static readonly agedBrieUpdater = new AgedBrieUpdater();
  private static readonly backstagePassUpdater = new BackstagePassUpdater();
  private static readonly sulfurasUpdater = new SulfurasUpdater();

  static getUpdater(item: Item): ItemUpdater {
    if (item.name.startsWith(ItemUpdaterFactory.CONJURED_PREFIX)) {
      return ItemUpdaterFactory.conjuredItemUpdater;
    }

    switch (item.name) {
      case ItemUpdaterFactory.AGED_BRIE:
        return ItemUpdaterFactory.agedBrieUpdater;
      case ItemUpdaterFactory.BACKSTAGE_PASSES:
        return ItemUpdaterFactory.backstagePassUpdater;
      case ItemUpdaterFactory.SULFURAS:
        return ItemUpdaterFactory.sulfurasUpdater;
      default:
        return ItemUpdaterFactory.degradingItemUpdater;
    }
  }
}
