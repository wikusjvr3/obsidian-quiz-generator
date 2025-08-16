export type Question = TrueFalse | MultipleChoice | SelectAllThatApply | FillInTheBlank | Matching | ShortOrLongAnswer;

export interface Quiz {
	questions: Question[];
}

export interface TrueFalse {
	question: string;
	answer: boolean;
	rationale?: string;
}

export interface MultipleChoice {
	question: string;
	options: string[];
	answer: number;
	rationale?: string;
}

export interface SelectAllThatApply {
	question: string;
	options: string[];
	answer: number[];
	rationale?: string;
}

export interface FillInTheBlank {
	question: string;
	answer: string[];
	rationale?: string;
}

export interface Matching {
	question: string;
	answer: {
		leftOption: string;
		rightOption: string;
	}[];
	rationale?: string;
}

export interface ShortOrLongAnswer {
	question: string;
	answer: string;
	rationale?: string;
}
