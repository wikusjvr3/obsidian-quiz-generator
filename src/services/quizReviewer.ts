import { App, Notice, TFile } from "obsidian";
import { QuizSettings } from "../settings/config";
import {
	FillInTheBlank,
	Matching,
	MultipleChoice,
	Question,
	SelectAllThatApply,
	ShortOrLongAnswer,
	TrueFalse
} from "../utils/types";
import QuizModalLogic from "../ui/quiz/quizModalLogic";

export default class QuizReviewer {
	private readonly app: App;
	private readonly settings: QuizSettings;
	private readonly quiz: Question[] = [];

	constructor(app: App, settings: QuizSettings) {
		this.app = app;
		this.settings = settings;
	}

	public async openQuiz(file: TFile | null): Promise<void> {
		if (!(file instanceof TFile)) {
			new Notice("No active file");
			return;
		}

		const fileContents = await this.app.vault.cachedRead(file);
		this.calloutParser(fileContents);
		this.spacedRepetitionParser(fileContents);

		if (this.quiz.length > 0) {
			await new QuizModalLogic(this.app, this.settings, this.quiz, [], file).renderQuiz();
		} else {
			new Notice("No questions in this note");
		}
	}

	private calloutParser(fileContents: string): void {
		const questionCallout = />\s*\[!question][+-]?\s*(.+)\s*/;
		const answerCallout = />\s*>\s*\[!success].*\s*/;

		const choices = this.generateCalloutChoicesRegex();
		const choicesAnswer = this.generateCalloutChoicesAnswerRegex();
		const multipleChoiceSelectAllThatApplyRegex = new RegExp(
			questionCallout.source +
			choices.source +
			answerCallout.source +
			choicesAnswer.source,
			"gi"
		);
		this.matchMultipleChoiceSelectAllThatApply(fileContents, multipleChoiceSelectAllThatApplyRegex);

		const groupCallout = />\s*>\s*\[!example].*\s*/;
		const groupAChoices = choices.source.substring(0, choices.source.length / 2).replace(/>/g, ">\\s*>");
		const groupBChoices = choices.source.substring(choices.source.length / 2).replace(/>/g, ">\\s*>");
		const nestedCalloutSeparator = />\s*/;
		const matchingAnswer = this.generateCalloutMatchingAnswerRegex();
		const matchingRegex = new RegExp(
			questionCallout.source +
			groupCallout.source +
			groupAChoices +
			nestedCalloutSeparator.source +
			groupCallout.source +
			groupBChoices +
			nestedCalloutSeparator.source +
			answerCallout.source +
			matchingAnswer.source,
			"gi"
		);
		this.matchMatching(fileContents, matchingRegex);

		const trueFalseFillInTheBlankShortOrLongAnswer = />\s*>\s*(.+)/;
		const trueFalseFillInTheBlankShortOrLongAnswerRegex = new RegExp(
			questionCallout.source +
			answerCallout.source +
			trueFalseFillInTheBlankShortOrLongAnswer.source,
			"gi"
		);
		this.matchTrueFalseFillInTheBlankShortOrLongAnswer(fileContents, trueFalseFillInTheBlankShortOrLongAnswerRegex);
	}

	private spacedRepetitionParser(fileContents: string): void {
		const inlineSeparator = this.escapeSpecialCharacters(this.settings.inlineSeparator);
		const multilineSeparator = this.escapeSpecialCharacters(this.settings.multilineSeparator);

		const choices = this.generateSpacedRepetitionChoicesRegex();
		const choicesAnswer = this.generateSpacedRepetitionChoicesAnswerRegex();
		const multipleChoiceSelectAllThatApply = /[*_]{0,3}(?:multiple\s*choice|select\s*all\s*that\s*apply):[*_]{0,3}\s*(.+)\s*/;
		const multipleChoiceRegex = new RegExp(
			multipleChoiceSelectAllThatApply.source +
			choices.source +
			multilineSeparator.source +
			"\\s*" +
			choicesAnswer.source +
			"(?:\\s*\\n\\s*:::\\s*(.+?))?", // Capture optional rationale starting with ::: on new line
			"gi"
		);
		this.matchMultipleChoiceSelectAllThatApply(fileContents, multipleChoiceRegex);

		const matching = /[*_]{0,3}matching:[*_]{0,3}\s*(.+)\s*/;
		const groupHeader = /.+\s*/;
		const groupAChoices = choices.source.substring(0, choices.source.length / 2);
		const groupBChoices = choices.source.substring(choices.source.length / 2);
		const matchingAnswer = this.generateSpacedRepetitionMatchingAnswerRegex();
		const matchingRegex = new RegExp(
			matching.source +
			groupHeader.source +
			groupAChoices +
			groupHeader.source +
			groupBChoices +
			multilineSeparator.source +
			"\\s*" +
			matchingAnswer.source,
			"gi"
		);
		this.matchMatching(fileContents, matchingRegex);

		const trueFalseFillInTheBlankShortOrLong = /[*_]{0,3}(?:true\s*or\s*false|fill\s*in\s*the\s*blank|(?:short|long)\s*answer):[*_]{0,3}\s*(.+?)\s*/;
		const trueFalseFillInTheBlankShortOrLongAnswer = /\s*(.+)/;
		const trueFalseFillInTheBlankShortOrLongRegex = new RegExp(
			trueFalseFillInTheBlankShortOrLong.source +
			inlineSeparator.source +
			trueFalseFillInTheBlankShortOrLongAnswer.source,
			"gi"
		);
		this.matchTrueFalseFillInTheBlankShortOrLongAnswer(fileContents, trueFalseFillInTheBlankShortOrLongRegex);
	}

	private generateCalloutChoicesRegex(): RegExp {
		const choices: string[] = [];
		for (let i = 0; i < 26; i++) {
			const letter = String.fromCharCode(97 + i);
			choices.push(`(?:>\\s*${letter}\\)\\s*(.+)\\s*)?`);
		}
		return new RegExp(choices.join(""));
	}

	private generateCalloutChoicesAnswerRegex(): RegExp {
		const choices: string[] = [];
		for (let i = 0; i < 26; i++) {
			const letter = String.fromCharCode(97 + i);
			choices.push(`(?:>\\s*>\\s*(${letter})\\).*\\s*)?`);
		}
		return new RegExp(choices.join(""));
	}

	private generateCalloutMatchingAnswerRegex(): RegExp {
		const pairs: string[] = [];
		for (let i = 0; i < 13; i++) {
			pairs.push(`(?:>\\s*>\\s*([a-m]\\)\\s*-+>\\s*[n-z]\\))\\s*)?`);
		}
		return new RegExp(pairs.join(""));
	}

	private generateSpacedRepetitionChoicesRegex(): RegExp {
		const choices: string[] = [];
		for (let i = 0; i < 26; i++) {
			const letter = String.fromCharCode(97 + i);
			choices.push(`(?:${letter}\\)\\s*(.+)\\s*)?`);
		}
		return new RegExp(choices.join(""));
	}

	private generateSpacedRepetitionChoicesAnswerRegex(): RegExp {
		const choices: string[] = [];
		for (let i = 0; i < 26; i++) {
			const letter = String.fromCharCode(97 + i);
			choices.push(`(?:(${letter})\\).*\\s*)?`);
		}
		return new RegExp(choices.join(""));
	}

	private generateSpacedRepetitionMatchingAnswerRegex(): RegExp {
		const pairs: string[] = [];
		for (let i = 0; i < 13; i++) {
			pairs.push(`(?:([a-m]\\)\\s*-+>\\s*[n-z]\\))\\s*)?`);
		}
		return new RegExp(pairs.join(""));
	}

	private matchMultipleChoiceSelectAllThatApply(fileContents: string, pattern: RegExp): void {
		const matches = fileContents.matchAll(pattern);
		for (const match of matches) {
			const options = match.slice(2, 28).filter(option => typeof option !== "undefined");
			const answerChoices = match.slice(28, match.length - 1).filter(letter => typeof letter !== "undefined");
			const potentialRationale = match[match.length - 1]; // Last capture group for rationale
			
			if (options.length === 0 || answerChoices.length === 0 || answerChoices.length > options.length) continue;
			
			let rationale: string | undefined;
			let processedAnswers = answerChoices;
			
			if (potentialRationale && potentialRationale.includes(':::')) {
				rationale = potentialRationale.split(':::').slice(1).join(':::').trim();
			} else if (answerChoices.length > 0) {
				const lastChoice = answerChoices[answerChoices.length - 1];
				if (lastChoice.includes(':::')) {
					const parts = lastChoice.split(':::');
					processedAnswers = [...answerChoices];
					processedAnswers[answerChoices.length - 1] = parts[0].trim();
					rationale = parts.slice(1).join(':::').trim();
				}
			}

			// Existing spaced repetition forward scan for ::: already handled above; now add callout rationale scan
			if (!rationale) {
				// @ts-ignore
				const matchEnd = (match.index || 0) + match[0].length;
				const remainder = fileContents.slice(matchEnd);
				const aheadLines = remainder.split(/\n/);
				for (const line of aheadLines) {
					if (/^\s*$/.test(line)) break; // stop at blank
					// new question start indicators (spaced repetition or callout)
					if (/^>\s*\[!question]/i.test(line) || /^(?:\d+\.\s+)?\*{0,2}(?:true|fill|short|long|multiple|select|matching)/i.test(line)) break;
					const calloutRationale = line.match(/^>\s*>.*?Rationale:?\s*\*?\*?(.*)$/i);
					if (calloutRationale) {
						const text = calloutRationale[1].replace(/^\*?\*?/,'').trim();
						if (text) rationale = text;
						break;
					}
				}
			}
			
			if (processedAnswers.length === 1) {
				this.quiz.push({
					question: match[1],
					options: options,
					answer: processedAnswers[0].toLowerCase().charCodeAt(0) - "a".charCodeAt(0),
					rationale: rationale
				} as MultipleChoice)
			} else {
				this.quiz.push({
					question: match[1],
					options: options,
					answer: processedAnswers.map(letter => letter.toLowerCase().charCodeAt(0) - "a".charCodeAt(0)),
					rationale: rationale
				} as SelectAllThatApply)
			}
		}
	}

	private matchMatching(fileContents: string, pattern: RegExp): void {
		const matches = fileContents.matchAll(pattern);
		for (const match of matches) {
			const leftOptions = match.slice(2, 15).filter(option => typeof option !== "undefined");
			const rightOptions = match.slice(15, 28).filter(option => typeof option !== "undefined");
			const answer: { leftOption: string, rightOption: string }[] = [];
			const pairMatches = match.slice(28).filter(option => typeof option !== "undefined");
			
			let rationale: string | undefined;
			
			pairMatches.forEach((pair, index) => {
				// Check if this is the last pair and contains rationale
				if (index === pairMatches.length - 1 && pair.includes(':::')) {
					const parts = pair.split(':::');
					const pairPart = parts[0].trim();
					rationale = parts.slice(1).join(':::').trim(); // Handle multiple ::: in rationale
					
					const [left, right] = pairPart.split(/\s*-+>\s*/);
					const leftIndex = left.toLowerCase().charCodeAt(0) - "a".charCodeAt(0);
					const rightIndex = right.toLowerCase().charCodeAt(0) - "n".charCodeAt(0);
					answer.push({ leftOption: leftOptions[leftIndex], rightOption: rightOptions[rightIndex] });
				} else {
					const [left, right] = pair.split(/\s*-+>\s*/);
					const leftIndex = left.toLowerCase().charCodeAt(0) - "a".charCodeAt(0);
					const rightIndex = right.toLowerCase().charCodeAt(0) - "n".charCodeAt(0);
					answer.push({ leftOption: leftOptions[leftIndex], rightOption: rightOptions[rightIndex] });
				}
			});

			const leftLength = leftOptions.length;
			const rightLength = rightOptions.length;
			if (leftLength === 0 || rightLength === 0 || answer.length === 0) continue;
			if (leftLength !== rightLength || leftLength !== answer.length || rightLength !== answer.length) continue;

			this.quiz.push({
				question: match[1],
				answer: answer,
				rationale: rationale
			} as Matching);
		}
	}

	private matchTrueFalseFillInTheBlankShortOrLongAnswer(fileContents: string, pattern: RegExp): void {
		const matches = fileContents.matchAll(pattern);
		for (const match of matches) {
			// The full match contains the entire question line
			const fullMatch = match[0];
			const questionText = match[1];
			const answerAndRationale = match[2];
			let answer: string;
			let rationale: string | undefined;

			// Check if there's a rationale separator
			if (answerAndRationale.includes(':::')) {
				const segments = answerAndRationale.split(':::');
				answer = segments[0].trim();
				rationale = segments.slice(1).join(':::').trim(); // Handle multiple ::: in rationale
			} else {
				answer = answerAndRationale.trim();
			}

			// Clean the question text to ensure it doesn't include any separators
			const cleanQuestion = questionText.trim();

			// Forward scan for callout rationale if not already found
			if (!rationale && fullMatch.startsWith('>')) {
				// @ts-ignore
				const matchEnd = (match.index || 0) + fullMatch.length;
				const remainder = fileContents.slice(matchEnd);
				const aheadLines = remainder.split(/\n/);
				for (const line of aheadLines) {
					if (/^\s*$/.test(line)) break;
					if (/^>\s*\[!question]/i.test(line)) break;
					const calloutRationale = line.match(/^>\s*>.*?Rationale:?\s*\*?\*?(.*)$/i);
					if (calloutRationale) {
						const text = calloutRationale[1].replace(/^\*?\*?/,'').trim();
						if (text) rationale = text;
						break;
					}
				}
			}

			if (answer.toLowerCase() === "true" || answer.toLowerCase() === "false") {
				this.quiz.push({ question: cleanQuestion, answer: answer.toLowerCase() === "true", rationale } as TrueFalse);
			} else if (/`_+`|_{3,}/.test(cleanQuestion)) {
				this.quiz.push({ question: cleanQuestion, answer: answer.split(/\s*,\s+/), rationale } as FillInTheBlank);
			} else {
				this.quiz.push({ question: cleanQuestion, answer: answer, rationale } as ShortOrLongAnswer);
			}
		}
	}

	private escapeSpecialCharacters(pattern: string): RegExp {
		const escapedPattern = pattern.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
		return new RegExp(escapedPattern);
	}
}
