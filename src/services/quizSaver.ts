import { App, normalizePath, Notice, TFile, TFolder } from "obsidian";
import { QuizSettings } from "../settings/config";
import { Question } from "../utils/types";
import {
	isFillInTheBlank,
	isMatching,
	isMultipleChoice,
	isSelectAllThatApply,
	isShortOrLongAnswer,
	isTrueFalse
} from "../utils/typeGuards";
import { shuffleArray } from "../utils/helpers";
import { SaveFormat } from "../settings/saving/savingConfig";

export default class QuizSaver {
	private readonly app: App;
	private readonly settings: QuizSettings;
	private readonly quizSources: TFile[];
	private readonly saveFilePath: string;
	private readonly validSavePath: boolean;

	constructor(app: App, settings: QuizSettings, quizSources: TFile[]) {
		this.app = app;
		this.settings = settings;
		this.quizSources = quizSources;
		this.saveFilePath = this.getSaveFilePath();
		this.validSavePath = this.app.vault.getAbstractFileByPath(this.settings.savePath) instanceof TFolder;
	}

	public async saveQuestion(question: Question): Promise<void> {
		const saveFile = await this.getSaveFile();

		if (this.settings.saveFormat === SaveFormat.SPACED_REPETITION) {
			await this.app.vault.append(saveFile, this.createSpacedRepetitionQuestion(question));
		} else {
			await this.app.vault.append(saveFile, this.createCalloutQuestion(question));
		}

		if (this.validSavePath) {
			new Notice("Question saved");
		} else {
			new Notice("Invalid save path: Question saved in vault root folder");
		}
	}

	public async saveAllQuestions(questions: Question[]): Promise<void> {
		if (questions.length === 0) return;

		const quiz: string[] = [];
		for (const question of questions) {
			if (this.settings.saveFormat === SaveFormat.SPACED_REPETITION) {
				quiz.push(this.createSpacedRepetitionQuestion(question));
			} else {
				quiz.push(this.createCalloutQuestion(question));
			}
		}

		const saveFile = await this.getSaveFile();
		await this.app.vault.append(saveFile, quiz.join(""));
		if (this.validSavePath) {
			new Notice("All questions saved");
		} else {
			new Notice("Invalid save path: All questions saved in vault root folder");
		}
	}

	private getFileNames(folder: TFolder): string[] {
		return folder.children
			.filter(file => file instanceof TFile)
			.map(file => file.name.toLowerCase())
			.filter(name => name.startsWith("quiz"));
	}

	private getSaveFilePath(): string {
		let count = 1;
		const saveFolder = this.app.vault.getAbstractFileByPath(this.settings.savePath);
		const validSavePath = saveFolder instanceof TFolder;
		const fileNames = validSavePath ? this.getFileNames(saveFolder) : this.getFileNames(this.app.vault.getRoot());

		while (fileNames.includes(`quiz ${count}.md`)) {
			count++;
		}

		return validSavePath ? normalizePath(`${this.settings.savePath}/Quiz ${count}.md`) : `Quiz ${count}.md`;
	}

	private async getSaveFile(): Promise<TFile> {
		const sourcesProperty = this.settings.quizMaterialProperty
			? `${this.settings.quizMaterialProperty}:\n${this.quizSources.map(source => `  - "${this.app.fileManager.generateMarkdownLink(source, this.saveFilePath)}"`).join("\n")}\n`
			: "";
		const initialContent = this.settings.saveFormat === SaveFormat.SPACED_REPETITION
			? `---\ntags:\n  - flashcards\n${sourcesProperty}---\n`
			: sourcesProperty
				? `---\n${sourcesProperty}---\n`
				: "";
		const saveFile = this.app.vault.getAbstractFileByPath(this.saveFilePath);
		return saveFile instanceof TFile ? saveFile : await this.app.vault.create(this.saveFilePath, initialContent);
	}

	private createCalloutQuestion(question: Question): string {
		if (isTrueFalse(question)) {
			const answer = question.answer.toString().charAt(0).toUpperCase() + question.answer.toString().slice(1);
			let result = `> [!question] ${question.question}\n` +
				`>> [!success]- Answer\n` +
				`>> ${answer}\n`;
			
			if (question.rationale) {
				result += `>> \n>> **Rationale:** ${question.rationale}\n`;
			}
			
			return result + `\n`;
		} else if (isMultipleChoice(question)) {
			const options = this.getCalloutOptions(question.options);
			let result = `> [!question] ${question.question}\n` +
				`${options.join("\n")}\n` +
				`>> [!success]- Answer\n` +
				`${options[question.answer].replace(">", ">>")}\n`;
			
			if (question.rationale) {
				result += `>> \n>> **Rationale:** ${question.rationale}\n`;
			}
			
			return result + `\n`;
		} else if (isSelectAllThatApply(question)) {
			const options = this.getCalloutOptions(question.options);
			const answers = options.filter((_, index) => question.answer.includes(index));
			let result = `> [!question] ${question.question}\n` +
				`${options.join("\n")}\n` +
				`>> [!success]- Answer\n` +
				`${answers.map(answer => answer.replace(">", ">>")).join("\n")}\n`;
			
			if (question.rationale) {
				result += `>> \n>> **Rationale:** ${question.rationale}\n`;
			}
			
			return result + `\n`;
		} else if (isFillInTheBlank(question)) {
			let result = `> [!question] ${question.question}\n` +
				`>> [!success]- Answer\n` +
				`>> ${question.answer.join(", ")}\n`;
			
			if (question.rationale) {
				result += `>> \n>> **Rationale:** ${question.rationale}\n`;
			}
			
			return result + `\n`;
		} else if (isMatching(question)) {
			const leftOptions = shuffleArray(question.answer.map(pair => pair.leftOption));
			const rightOptions = shuffleArray(question.answer.map(pair => pair.rightOption));
			const answers = this.getCalloutMatchingAnswers(leftOptions, rightOptions, question.answer);
			let result = `> [!question] ${question.question}\n` +
				`>> [!example] Group A\n` +
				`${this.getCalloutOptions(leftOptions).map(option => option.replace(">", ">>")).join("\n")}\n` +
				`>\n` +
				`>> [!example] Group B\n` +
				`${this.getCalloutOptions(rightOptions, 13).map(option => option.replace(">", ">>")).join("\n")}\n` +
				`>\n` +
				`>> [!success]- Answer\n` +
				`${answers.join("\n")}\n`;
			
			if (question.rationale) {
				result += `>> \n>> **Rationale:** ${question.rationale}\n`;
			}
			
			return result + `\n`;
		} else if (isShortOrLongAnswer(question)) {
			let result = `> [!question] ${question.question}\n` +
				`>> [!success]- Answer\n` +
				`>> ${question.answer}\n`;
			
			if (question.rationale) {
				result += `>> \n>> **Rationale:** ${question.rationale}\n`;
			}
			
			return result + `\n`;
		} else {
			return "> [!failure] Error saving question\n\n";
		}
	}

	private createSpacedRepetitionQuestion(question: Question): string {
		if (isTrueFalse(question)) {
			const answer = question.answer.toString().charAt(0).toUpperCase() + question.answer.toString().slice(1);
			let result = `**True or False:** ${question.question} ${this.settings.inlineSeparator} ${answer}`;
			
			if (question.rationale) {
				result += ` ::: ${question.rationale}`;
			}
			
			return result + `\n\n`;
		} else if (isMultipleChoice(question)) {
			const options = this.getSpacedRepetitionOptions(question.options);
			let result = `**Multiple Choice:** ${question.question}\n` +
				`${options.join("\n")}\n` +
				`${this.settings.multilineSeparator}\n` +
				`${options[question.answer]}`;
			
			if (question.rationale) {
				result += ` ::: ${question.rationale}`;
			}
			
			return result + `\n\n`;
		} else if (isSelectAllThatApply(question)) {
			const options = this.getSpacedRepetitionOptions(question.options);
			const answers = options.filter((_, index) => question.answer.includes(index));
			let result = `**Select All That Apply:** ${question.question}\n` +
				`${options.join("\n")}\n` +
				`${this.settings.multilineSeparator}\n` +
				`${answers.join("\n")}`;
			
			if (question.rationale) {
				result += ` ::: ${question.rationale}`;
			}
			
			return result + `\n\n`;
		} else if (isFillInTheBlank(question)) {
			let result = `**Fill in the Blank:** ${question.question} ${this.settings.inlineSeparator} ${question.answer.join(", ")}`;
			
			if (question.rationale) {
				result += ` ::: ${question.rationale}`;
			}
			
			return result + `\n\n`;
		} else if (isMatching(question)) {
			const leftOptions = shuffleArray(question.answer.map(pair => pair.leftOption));
			const rightOptions = shuffleArray(question.answer.map(pair => pair.rightOption));
			const answers = this.getSpacedRepetitionMatchingAnswers(leftOptions, rightOptions, question.answer);
			let result = `**Matching:** ${question.question}\n` +
				`Group A\n` +
				`${this.getSpacedRepetitionOptions(leftOptions).join("\n")}\n` +
				`Group B\n` +
				`${this.getSpacedRepetitionOptions(rightOptions, 13).join("\n")}\n` +
				`${this.settings.multilineSeparator}\n` +
				`${answers.join("\n")}`;
			
			if (question.rationale) {
				result += ` ::: ${question.rationale}`;
			}
			
			return result + `\n\n`;
		} else if (isShortOrLongAnswer(question)) {
			const type = question.answer.length < 250 ? "Short Answer" : "Long Answer";
			let result = `**${type}:** ${question.question} ${this.settings.inlineSeparator} ${question.answer}`;
			
			if (question.rationale) {
				result += ` ::: ${question.rationale}`;
			}
			
			return result + `\n\n`;
		} else {
			return "Error saving question\n\n";
		}
	}

	private getCalloutOptions(options: string[], startIndex: number = 0): string[] {
		const letters = "abcdefghijklmnopqrstuvwxyz".slice(startIndex);
		return options.map((option, index) => `> ${letters[index]}) ${option}`);
	}

	private getSpacedRepetitionOptions(options: string[], startIndex: number = 0): string[] {
		const letters = "abcdefghijklmnopqrstuvwxyz".slice(startIndex);
		return options.map((option, index) => `${letters[index]}) ${option}`);
	}

	private getCalloutMatchingAnswers(leftOptions: string[], rightOptions: string[], answer: { leftOption: string, rightOption: string }[]): string[] {
		const leftOptionIndexMap = new Map<string, number>(leftOptions.map((option, index) => [option, index]));
		const sortedAnswer = [...answer].sort((a, b) => leftOptionIndexMap.get(a.leftOption)! - leftOptionIndexMap.get(b.leftOption)!);

		return sortedAnswer.map(pair => {
			const leftLetter = String.fromCharCode(97 + leftOptions.indexOf(pair.leftOption));
			const rightLetter = String.fromCharCode(110 + rightOptions.indexOf(pair.rightOption));
			return `>> ${leftLetter}) -> ${rightLetter})`;
		});
	}

	private getSpacedRepetitionMatchingAnswers(leftOptions: string[], rightOptions: string[], answer: { leftOption: string, rightOption: string }[]): string[] {
		const leftOptionIndexMap = new Map<string, number>(leftOptions.map((option, index) => [option, index]));
		const sortedAnswer = [...answer].sort((a, b) => leftOptionIndexMap.get(a.leftOption)! - leftOptionIndexMap.get(b.leftOption)!);

		return sortedAnswer.map(pair => {
			const leftLetter = String.fromCharCode(97 + leftOptions.indexOf(pair.leftOption));
			const rightLetter = String.fromCharCode(110 + rightOptions.indexOf(pair.rightOption));
			return `${leftLetter}) -> ${rightLetter})`;
		});
	}
}
