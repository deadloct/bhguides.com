import { expect, test } from 'vitest'
import Search from './search'
import rawGuidesData from '../../data/guides.json'

const search = new Search(rawGuidesData.guides, rawGuidesData.index)

test('searching for "advanced" returns guides under Advanced Dungeons', () => {
  const results = search.Find('advanced')
  const slugs = results.map((g) => g.slug)
  expect(slugs).toContain('t17d2-zeds-solo-in-tier-trombolini-video')
})

test('searching for "d4s" returns all guides under D4s and Ancients subcategories', () => {
  const results = search.Find('d4s')
  const categories = new Set(results.map((g) => g.categoryName))
  const expectedCats = rawGuidesData.index
    .find((entry) => entry.id === 'dungeons')
    .children.find((entry) => entry.id === 'd4s-ancients')
    .children.map((entry) => entry.id)

  for (const catId of expectedCats) {
    expect(categories.has(catId)).toBe(true)
  }
})

test('searching for "dungeons" returns guides across Advanced Dungeons, D4s and Ancients, and Flags', () => {
  const results = search.Find('dungeons')
  const categories = new Set(results.map((g) => g.categoryName))
  expect(categories.has('t17d2')).toBe(true)
  expect(categories.has('t17d4')).toBe(true)
  expect(categories.has('z7f5')).toBe(true)
})

test('searching for "flags" returns guides under Flags subcategories without "flag" in their description', () => {
  const results = search.Find('flags')
  const categories = new Set(results.map((g) => g.categoryName))
  expect(categories.has('z7f5')).toBe(true)
  expect(categories.has('z15f8')).toBe(true)
})

test('searching by subcategory webname token (e.g. "z16d2") matches its guides', () => {
  const results = search.Find('z16d2')
  expect(results.map((g) => g.slug)).toContain(
    't17d2-zeds-solo-in-tier-trombolini-video'
  )
})

test('multi-term search keeps empty intersection when later terms match other guides', () => {
  const results = search.Find('advanced clover zed')
  expect(results).toEqual([])
})
