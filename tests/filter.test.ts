import test from 'node:test';
import assert from 'node:assert/strict';
import { filterProfiles } from '../src/portal/filter.ts';

const profile = (id: string, extra = {}) => ({
  id, name: `Person ${id}`, graduationYear: 2029, major: 'Finance', experience: 'Beginner',
  timeline: 'Spring 2027', availability: ['Weekends'], format: ['Virtual'], ...extra,
});
const people = [
  profile('a'),
  profile('b', { major: 'Economics', experience: 'Advanced', availability: ['Weekends', 'Weekday mornings'] }),
  profile('c', { timeline: 'Fall 2027', format: ['Virtual', 'In person'] }),
];
const none = { search: '', experience: '', timeline: '', availability: '', format: '' };
const ids = (filters: object) => filterProfiles(people, { ...none, ...filters }).map((p) => p.id).join('');

test('no filters shows everyone', () => assert.equal(ids({}), 'abc'));
test('search ignores case and matches every word', () => {
  assert.equal(ids({ search: ' ECON ' }), 'b');
  assert.equal(ids({ search: 'person finance' }), 'ac');
});
test('single-choice filters', () => {
  assert.equal(ids({ experience: 'Advanced' }), 'b');
  assert.equal(ids({ timeline: 'Fall 2027' }), 'c');
});
test('multi-choice fields match any of a person\'s values', () => {
  assert.equal(ids({ availability: 'Weekday mornings' }), 'b');
  assert.equal(ids({ format: 'In person' }), 'c');
});
test('filters combine', () => assert.equal(ids({ timeline: 'Spring 2027', experience: 'Advanced', search: 'finance' }), ''));
