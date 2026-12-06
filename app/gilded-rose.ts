export class Item {
  name: string;
  sellIn: number;
  quality: number;

  constructor(name, sellIn, quality) {
    this.name = name;
    this.sellIn = sellIn;
    this.quality = quality;
  }
}

export class GildedRose {
  private static readonly MIN_QUALITY = 0;
  private static readonly MAX_QUALITY = 50;
  private static readonly AGED_BRIE = 'Aged Brie';
  private static readonly SULFURAS = 'Sulfuras, Hand of Ragnaros';
  private static readonly BACKSTAGE_PASSES =
    'Backstage passes to a TAFKAL80ETC concert';
  private static readonly BACKSTAGE_PASS_DOUBLE_QUALITY_THRESHOLD = 11;
  private static readonly BACKSTAGE_PASS_TRIPLE_QUALITY_THRESHOLD = 6;

  items: Array<Item>;

  constructor(items = [] as Array<Item>) {
    this.items = items;
  }

  updateQuality(): Array<Item> {
    for (const item of this.items) {
      this.updateItemQuality(item);
    }

    return this.items;
  }

  private updateItemQuality(item: Item): void {
    this.updateQualityBeforeSellDate(item);
    this.decreaseSellIn(item);

    if (item.sellIn < 0) {
      this.updateQualityAfterSellDate(item);
    }
  }

  private updateQualityBeforeSellDate(item: Item): void {
    if (item.name === GildedRose.AGED_BRIE) {
      this.increaseQuality(item);
      return;
    }

    if (item.name !== GildedRose.BACKSTAGE_PASSES) {
      this.decreaseQuality(item);
      return;
    }

    this.increaseQuality(item);
    if (item.sellIn < GildedRose.BACKSTAGE_PASS_DOUBLE_QUALITY_THRESHOLD) {
      this.increaseQuality(item);
    }
    if (item.sellIn < GildedRose.BACKSTAGE_PASS_TRIPLE_QUALITY_THRESHOLD) {
      this.increaseQuality(item);
    }
  }

  private decreaseSellIn(item: Item): void {
    if (item.name === GildedRose.SULFURAS) {
      return;
    }

    item.sellIn--;
  }

  private updateQualityAfterSellDate(item: Item): void {
    if (item.name === GildedRose.AGED_BRIE) {
      this.increaseQuality(item);
      return;
    }

    if (item.name === GildedRose.BACKSTAGE_PASSES) {
      item.quality = 0;
      return;
    }

    this.decreaseQuality(item);
  }

  private increaseQuality(item: Item): void {
    if (item.quality < GildedRose.MAX_QUALITY) {
      item.quality++;
    }
  }

  private decreaseQuality(item: Item): void {
    if (
      item.quality <= GildedRose.MIN_QUALITY ||
      item.name === GildedRose.SULFURAS
    ) {
      return;
    }

    item.quality--;
  }
}
