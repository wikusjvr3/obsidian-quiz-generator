import { App, Component, MarkdownRenderer, Notice } from "obsidian";
import { useEffect, useRef, useState } from "react";
import { FillInTheBlank } from "../../utils/types";
import AnswerInput from "../components/AnswerInput";

interface FillInTheBlankQuestionProps {
	app: App;
	question: FillInTheBlank;
	userAnswer: string;
	onAnswerChange: (answer: string) => void;
}

const FillInTheBlankQuestion = ({ app, question, userAnswer, onAnswerChange }: FillInTheBlankQuestionProps) => {
	const questionRef = useRef<HTMLDivElement>(null);
	const [currentInput, setCurrentInput] = useState("");

	useEffect(() => {
		const generateQuestion = () => {
			let blankIndex = 0;
			return question.question.replace(/`_+`/g, () => {
				const blank = userAnswer.split(",")[blankIndex] || "";
				blankIndex++;
				return `\`${blank}\``;
			});
		};

		if (questionRef.current) {
			questionRef.current.empty();
			const component = new Component();

			generateQuestion().split("\\n").forEach(questionFragment => {
				if (questionRef.current) {
					MarkdownRenderer.render(app, questionFragment, questionRef.current, "", component);
				}
			});
		}
	}, [app, question, userAnswer]);

	const handleSubmit = (input: string) => {
		const newAnswers = userAnswer === "" ? [] : userAnswer.split(",");
		newAnswers.push(input);
		onAnswerChange(newAnswers.join(","));
		setCurrentInput(""); // Clear local state after submission
	};

	return (
		<div className="question-container-qg">
			<div className="question-qg" ref={questionRef} />
			<div className="input-container-qg">
				<AnswerInput 
					onSubmit={handleSubmit} 
					value={currentInput}
					onInputChange={setCurrentInput}
					disabled={userAnswer.split(",").length >= question.answer.length}
				/>
				<div className="instruction-footnote-qg">
					Press Enter to submit your answer to a blank.
				</div>
			</div>
		</div>
	);
};

export default FillInTheBlankQuestion;
