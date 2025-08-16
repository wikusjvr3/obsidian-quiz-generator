import { App, Component, MarkdownRenderer, Notice } from "obsidian";
import { useEffect, useMemo, useRef, useState } from "react";
import { ShortOrLongAnswer } from "../../utils/types";
import { QuizSettings } from "../../settings/config";
import GeneratorFactory from "../../generators/generatorFactory";
import AnswerInput from "../components/AnswerInput";

interface ShortOrLongAnswerQuestionProps {
	app: App;
	question: ShortOrLongAnswer;
	settings: QuizSettings;
	userAnswer: string;
	onAnswerChange: (answer: string) => void;
}

const ShortOrLongAnswerQuestion = ({ app, question, settings, userAnswer, onAnswerChange }: ShortOrLongAnswerQuestionProps) => {
	const [status, setStatus] = useState<"answering" | "evaluating" | "submitted">("answering");
	const [currentInput, setCurrentInput] = useState(userAnswer);
	const component = useMemo<Component>(() => new Component(), []);
	const questionRef = useRef<HTMLDivElement>(null);
	const answerRef = useRef<HTMLButtonElement>(null);

	useEffect(() => {
		question.question.split("\\n").forEach(questionFragment => {
			if (questionRef.current) {
				questionRef.current.innerHTML = "";
				MarkdownRenderer.render(app, questionFragment, questionRef.current, "", component);
			}
		});
	}, [app, question, component]);

	useEffect(() => {
		if (answerRef.current && status === "submitted") {
			answerRef.current.innerHTML = "";
			MarkdownRenderer.render(app, question.answer, answerRef.current, "", component);
		}
	}, [app, question, component, status]);

	const handleSubmit = async (input: string) => {
		onAnswerChange(input);
		setCurrentInput(input); // Update local state to match submitted value
		if (input.toLowerCase().trim() === "skip") {
			setStatus("submitted");
			return;
		}

		try {
			setStatus("evaluating");
			new Notice("Evaluating answer...");
			const generator = GeneratorFactory.createInstance(settings);
			const similarity = await generator.shortOrLongAnswerSimilarity(input.trim(), question.answer);
			const similarityPercentage = Math.round(similarity * 100);
			if (similarityPercentage >= 80) {
				new Notice(`Correct: ${similarityPercentage}% match`);
			} else {
				new Notice(`Incorrect: ${similarityPercentage}% match`);
			}
			setStatus("submitted");
		} catch (error) {
			setStatus("answering");
			new Notice((error as Error).message, 0);
		}
	};

	return (
		<div className="question-container-qg">
			<div className="question-qg" ref={questionRef} />
			{status === "submitted" && <button className="answer-qg" ref={answerRef} title="Correct Answer" />}
			<div className={status === "submitted" ? "input-container-qg limit-height-qg" : "input-container-qg"}>
				<AnswerInput
					onSubmit={handleSubmit}
					value={currentInput}
					onInputChange={setCurrentInput}
					clearInputOnSubmit={false}
					disabled={status !== "answering"}
					allowMultiline={true}
				/>
				<div className="instruction-footnote-qg">
					Press Ctrl+Enter to submit your answer. Enter "skip" to reveal the answer.
				</div>
			</div>
		</div>
	);
};

export default ShortOrLongAnswerQuestion;
