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

  updateQuality() {
    for (const item of this.items) {
      if (
        item.name !== GildedRose.AGED_BRIE &&
        item.name !== GildedRose.BACKSTAGE_PASSES
      ) {
        this.decreaseQuality(item);
      } else {
        this.increaseQuality(item);
        if (item.name === GildedRose.BACKSTAGE_PASSES) {
          if (item.sellIn < GildedRose.BACKSTAGE_PASS_DOUBLE_QUALITY_THRESHOLD) {
            this.increaseQuality(item);
          }
          if (item.sellIn < GildedRose.BACKSTAGE_PASS_TRIPLE_QUALITY_THRESHOLD) {
            this.increaseQuality(item);
          }
        }
      }
      if (item.name !== GildedRose.SULFURAS) {
        item.sellIn--;
      }
      if (item.sellIn < 0) {
        if (item.name !== GildedRose.AGED_BRIE) {
          if (item.name !== GildedRose.BACKSTAGE_PASSES) {
            this.decreaseQuality(item);
          } else {
            item.quality = 0;
          }
        } else {
          this.increaseQuality(item);
        }
      }
    }

    return this.items;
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
