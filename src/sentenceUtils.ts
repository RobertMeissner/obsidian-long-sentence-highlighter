export function isValidContent(content: string): boolean {
	return !!content?.trim();
}

export function wordCount(sentence: string): number {
	return sentence
		.trim()
		.split(/\s+/)
		.filter(word => word.length > 0).length;
}

export function splitIntoSentences(content: string): string[] {
	const sentencePattern = /([.!?])\s+/g;
	const paragraphBreaks = /\n\s*\n+/g;
	return content
		.replace(sentencePattern, '$1\n')
		.replace(paragraphBreaks, '\n')
		.split('\n')
		.filter(sentence => sentence.trim().length > 0)
		.map(sentence => sentence.trim());
}

export function getLongSentences(content: string, maxWords: number): string[] {
	if (!isValidContent(content)) {
		return [];
	}
	return splitIntoSentences(content).filter(sentence => wordCount(sentence) > maxWords);
}
