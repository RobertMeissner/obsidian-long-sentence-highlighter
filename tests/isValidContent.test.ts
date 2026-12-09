import {describe, it} from 'node:test';
import assert from 'node:assert/strict';
import {isValidContent} from '../src/sentenceUtils';

describe('isValidContent', () => {
	it('should be false, if empty', () => {
		assert.equal(isValidContent(''), false);
	});
	it('should be false, if only whitespace', () => {
		assert.equal(isValidContent('\t   '), false);
	});
	it('should be true, if non-empty and not only whitespace', () => {
		assert.equal(isValidContent('test'), true);
	});
});
