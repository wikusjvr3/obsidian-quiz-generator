import { App, Component, MarkdownRenderer } from "obsidian";
import { useEffect, useRef, useState } from "react";
import { MultipleChoice } from "../../utils/types";

interface MultipleChoiceQuestionProps {
	app: App;
	question: MultipleChoice;
	userAnswer: string;
	onAnswerChange: (answer: string) => void;
}

const MultipleChoiceQuestion = ({ app, question, userAnswer, onAnswerChange }: MultipleChoiceQuestionProps) => {
	const questionRef = useRef<HTMLDivElement>(null);
	const buttonRefs = useRef<(HTMLButtonElement | null)[]>([]);

	useEffect(() => {
		const component = new Component();

		question.question.split("\\n").forEach(questionFragment => {
			if (questionRef.current) {
				MarkdownRenderer.render(app, questionFragment, questionRef.current, "", component);
			}
		});

		buttonRefs.current = buttonRefs.current.slice(0, question.options.length);
		buttonRefs.current.forEach((button, index) => {
			if (button) {
				button.innerHTML = "";
				MarkdownRenderer.render(app, question.options[index], button, "", component);
			}
		});
	}, [app, question]);

	const getButtonClass = (buttonAnswer: number) => {
		const userAnswerIndex = userAnswer === "" ? null : parseInt(userAnswer, 10);
		if (userAnswerIndex === null) return "multiple-choice-button-qg";
		const correct = buttonAnswer === question.answer;
		const selected = buttonAnswer === userAnswerIndex;
		if (correct && selected) return "multiple-choice-button-qg correct-choice-qg";
		if (correct) return "multiple-choice-button-qg correct-choice-qg not-selected-qg";
		if (selected) return "multiple-choice-button-qg incorrect-choice-qg";
		return "multiple-choice-button-qg";
	};

	return (
		<div className="question-container-qg">
			<div className="question-qg" ref={questionRef} />
			<div className="multiple-choice-container-qg">
				{question.options.map((_, index) => (
					<button
						key={index}
						ref={(el) => buttonRefs.current[index] = el}
						className={getButtonClass(index)}
						onClick={() => onAnswerChange(index.toString())}
						disabled={userAnswer !== ""}
					/>
				))}
			</div>
		</div>
	);
};

export default MultipleChoiceQuestion;
