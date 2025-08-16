import { App, TFile, Notice } from "obsidian";
import { useEffect, useState } from "react";
import { QuizSettings } from "../../settings/config";
import { Question } from "../../utils/types";
import {
	isFillInTheBlank,
	isMatching,
	isMultipleChoice,
	isSelectAllThatApply,
	isShortOrLongAnswer,
	isTrueFalse
} from "../../utils/typeGuards";
import ModalButton from "../components/ModalButton";
import TrueFalseQuestion from "./TrueFalseQuestion";
import MultipleChoiceQuestion from "./MultipleChoiceQuestion";
import SelectAllThatApplyQuestion from "./SelectAllThatApplyQuestion";
import FillInTheBlankQuestion from "./FillInTheBlankQuestion";
import MatchingQuestion from "./MatchingQuestion";
import ShortOrLongAnswerQuestion from "./ShortOrLongAnswerQuestion";
import QuizSaver from "../../services/quizSaver";
import { ResultLogger } from "../../utils/ResultLogger";

interface QuizModalProps {
	app: App;
	settings: QuizSettings;
	quiz: Question[];
	quizSaver: QuizSaver;
	reviewing: boolean;
	handleClose: () => void;
	originalNote: TFile | null;
}

const QuizModal = ({ app, settings, quiz, quizSaver, reviewing, handleClose, originalNote }: QuizModalProps) => {
	const [questionIndex, setQuestionIndex] = useState<number>(0);
	const [savedQuestions, setSavedQuestions] = useState<boolean[]>(Array(quiz.length).fill(reviewing));
	const [userAnswers, setUserAnswers] = useState<string[]>(Array(quiz.length).fill(""));
	const [startTime, setStartTime] = useState<number>(0);

	useEffect(() => {
		setStartTime(Date.now());
	}, []);

	const formatDuration = (seconds: number): string => {
		const hours = Math.floor(seconds / 3600);
		const minutes = Math.floor((seconds % 3600) / 60);
		const remainingSeconds = Math.floor(seconds % 60);

		if (hours > 0) {
			return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`;
		} else {
			return `${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`;
		}
	};

	const handleAnswerChange = (answer: string) => {
		const newAnswers = [...userAnswers];
		newAnswers[questionIndex] = answer;
		setUserAnswers(newAnswers);
	}

	const handleSaveResults = async () => {
		if (quiz.length === 0) {
			new Notice("Quiz is empty. No results to save.");
			return;
		}
		const endTime = Date.now();
		const durationInSeconds = (endTime - startTime) / 1000;
		const duration = formatDuration(durationInSeconds);
		let score = 0;
		const incorrectAnswers: { question: string; yourAnswer: string; correctAnswer: string; rationale?: string }[] = [];
		const completedAnswers: { question: string, userAnswer: string, correctAnswer: string, isCorrect: boolean, rationale?: string }[] = [];

		// Only process questions that were actually answered
		quiz.forEach((question, index) => {
			const userAnswer = userAnswers[index];
			
			// Skip questions that weren't answered
			if (!userAnswer || userAnswer === "") {
				return;
			}

			const userAnswerText = getUserAnswerText(question, userAnswer);
			const correctAnswer = getCorrectAnswer(question);
			let isCorrect = false;

			if (isTrueFalse(question)) {
				isCorrect = userAnswer.toLowerCase().trim() === question.answer.toString().toLowerCase().trim();
			} else if (isMultipleChoice(question)) {
				const userAnswerIndex = parseInt(userAnswer, 10);
				isCorrect = !isNaN(userAnswerIndex) && userAnswerIndex === question.answer;
			} else if (isSelectAllThatApply(question)) {
				const userAnswerIndices = userAnswer.split(",").map(s => parseInt(s.trim(), 10)).filter(n => !isNaN(n));
				const correctIndices = [...question.answer].sort();
				const userIndicesSorted = [...userAnswerIndices].sort();
				isCorrect = userIndicesSorted.length === correctIndices.length && 
					userIndicesSorted.every((val, i) => val === correctIndices[i]);
			} else if (isFillInTheBlank(question)) {
				// For fill in the blank, compare with each possible answer
				const userAnswerLower = userAnswer.toLowerCase().trim();
				isCorrect = question.answer.some(correctAns => 
					correctAns.toLowerCase().trim() === userAnswerLower
				);
			} else if (isMatching(question)) {
				const userPairs = userAnswer.split(';').map(p => {
					const parts = p.split(',');
					return { term: parts[0], definition: parts[1] };
				});

				const correctPairs = question.answer.map(pair => ({ term: pair.leftOption, definition: pair.rightOption }));

				if (userPairs.length === correctPairs.length) {
					const userMap = new Map(userPairs.map(p => [p.term, p.definition]));
					const correctMap = new Map(correctPairs.map(p => [p.term, p.definition]));
					if (userMap.size === correctMap.size) {
						isCorrect = true;
						for (const [key, value] of userMap) {
							if (correctMap.get(key) !== value) {
								isCorrect = false;
								break;
							}
						}
					}
				}
			} else if (isShortOrLongAnswer(question)) {
				isCorrect = userAnswer.toLowerCase().trim() === question.answer.toLowerCase().trim();
			}

			if (isCorrect) {
				score++;
			} else {
				incorrectAnswers.push({
					question: question.question,
					yourAnswer: userAnswerText,
					correctAnswer: correctAnswer,
					rationale: question.rationale
				});
			}

			completedAnswers.push({
				question: question.question,
				userAnswer: userAnswerText,
				correctAnswer: correctAnswer,
				isCorrect: isCorrect,
				rationale: question.rationale
			});
		});

		// Calculate percentage based on completed questions only
		const totalCompleted = completedAnswers.length;
		const percentage = totalCompleted > 0 ? (score / totalCompleted) * 100 : 0;
		
		const resultLogger = new ResultLogger(app);
		const noteName = originalNote ? originalNote.basename : "Generated Quiz";
		await resultLogger.save(noteName, score, totalCompleted, percentage, incorrectAnswers, duration, completedAnswers, quiz.length);
		new Notice("Results saved successfully!");
	};

	const handleQuizCompletion = async () => {
		new Notice("Quiz Complete!");
		await handleSaveResults();
		handleClose();
	};

	const getCorrectAnswer = (question: Question): string => {
		if (isTrueFalse(question)) {
			return question.answer ? "True" : "False";
		} else if (isMultipleChoice(question)) {
			return question.options[question.answer];
		} else if (isSelectAllThatApply(question)) {
			return question.answer.map(index => question.options[index]).join(", ");
		} else if (isFillInTheBlank(question)) {
			return question.answer.join(",");
		} else if (isMatching(question)) {
			return question.answer.map(pair => `${pair.leftOption} -> ${pair.rightOption}`).join(", ");
		} else if (isShortOrLongAnswer(question)) {
			return question.answer;
		}
		return "";
	}

	const getUserAnswerText = (question: Question, userAnswer: string): string => {
		if (!userAnswer || userAnswer === "") {
			return "Not answered";
		}

		if (isTrueFalse(question)) {
			return userAnswer === "true" ? "True" : userAnswer === "false" ? "False" : userAnswer;
		} else if (isMultipleChoice(question)) {
			const answerIndex = parseInt(userAnswer, 10);
			if (isNaN(answerIndex) || answerIndex < 0 || answerIndex >= question.options.length) {
				return userAnswer; // fallback to original if parsing fails
			}
			return question.options[answerIndex];
		} else if (isSelectAllThatApply(question)) {
			const answerIndices = userAnswer.split(",").map(s => parseInt(s.trim(), 10));
			const validIndices = answerIndices.filter(index => !isNaN(index) && index >= 0 && index < question.options.length);
			if (validIndices.length === 0) {
				return userAnswer; // fallback to original if parsing fails
			}
			return validIndices.map(index => question.options[index]).join(", ");
		} else if (isFillInTheBlank(question)) {
			return userAnswer;
		} else if (isMatching(question)) {
			// For matching questions, try to format the answer nicely if it's stored as pairs
			if (userAnswer.includes(';') && userAnswer.includes(',')) {
				try {
					const pairs = userAnswer.split(';');
					const formattedPairs = pairs.map(p => {
						const parts = p.split(',');
						return `${parts[0]} → ${parts[1]}`;
					});
					return formattedPairs.join(", ");
				} catch {
					return userAnswer; // fallback if parsing fails
				}
			}
			return userAnswer;
		} else if (isShortOrLongAnswer(question)) {
			return userAnswer;
		}
		return userAnswer;
	}

	const handlePreviousQuestion = () => {
		if (questionIndex > 0) {
			setQuestionIndex(questionIndex - 1);
		}
	};

	const handleSaveQuestion = async () => {
		const updatedSavedQuestions = [...savedQuestions];
		updatedSavedQuestions[questionIndex] = true;
		setSavedQuestions(updatedSavedQuestions);
		await quizSaver.saveQuestion(quiz[questionIndex]);
	};

	const handleSaveAllQuestions = async () => {
		const unsavedQuestions = quiz.filter((_, index) => !savedQuestions[index]);
		const updatedSavedQuestions = savedQuestions.map(() => true);
		setSavedQuestions(updatedSavedQuestions);
		await quizSaver.saveAllQuestions(unsavedQuestions);
	};

	const handleNextQuestion = () => {
		if (questionIndex < quiz.length - 1) {
			setQuestionIndex(questionIndex + 1);
		} else {
			handleQuizCompletion();
		}
	};

	const renderQuestion = () => {
		const question = quiz[questionIndex];
		if (isTrueFalse(question)) {
			return <TrueFalseQuestion key={questionIndex} app={app} question={question} userAnswer={userAnswers[questionIndex]} onAnswerChange={handleAnswerChange} />;
		} else if (isMultipleChoice(question)) {
			return <MultipleChoiceQuestion key={questionIndex} app={app} question={question} userAnswer={userAnswers[questionIndex]} onAnswerChange={handleAnswerChange} />;
		} else if (isSelectAllThatApply(question)) {
			return <SelectAllThatApplyQuestion key={questionIndex} app={app} question={question} userAnswer={userAnswers[questionIndex]} onAnswerChange={handleAnswerChange} />;
		} else if (isFillInTheBlank(question)) {
			return <FillInTheBlankQuestion key={questionIndex} app={app} question={question} userAnswer={userAnswers[questionIndex]} onAnswerChange={handleAnswerChange} />;
		} else if (isMatching(question)) {
			return <MatchingQuestion key={questionIndex} app={app} question={question} userAnswer={userAnswers[questionIndex]} onAnswerChange={handleAnswerChange} />;
		} else if (isShortOrLongAnswer(question)) {
			return <ShortOrLongAnswerQuestion key={questionIndex} app={app} question={question} settings={settings} userAnswer={userAnswers[questionIndex]} onAnswerChange={handleAnswerChange} />;
		}
	};

	return (
		<div className="modal-container mod-dim">
			<div className="modal-bg" style={{opacity: 0.85}} onClick={handleClose} />
			<div className="modal modal-qg">
				<div className="modal-close-button" onClick={handleClose} />
				<div className="modal-header">
					<div className="modal-title modal-title-qg">Question {questionIndex + 1} of {quiz.length}</div>
				</div>
				<div className="modal-content modal-content-flex-qg">
					<div className="modal-button-container-qg">
						<ModalButton
							icon="arrow-left"
							tooltip="Back"
							onClick={handlePreviousQuestion}
							disabled={questionIndex === 0}
						/>
						<ModalButton
							icon="save"
							tooltip="Save"
							onClick={handleSaveQuestion}
							disabled={savedQuestions[questionIndex]}
						/>
						<ModalButton
							icon="save-all"
							tooltip="Save all"
							onClick={handleSaveAllQuestions}
							disabled={!savedQuestions.includes(false)}
						/>
						<ModalButton
							icon="file-output"
							tooltip="Save Results"
							onClick={handleSaveResults}
							disabled={false}
						/>
						<ModalButton
							icon="arrow-right"
							tooltip="Next"
							onClick={handleNextQuestion}
							disabled={false}
						/>
					</div>
					<hr className="quiz-divider-qg" />
					{renderQuestion()}
				</div>
			</div>
		</div>
	);
};

export default QuizModal;
