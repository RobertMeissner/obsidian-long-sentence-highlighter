import {describe, it} from 'node:test';
import assert from 'node:assert/strict';
import {getLongSentences} from '../src/sentenceUtils';

const MAX_WORDS = 10;

describe('getLongSentences', () => {
	it('should identify long sentence', () => {
		const content =
			'This is a very long sentence that is far beyond the limit of the 10 words that commonly people want to read.';
		assert.equal(getLongSentences(content, MAX_WORDS).length, 1);
	});
	it('should ignore short sentence', () => {
		assert.equal(getLongSentences('This is a short sentence.', MAX_WORDS).length, 0);
	});
	it('should ignore multiple short sentences', () => {
		const content = 'This is a short sentence. This too. This is a short sentence.';
		assert.equal(getLongSentences(content, MAX_WORDS).length, 0);
	});
	it('should identify a long sentence in a series of short and long sentences', () => {
		const content =
			'This is a short sentence. This too. ' +
			'This is a very long sentence that is far beyond the limit of the 10 words that commonly people want to read.  ' +
			'This is a really short sentence?  This is a short sentence! ' +
			'Just some text at the end without punctuation';
		assert.equal(getLongSentences(content, MAX_WORDS).length, 1);
	});
	it('should identify sentences missing whitespace in between', () => {
		const content = 'This is a short sentence.This too.But there is no whitespace between them!';
		assert.equal(getLongSentences(content, MAX_WORDS).length, 1);
	});
	it('should not highlight empty content', () => {
		assert.equal(getLongSentences('', MAX_WORDS).length, 0);
	});
	it('should not highlight too short content', () => {
		assert.equal(getLongSentences('short no punctuation', MAX_WORDS).length, 0);
	});
});
