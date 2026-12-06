import type { Item } from './gilded-rose';
import { DegradingItemUpdater } from './degrading-item-updater';

export class ConjuredItemUpdater extends DegradingItemUpdater {
  protected decreaseQuality(item: Item): void {
    super.decreaseQuality(item);
    super.decreaseQuality(item);
  }
}
