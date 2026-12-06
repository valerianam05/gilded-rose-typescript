import { Item, GildedRose } from '@/gilded-rose';

const characterizationCases = [
  {
    scenario: 'degrades an ordinary item before expiration',
    name: '+5 Dexterity Vest',
    sellIn: 10,
    quality: 20,
    expectedSellIn: 9,
    expectedQuality: 19,
  },
  {
    scenario: 'degrades an ordinary item twice when it expires',
    name: 'Elixir of the Mongoose',
    sellIn: 0,
    quality: 10,
    expectedSellIn: -1,
    expectedQuality: 8,
  },
  {
    scenario: 'continues degrading an already expired ordinary item twice',
    name: 'Elixir of the Mongoose',
    sellIn: -1,
    quality: 10,
    expectedSellIn: -2,
    expectedQuality: 8,
  },
  {
    scenario: 'keeps ordinary quality at zero',
    name: 'foo',
    sellIn: 5,
    quality: 0,
    expectedSellIn: 4,
    expectedQuality: 0,
  },
  {
    scenario: 'does not degrade ordinary quality below zero on expiration',
    name: 'foo',
    sellIn: 0,
    quality: 1,
    expectedSellIn: -1,
    expectedQuality: 0,
  },
  {
    scenario: 'increases Aged Brie quality before expiration',
    name: 'Aged Brie',
    sellIn: 2,
    quality: 0,
    expectedSellIn: 1,
    expectedQuality: 1,
  },
  {
    scenario: 'increases Aged Brie quality twice when it expires',
    name: 'Aged Brie',
    sellIn: 0,
    quality: 10,
    expectedSellIn: -1,
    expectedQuality: 12,
  },
  {
    scenario: 'continues increasing expired Aged Brie quality twice',
    name: 'Aged Brie',
    sellIn: -1,
    quality: 10,
    expectedSellIn: -2,
    expectedQuality: 12,
  },
  {
    scenario: 'caps Aged Brie quality at 50',
    name: 'Aged Brie',
    sellIn: 5,
    quality: 50,
    expectedSellIn: 4,
    expectedQuality: 50,
  },
  {
    scenario: 'increases Backstage quality once at 11 days',
    name: 'Backstage passes to a TAFKAL80ETC concert',
    sellIn: 11,
    quality: 20,
    expectedSellIn: 10,
    expectedQuality: 21,
  },
  {
    scenario: 'increases Backstage quality twice at 10 days',
    name: 'Backstage passes to a TAFKAL80ETC concert',
    sellIn: 10,
    quality: 20,
    expectedSellIn: 9,
    expectedQuality: 22,
  },
  {
    scenario: 'increases Backstage quality twice at 6 days',
    name: 'Backstage passes to a TAFKAL80ETC concert',
    sellIn: 6,
    quality: 20,
    expectedSellIn: 5,
    expectedQuality: 22,
  },
  {
    scenario: 'increases Backstage quality three times at 5 days',
    name: 'Backstage passes to a TAFKAL80ETC concert',
    sellIn: 5,
    quality: 20,
    expectedSellIn: 4,
    expectedQuality: 23,
  },
  {
    scenario: 'caps Backstage quality at 50',
    name: 'Backstage passes to a TAFKAL80ETC concert',
    sellIn: 5,
    quality: 49,
    expectedSellIn: 4,
    expectedQuality: 50,
  },
  {
    scenario: 'sets expired Backstage passes quality to zero',
    name: 'Backstage passes to a TAFKAL80ETC concert',
    sellIn: 0,
    quality: 20,
    expectedSellIn: -1,
    expectedQuality: 0,
  },
  {
    scenario: 'does not change Sulfuras at its sell-by date',
    name: 'Sulfuras, Hand of Ragnaros',
    sellIn: 0,
    quality: 80,
    expectedSellIn: 0,
    expectedQuality: 80,
  },
  {
    scenario: 'does not change expired Sulfuras',
    name: 'Sulfuras, Hand of Ragnaros',
    sellIn: -1,
    quality: 80,
    expectedSellIn: -1,
    expectedQuality: 80,
  },
  {
    scenario: 'degrades Conjured items twice as fast',
    name: 'Conjured Mana Cake',
    sellIn: 5,
    quality: 10,
    expectedSellIn: 4,
    expectedQuality: 8,
  },
];

describe('Gilded Rose characterization', () => {
  it.each(characterizationCases)('$scenario', ({
    name,
    sellIn,
    quality,
    expectedSellIn,
    expectedQuality,
  }) => {
    const gildedRose = new GildedRose([new Item(name, sellIn, quality)]);
    const [updatedItem] = gildedRose.updateQuality();

    expect(updatedItem.name).toBe(name);
    expect(updatedItem.sellIn).toBe(expectedSellIn);
    expect(updatedItem.quality).toBe(expectedQuality);
  });
});

describe('Conjured items', () => {
  it.each([
    {
      scenario: 'degrades twice as fast before expiration',
      sellIn: 5,
      quality: 10,
      expectedSellIn: 4,
      expectedQuality: 8,
    },
    {
      scenario: 'degrades four points on the sell-by date',
      sellIn: 0,
      quality: 10,
      expectedSellIn: -1,
      expectedQuality: 6,
    },
    {
      scenario: 'does not reduce quality below zero when the loss exceeds it',
      sellIn: 0,
      quality: 3,
      expectedSellIn: -1,
      expectedQuality: 0,
    },
    {
      scenario: 'keeps quality at zero',
      sellIn: 5,
      quality: 0,
      expectedSellIn: 4,
      expectedQuality: 0,
    },
    {
      scenario: 'does not reduce quality below zero from one',
      sellIn: 5,
      quality: 1,
      expectedSellIn: 4,
      expectedQuality: 0,
    },
  ])('$scenario', ({
    sellIn,
    quality,
    expectedSellIn,
    expectedQuality,
  }) => {
    const item = new Item('Conjured Mana Cake', sellIn, quality);
    const [updatedItem] = new GildedRose([item]).updateQuality();

    expect(updatedItem.sellIn).toBe(expectedSellIn);
    expect(updatedItem.quality).toBe(expectedQuality);
  });
});
