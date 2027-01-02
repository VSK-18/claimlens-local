const test = require('node:test');
const assert = require('node:assert/strict');
const posts = require('../posts.js');
const { findFlags, extractClaims } = require('../engine.js');

test('there are enough posts, and only the last two have no signs', () => {
  assert.ok(posts.length >= 10);
  assert.equal(new Set(posts).size, posts.length);
  const plain = posts.slice(-2);
  assert.deepEqual(posts.filter(post => !findFlags(post).length), plain, 'a rule or a post has changed, so the game needs another look');
});

test('a report on a practice post shows the same signs as the game', () => {
  for (const post of posts) {
    const { claims, pressure } = extractClaims(post);
    const signs = new Set(claims.filter(claim => !claim.opinion).flatMap(claim => claim.flags));
    if (pressure) signs.add('pressure');
    assert.deepEqual([...signs].sort(), findFlags(post).sort(), post);
  }
});
