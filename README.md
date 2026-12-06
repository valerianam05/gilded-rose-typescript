# Gilded Rose Kata - TypeScript

This repository contains the TypeScript implementation of the Gilded Rose kata.

## Requirements

- Node.js and npm

## Install

```sh
npm install
```

The project includes an `.npmrc` setting for the legacy `ts-jest` peer dependency.

## Tests

Run the unit and golden-master tests with:

```sh
npm test
```

The tests use Vitest. They characterize the existing item rules and cover the
Conjured behavior.

## Design

`GildedRose` delegates each item update to an `ItemUpdater` selected by
`ItemUpdaterFactory`. `BaseItemUpdater` shares the daily update sequence and
quality bounds; specialized updaters implement the rules for ordinary items,
Aged Brie, Backstage passes, Sulfuras, and Conjured items.

Items whose names start with `Conjured` lose 2 quality points per day before
expiration and 4 after expiration. Quality never falls below 0. Unknown item
names use the ordinary-item behavior. Combinations of Conjured with special
item types are not defined by the kata.

## Text fixture

From the project root, run the fixture for a chosen number of days:

```sh
npx ts-node test/golden-master-text-test.ts 10
```
