import { App, TFile } from "obsidian";
import { QuizSettings } from "../../settings/config";
import { Question } from "../../utils/types";
import QuizModal from "./QuizModal";
import QuizSaver from "../../services/quizSaver";

interface QuizModalWrapperProps {
	app: App;
	settings: QuizSettings;
	quiz: Question[];
	quizSaver: QuizSaver;
	reviewing: boolean;
	handleClose: () => void;
	originalNote: TFile | null;
}

const QuizModalWrapper = ({ app, settings, quiz, quizSaver, reviewing, handleClose, originalNote }: QuizModalWrapperProps) => {
	return <QuizModal
		app={app}
		settings={settings}
		quiz={quiz}
		quizSaver={quizSaver}
		reviewing={reviewing}
		handleClose={handleClose}
		originalNote={originalNote}
	/>;
};

export default QuizModalWrapper;
