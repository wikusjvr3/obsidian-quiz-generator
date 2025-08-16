import { App, Component, MarkdownRenderer } from "obsidian";
import { useEffect, useRef } from "react";
import { TrueFalse } from "../../utils/types";

interface TrueFalseQuestionProps {
	app: App;
	question: TrueFalse;
	userAnswer: string;
	onAnswerChange: (answer: string) => void;
}

const TrueFalseQuestion = ({ app, question, userAnswer, onAnswerChange }: TrueFalseQuestionProps) => {
	const questionRef = useRef<HTMLDivElement>(null);

	useEffect(() => {
		const component = new Component();

		question.question.split("\\n").forEach(questionFragment => {
			if (questionRef.current) {
				MarkdownRenderer.render(app, questionFragment, questionRef.current, "", component);
			}
		});
	}, [app, question]);

	const getButtonClass = (buttonAnswer: boolean) => {
		const userAnswerBool = userAnswer === "true" ? true : userAnswer === "false" ? false : null;
		if (userAnswerBool === null) return "true-false-button-qg";
		const correct = buttonAnswer === question.answer;
		const selected = buttonAnswer === userAnswerBool;
		if (correct && selected) return "true-false-button-qg correct-choice-qg";
		if (correct) return "true-false-button-qg correct-choice-qg not-selected-qg";
		if (selected) return "true-false-button-qg incorrect-choice-qg";
		return "true-false-button-qg";
	};

	return (
		<div className="question-container-qg">
			<div className="question-qg" ref={questionRef} />
			<div className="true-false-container-qg">
				<button
					className={getButtonClass(true)}
					onClick={() => onAnswerChange("true")}
					disabled={userAnswer !== ""}
				>
					True
				</button>
				<button
					className={getButtonClass(false)}
					onClick={() => onAnswerChange("false")}
					disabled={userAnswer !== ""}
				>
					False
				</button>
			</div>
		</div>
	);
};

export default TrueFalseQuestion;
