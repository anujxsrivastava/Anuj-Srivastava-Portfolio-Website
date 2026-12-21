import {test} from 'node:test';
import assert from 'node:assert/strict';
import {existsSync} from 'node:fs';
import {profile, projects, about, navItems} from '../src/portfolioData.js';

test('portfolio links and project assets are valid, with unique project titles', () => {
  assert.equal(new Set(projects.map(p => p.title)).size, projects.length);
  assert.ok(projects.some(p => p.featured));
  assert.ok(projects.every(p => p.title && p.oneLiner && p.stack.length));
  for (const path of [profile.photo, profile.resumeUrl, about.photo, ...projects.map(p => p.media?.src)].filter(Boolean)) {
    assert.ok(existsSync('public' + path), 'missing asset: ' + path);
  }
  for (const url of [profile.githubUrl, profile.linkedinUrl, ...projects.flatMap(p => [p.repoUrl,p.liveUrl])].filter(Boolean)) {
    assert.equal(new URL(url).protocol, 'https:');
  }
  assert.ok(navItems.includes('Contact'));
});
