import { __awaiter } from "tslib";
import { getFrontMatterInfo, Modal, Notice, Scope, TFile, TFolder, Vault } from "obsidian";
import { isFillInTheBlank, isMatching, isMultipleChoice, isSelectAllThatApply, isShortOrLongAnswer, isTrueFalse } from "../../utils/typeGuards";
import NoteAndFolderSelector from "./noteAndFolderSelector";
import NoteViewerModal from "./noteViewerModal";
import FolderViewerModal from "./folderViewerModal";
import GeneratorFactory from "../../generators/generatorFactory";
import QuizModalLogic from "../quiz/quizModalLogic";
import { cleanUpNoteContents } from "../../utils/markdownCleaner";
import { countNoteTokens, setIconAndTooltip } from "../../utils/helpers";
import { Provider } from "../../generators/providers";
var SelectorModalButton;
(function (SelectorModalButton) {
    SelectorModalButton[SelectorModalButton["CLEAR"] = 0] = "CLEAR";
    SelectorModalButton[SelectorModalButton["QUIZ"] = 1] = "QUIZ";
    SelectorModalButton[SelectorModalButton["NOTE"] = 2] = "NOTE";
    SelectorModalButton[SelectorModalButton["FOLDER"] = 3] = "FOLDER";
    SelectorModalButton[SelectorModalButton["GENERATE"] = 4] = "GENERATE";
})(SelectorModalButton || (SelectorModalButton = {}));
export default class SelectorModal extends Modal {
    constructor(app, settings) {
        super(app);
        this.selectedNotes = new Map();
        this.selectedNoteFiles = new Map();
        this.promptTokens = 0;
        this.settings = settings;
        this.notePaths = this.app.vault.getMarkdownFiles().map(file => file.path);
        this.folderPaths = this.app.vault.getAllFolders(true).map(folder => folder.path);
        this.scope = new Scope(this.app.scope);
        this.scope.register([], "Escape", () => this.close());
        this.modalEl.addClass("modal-qg");
        this.contentEl.addClass("modal-content-qg");
        this.titleEl.addClass("modal-title-qg");
        this.titleEl.setText("Selected Notes");
        this.itemContainer = this.contentEl.createDiv("item-container-qg");
        this.tokenContainer = this.contentEl.createSpan("prompt-tokens-qg");
        this.tokenContainer.textContent = "Prompt tokens: " + this.promptTokens;
        this.buttonMap = this.activateButtons();
    }
    onOpen() {
        super.onOpen();
        this.toggleButtons([SelectorModalButton.CLEAR, SelectorModalButton.QUIZ, SelectorModalButton.GENERATE], true);
    }
    activateButtons() {
        const buttonContainer = this.contentEl.createDiv("modal-button-container-qg");
        const clearButton = buttonContainer.createEl("button", "modal-button-qg");
        const openQuizButton = buttonContainer.createEl("button", "modal-button-qg");
        const addNoteButton = buttonContainer.createEl("button", "modal-button-qg");
        const addFolderButton = buttonContainer.createEl("button", "modal-button-qg");
        const generateQuizButton = buttonContainer.createEl("button", "modal-button-qg");
        const buttonMap = {
            [SelectorModalButton.CLEAR]: clearButton,
            [SelectorModalButton.QUIZ]: openQuizButton,
            [SelectorModalButton.NOTE]: addNoteButton,
            [SelectorModalButton.FOLDER]: addFolderButton,
            [SelectorModalButton.GENERATE]: generateQuizButton,
        };
        setIconAndTooltip(clearButton, "book-x", "Remove all");
        setIconAndTooltip(openQuizButton, "scroll-text", "Open quiz");
        setIconAndTooltip(addNoteButton, "file-plus-2", "Add note");
        setIconAndTooltip(addFolderButton, "folder-plus", "Add folder");
        setIconAndTooltip(generateQuizButton, "webhook", "Generate");
        const clearHandler = () => {
            this.toggleButtons([SelectorModalButton.CLEAR, SelectorModalButton.GENERATE], true);
            this.selectedNotes.clear();
            this.selectedNoteFiles.clear();
            this.itemContainer.empty();
            this.updatePromptTokens(0);
            this.notePaths = this.app.vault.getMarkdownFiles().map(file => file.path);
            this.folderPaths = this.app.vault.getAllFolders(true).map(folder => folder.path);
        };
        const openQuizHandler = () => __awaiter(this, void 0, void 0, function* () { var _a; return yield ((_a = this.quiz) === null || _a === void 0 ? void 0 : _a.renderQuiz()); });
        const addNoteHandler = () => this.openNoteSelector();
        const addFolderHandler = () => this.openFolderSelector();
        const generateQuizHandler = () => __awaiter(this, void 0, void 0, function* () {
            if (!this.validGenerationSettings()) {
                new Notice("Invalid generation settings or prompt contains 0 tokens");
                return;
            }
            this.toggleButtons([SelectorModalButton.GENERATE], true);
            try {
                new Notice("Generating...");
                const generator = GeneratorFactory.createInstance(this.settings);
                const generatedQuestions = yield generator.generateQuiz([...this.selectedNotes.values()]);
                if (generatedQuestions === null) {
                    this.toggleButtons([SelectorModalButton.GENERATE], false);
                    new Notice("Error: Generation returned nothing");
                    return;
                }
                const quiz = JSON.parse(generatedQuestions.replace(/\\+/g, "\\\\"));
                const questions = [];
                quiz.questions.forEach(question => {
                    if (isTrueFalse(question)) {
                        questions.push(question);
                    }
                    else if (isMultipleChoice(question)) {
                        questions.push(question);
                    }
                    else if (isSelectAllThatApply(question)) {
                        questions.push(question);
                    }
                    else if (isFillInTheBlank(question)) {
                        const normalizeBlanks = (str) => {
                            return this.settings.provider !== Provider.COHERE ? str : str.replace(/_{2,}|\$_{2,}\$/g, "`____`");
                        };
                        questions.push({ question: normalizeBlanks(question.question), answer: question.answer });
                    }
                    else if (isMatching(question)) {
                        questions.push(question);
                    }
                    else if (isShortOrLongAnswer(question)) {
                        questions.push(question);
                    }
                    else {
                        new Notice("A question was generated incorrectly");
                    }
                });
                this.quiz = new QuizModalLogic(this.app, this.settings, questions, [...this.selectedNoteFiles.values()].flat());
                yield this.quiz.renderQuiz();
                this.toggleButtons([SelectorModalButton.QUIZ], false);
            }
            catch (error) {
                new Notice(error.message, 0);
            }
            finally {
                this.toggleButtons([SelectorModalButton.GENERATE], false);
            }
        });
        clearButton.addEventListener("click", clearHandler);
        openQuizButton.addEventListener("click", openQuizHandler);
        addNoteButton.addEventListener("click", addNoteHandler);
        addFolderButton.addEventListener("click", addFolderHandler);
        generateQuizButton.addEventListener("click", generateQuizHandler);
        return buttonMap;
    }
    openNoteSelector() {
        const selector = new NoteAndFolderSelector(this.app, this.notePaths, this.modalEl, this.addNote.bind(this));
        selector.open();
    }
    openFolderSelector() {
        const selector = new NoteAndFolderSelector(this.app, this.folderPaths, this.modalEl, this.addFolder.bind(this));
        selector.open();
    }
    addNote(note) {
        return __awaiter(this, void 0, void 0, function* () {
            const selectedNote = this.app.vault.getAbstractFileByPath(note);
            if (selectedNote instanceof TFile) {
                this.notePaths = this.notePaths.filter(notePath => notePath !== selectedNote.path);
                this.openNoteSelector();
                const noteContents = yield this.app.vault.cachedRead(selectedNote);
                this.selectedNotes.set(selectedNote.path, cleanUpNoteContents(noteContents, getFrontMatterInfo(noteContents).exists));
                this.selectedNoteFiles.set(selectedNote.path, [selectedNote]);
                this.renderNote(selectedNote);
            }
        });
    }
    addFolder(folder) {
        return __awaiter(this, void 0, void 0, function* () {
            const selectedFolder = this.app.vault.getAbstractFileByPath(folder);
            if (selectedFolder instanceof TFolder) {
                this.folderPaths = this.folderPaths.filter(folderPath => folderPath !== selectedFolder.path);
                this.openFolderSelector();
                const folderContents = [];
                const notes = [];
                const promises = [];
                Vault.recurseChildren(selectedFolder, (file) => {
                    var _a;
                    if (file instanceof TFile && file.extension === "md" &&
                        (this.settings.includeSubfolderNotes || ((_a = file.parent) === null || _a === void 0 ? void 0 : _a.path) === selectedFolder.path)) {
                        promises.push((() => __awaiter(this, void 0, void 0, function* () {
                            const noteContents = yield this.app.vault.cachedRead(file);
                            folderContents.push(cleanUpNoteContents(noteContents, getFrontMatterInfo(noteContents).exists));
                            notes.push(file);
                        }))());
                    }
                });
                yield Promise.all(promises);
                this.selectedNotes.set(selectedFolder.path, folderContents.join(" "));
                this.selectedNoteFiles.set(selectedFolder.path, notes);
                this.renderFolder(selectedFolder);
            }
        });
    }
    renderNote(note) {
        const tokens = this.renderNoteOrFolder(note, this.settings.showNotePath ? note.path : note.basename);
        this.toggleButtons([SelectorModalButton.CLEAR, SelectorModalButton.GENERATE], false);
        this.updatePromptTokens(this.promptTokens + tokens);
    }
    renderFolder(folder) {
        let folderName = this.settings.showFolderPath ? folder.path : folder.name;
        if (folder.path === "/") {
            folderName = this.app.vault.getName() + " (Vault)";
        }
        const tokens = this.renderNoteOrFolder(folder, folderName);
        this.toggleButtons([SelectorModalButton.CLEAR, SelectorModalButton.GENERATE], false);
        this.updatePromptTokens(this.promptTokens + tokens);
    }
    renderNoteOrFolder(item, fileName) {
        const itemContainer = this.itemContainer.createDiv("item-qg");
        itemContainer.textContent = fileName;
        const tokensElement = itemContainer.createDiv("item-tokens-qg");
        const tokens = countNoteTokens(this.selectedNotes.get(item.path));
        tokensElement.textContent = tokens + " tokens";
        const viewContentsButton = itemContainer.createEl("button", "item-button-qg");
        setIconAndTooltip(viewContentsButton, "eye", "View contents");
        viewContentsButton.addEventListener("click", () => __awaiter(this, void 0, void 0, function* () {
            if (item instanceof TFile) {
                new NoteViewerModal(this.app, item, this.modalEl).open();
            }
            else {
                new FolderViewerModal(this.app, this.settings, this.modalEl, item).open();
            }
        }));
        const removeButton = itemContainer.createEl("button", "item-button-qg");
        setIconAndTooltip(removeButton, "x", "Remove");
        removeButton.addEventListener("click", () => {
            this.removeNoteOrFolder(item, itemContainer);
            this.updatePromptTokens(this.promptTokens - tokens);
            if (this.selectedNotes.size === 0) {
                this.toggleButtons([SelectorModalButton.CLEAR, SelectorModalButton.GENERATE], true);
            }
        });
        return tokens;
    }
    removeNoteOrFolder(item, element) {
        this.selectedNotes.delete(item.path);
        this.selectedNoteFiles.delete(item.path);
        this.itemContainer.removeChild(element);
        item instanceof TFile ? this.notePaths.push(item.path) : this.folderPaths.push(item.path);
    }
    toggleButtons(buttons, disabled) {
        buttons.forEach(button => this.buttonMap[button].disabled = disabled);
    }
    updatePromptTokens(tokens) {
        this.promptTokens = tokens;
        this.tokenContainer.textContent = "Prompt tokens: " + this.promptTokens;
    }
    validGenerationSettings() {
        return (this.settings.generateTrueFalse || this.settings.generateMultipleChoice ||
            this.settings.generateSelectAllThatApply || this.settings.generateFillInTheBlank ||
            this.settings.generateMatching || this.settings.generateShortAnswer || this.settings.generateLongAnswer) &&
            this.promptTokens > 0;
    }
}
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2VsZWN0b3JNb2RhbC5qcyIsInNvdXJjZVJvb3QiOiIiLCJzb3VyY2VzIjpbInNlbGVjdG9yTW9kYWwudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IjtBQUFBLE9BQU8sRUFBTyxrQkFBa0IsRUFBRSxLQUFLLEVBQUUsTUFBTSxFQUFFLEtBQUssRUFBaUIsS0FBSyxFQUFFLE9BQU8sRUFBRSxLQUFLLEVBQUUsTUFBTSxVQUFVLENBQUM7QUFHL0csT0FBTyxFQUNOLGdCQUFnQixFQUNoQixVQUFVLEVBQ1YsZ0JBQWdCLEVBQ2hCLG9CQUFvQixFQUNwQixtQkFBbUIsRUFDbkIsV0FBVyxFQUNYLE1BQU0sd0JBQXdCLENBQUM7QUFDaEMsT0FBTyxxQkFBcUIsTUFBTSx5QkFBeUIsQ0FBQztBQUM1RCxPQUFPLGVBQWUsTUFBTSxtQkFBbUIsQ0FBQztBQUNoRCxPQUFPLGlCQUFpQixNQUFNLHFCQUFxQixDQUFDO0FBQ3BELE9BQU8sZ0JBQWdCLE1BQU0sbUNBQW1DLENBQUM7QUFDakUsT0FBTyxjQUFjLE1BQU0sd0JBQXdCLENBQUM7QUFDcEQsT0FBTyxFQUFFLG1CQUFtQixFQUFFLE1BQU0sNkJBQTZCLENBQUM7QUFDbEUsT0FBTyxFQUFFLGVBQWUsRUFBRSxpQkFBaUIsRUFBRSxNQUFNLHFCQUFxQixDQUFDO0FBQ3pFLE9BQU8sRUFBRSxRQUFRLEVBQUUsTUFBTSw0QkFBNEIsQ0FBQztBQUV0RCxJQUFXLG1CQU1WO0FBTkQsV0FBVyxtQkFBbUI7SUFDN0IsK0RBQUssQ0FBQTtJQUNMLDZEQUFJLENBQUE7SUFDSiw2REFBSSxDQUFBO0lBQ0osaUVBQU0sQ0FBQTtJQUNOLHFFQUFRLENBQUE7QUFDVCxDQUFDLEVBTlUsbUJBQW1CLEtBQW5CLG1CQUFtQixRQU03QjtBQUVELE1BQU0sQ0FBQyxPQUFPLE9BQU8sYUFBYyxTQUFRLEtBQUs7SUFZL0MsWUFBWSxHQUFRLEVBQUUsUUFBc0I7UUFDM0MsS0FBSyxDQUFDLEdBQUcsQ0FBQyxDQUFDO1FBVEssa0JBQWEsR0FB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USxDQUFDLGtCQUFrQixDQUFDO1lBQ3hHLElBQUksQ0FBQyxZQUFZLEdBQUcsQ0FBQyxDQUFDO0lBQ3hCLENBQUM7Q0FDRCIsInNvdXJjZXNDb250ZW50IjpbImltcG9ydCB7IEFwcCwgZ2V0RnJvbnRNYXR0ZXJJbmZvLCBNb2RhbCwgTm90aWNlLCBTY29wZSwgVEFic3RyYWN0RmlsZSwgVEZpbGUsIFRGb2xkZXIsIFZhdWx0IH0gZnJvbSBcIm9ic2lkaWFuXCI7XHJcbmltcG9ydCB7IFF1aXpTZXR0aW5ncyB9IGZyb20gXCIuLi8uLi9zZXR0aW5ncy9jb25maWdcIjtcclxuaW1wb3J0IHsgUXVlc3Rpb24sIFF1aXogfSBmcm9tIFwiLi4vLi4vdXRpbHMvdHlwZXNcIjtcclxuaW1wb3J0IHtcclxuXHRpc0ZpbGxJblRoZUJsYW5rLFxyXG5cdGlzTWF0Y2hpbmcsXHJcblx0aXNNdWx0aXBsZUNob2ljZSxcclxuXHRpc1NlbGVjdEFsbFRoYXRBcHBseSxcclxuXHRpc1Nob3J0T3JMb25nQW5zd2VyLFxyXG5cdGlzVHJ1ZUZhbHNlXHJcbn0gZnJvbSBcIi4uLy4uL3V0aWxzL3R5cGVHdWFyZHNcIjtcclxuaW1wb3J0IE5vdGVBbmRGb2xkZXJTZWxlY3RvciBmcm9tIFwiLi9ub3RlQW5kRm9sZGVyU2VsZWN0b3JcIjtcclxuaW1wb3J0IE5vdGVWaWV3ZXJNb2RhbCBmcm9tIFwiLi9ub3RlVmlld2VyTW9kYWxcIjtcclxuaW1wb3J0IEZvbGRlclZpZXdlck1vZGFsIGZyb20gXCIuL2ZvbGRlclZpZXdlck1vZGFsXCI7XHJcbmltcG9ydCBHZW5lcmF0b3JGYWN0b3J5IGZyb20gXCIuLi8uLi9nZW5lcmF0b3JzL2dlbmVyYXRvckZhY3RvcnlcIjtcclxuaW1wb3J0IFF1aXpNb2RhbExvZ2ljIGZyb20gXCIuLi9xdWl6L3F1aXpNb2RhbExvZ2ljXCI7XHJcbmltcG9ydCB7IGNsZWFuVXBOb3RlQ29udGVudHMgfSBmcm9tIFwiLi4vLi4vdXRpbHMvbWFya2Rvd25DbGVhbmVyXCI7XHJcbmltcG9ydCB7IGNvdW50Tm90ZVRva2Vucywgc2V0SWNvbkFuZFRvb2x0aXAgfSBmcm9tIFwiLi4vLi4vdXRpbHMvaGVscGVyc1wiO1xyXG5pbXBvcnQgeyBQcm92aWRlciB9IGZyb20gXCIuLi8uLi9nZW5lcmF0b3JzL3Byb3ZpZGVyc1wiO1xyXG5cclxuY29uc3QgZW51bSBTZWxlY3Rvck1vZGFsQnV0dG9uIHtcclxuXHRDTEVBUixcclxuXHRRVUlaLFxyXG5cdE5PVEUsXHJcblx0Rk9MREVSLFxyXG5cdEdFTkVSQVRFLFxyXG59XHJcblxyXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBTZWxlY3Rvck1vZGFsIGV4dGVuZHMgTW9kYWwge1xyXG5cdHByaXZhdGUgcmVhZG9ubHkgc2V0dGluZ3M6IFF1aXpTZXR0aW5ncztcclxuXHRwcml2YXRlIG5vdGVQYXRoczogc3RyaW5nW107XHJcblx0cHJpdmF0ZSBmb2xkZXJQYXRoczogc3RyaW5nW107XHJcblx0cHJpdmF0ZSByZWFkb25seSBzZWxlY3RlZE5vdGVzOiBNYXA8c3RyaW5nLCBzdHJpbmc+ID0gbmV3IE1hcDxzdHJpbmcsIHN0cmluZz4oKTtcclxuXHRwcml2YXRlIHJlYWRvbmx5IHNlbGVjdGVkTm90ZUZpbGVzOiBNYXA8c3RyaW5nLCBURmlsZVtdPiA9IG5ldyBNYXA8c3RyaW5nLCBURmlsZVtdPigpO1xyXG5cdHByaXZhdGUgcmVhZG9ubHkgaXRlbUNvbnRhaW5lcjogSFRNTERpdkVsZW1lbnQ7XHJcblx0cHJpdmF0ZSByZWFkb25seSB0b2tlbkNvbnRhaW5lcjogSFRNTFNwYW5FbGVtZW50O1xyXG5cdHByaXZhdGUgcHJvbXB0VG9rZW5zOiBudW1iZXIgPSAwO1xyXG5cdHByaXZhdGUgcmVhZG9ubHkgYnV0dG9uTWFwOiBSZWNvcmQ8U2VsZWN0b3JNb2RhbEJ1dHRvbiwgSFRNTEJ1dHRvbkVsZW1lbnQ+O1xyXG5cdHByaXZhdGUgcXVpejogUXVpek1vZGFsTG9naWMgfCB1bmRlZmluZWQ7XHJcblxyXG5cdGNvbnN0cnVjdG9yKGFwcDogQXBwLCBzZXR0aW5nczogUXVpelNldHRpbmdzKSB7XHJcblx0XHRzdXBlcihhcHApO1xyXG5cdFx0dGhpcy5zZXR0aW5ncyA9IHNldHRpbmdzO1xyXG5cdFx0dGhpcy5ub3RlUGF0aHMgPSB0aGlzLmFwcC52YXVsdC5nZXRNYXJrZG93bkZpbGVzKCkubWFwKGZpbGUgPT4gZmlsZS5wYXRoKTtcclxuXHRcdHRoaXMuZm9sZGVyUGF0aHMgPSB0aGlzLmFwcC52YXVsdC5nZXRBbGxGb2xkZXJzKHRydWUpLm1hcChmb2xkZXIgPT4gZm9sZGVyLnBhdGgpO1xyXG5cdFx0dGhpcy5zY29wZSA9IG5ldyBTY29wZSh0aGlzLmFwcC5zY29wZSk7XHJcblx0XHR0aGlzLnNjb3BlLnJlZ2lzdGVyKFtdLCBcIkVzY2FwZVwiLCAoKSA9PiB0aGlzLmNsb3NlKCkpO1xyXG5cclxuXHRcdHRoaXMubW9kYWxFbC5hZGRDbGFzcyhcIm1vZGFsLXFnXCIpO1xyXG5cdFx0dGhpcy5jb250ZW50RWwuYWRkQ2xhc3MoXCJtb2RhbC1jb250ZW50LXFnXCIpO1xyXG5cdFx0dGhpcy50aXRsZUVsLmFkZENsYXNzKFwibW9kYWwtdGl0bGUtcWdcIik7XHJcblx0XHR0aGlzLnRpdGxlRWwuc2V0VGV4dChcIlNlbGVjdGVkIE5vdGVzXCIpO1xyXG5cclxuXHRcdHRoaXMuaXRlbUNvbnRhaW5lciA9IHRoaXMuY29udGVudEVsLmNyZWF0ZURpdihcIml0ZW0tY29udGFpbmVyLXFnXCIpO1xyXG5cdFx0dGhpcy50b2tlbkNvbnRhaW5lciA9IHRoaXMuY29udGVudEVsLmNyZWF0ZVNwYW4oXCJwcm9tcHQtdG9rZW5zLXFnXCIpO1xyXG5cdFx0dGhpcy50b2tlbkNvbnRhaW5lci50ZXh0Q29udGVudCA9IFwiUHJvbXB0IHRva2VuczogXCIgKyB0aGlzLnByb21wdFRva2VucztcclxuXHRcdHRoaXMuYnV0dG9uTWFwID0gdGhpcy5hY3RpdmF0ZUJ1dHRvbnMoKTtcclxuXHR9XHJcblxyXG5cdHB1YmxpYyBvbk9wZW4oKTogdm9pZCB7XHJcblx0XHRzdXBlci5vbk9wZW4oKTtcclxuXHRcdHRoaXMudG9nZ2xlQnV0dG9ucyhbU2VsZWN0b3JNb2RhbEJ1dHRvbi5DTEVBUiwgU2VsZWN0b3JNb2RhbEJ1dHRvbi5RVUlaLCBTZWxlY3Rvck1vZGFsQnV0dG9uLkdFTkVSQVRFXSwgdHJ1ZSk7XHJcblx0fVxyXG5cclxuXHRwcml2YXRlIGFjdGl2YXRlQnV0dG9ucygpOiBSZWNvcmQ8U2VsZWN0b3JNb2RhbEJ1dHRvbiwgSFRNTEJ1dHRvbkVsZW1lbnQ+IHtcclxuXHRcdGNvbnN0IGJ1dHRvbkNvbnRhaW5lciA9IHRoaXMuY29udGVudEVsLmNyZWF0ZURpdihcIm1vZGFsLWJ1dHRvbi1jb250YWluZXItcWdcIik7XHJcblx0XHRjb25zdCBjbGVhckJ1dHRvbiA9IGJ1dHRvbkNvbnRhaW5lci5jcmVhdGVFbChcImJ1dHRvblwiLCBcIm1vZGFsLWJ1dHRvbi1xZ1wiKTtcclxuXHRcdGNvbnN0IG9wZW5RdWl6QnV0dG9uID0gYnV0dG9uQ29udGFpbmVyLmNyZWF0ZUVsKFwiYnV0dG9uXCIsIFwibW9kYWwtYnV0dG9uLXFnXCIpO1xyXG5cdFx0Y29uc3QgYWRkTm90ZUJ1dHRvbiA9IGJ1dHRvbkNvbnRhaW5lci5jcmVhdGVFbChcImJ1dHRvblwiLCBcIm1vZGFsLWJ1dHRvbi1xZ1wiKTtcclxuXHRcdGNvbnN0IGFkZEZvbGRlckJ1dHRvbiA9IGJ1dHRvbkNvbnRhaW5lci5jcmVhdGVFbChcImJ1dHRvblwiLCBcIm1vZGFsLWJ1dHRvbi1xZ1wiKTtcclxuXHRcdGNvbnN0IGdlbmVyYXRlUXVpekJ1dHRvbiA9IGJ1dHRvbkNvbnRhaW5lci5jcmVhdGVFbChcImJ1dHRvblwiLCBcIm1vZGFsLWJ1dHRvbi1xZ1wiKTtcclxuXHRcdGNvbnN0IGJ1dHRvbk1hcDogUmVjb3JkPFNlbGVjdG9yTW9kYWxCdXR0b24sIEhUTUxCdXR0b25FbGVtZW50PiA9IHtcclxuXHRcdFx0W1NlbGVjdG9yTW9kYWxCdXR0b24uQ0xFQVJdOiBjbGVhckJ1dHRvbixcclxuXHRcdFx0W1NlbGVjdG9yTW9kYWxCdXR0b24uUVVJWl06IG9wZW5RdWl6QnV0dG9uLFxyXG5cdFx0XHRbU2VsZWN0b3JNb2RhbEJ1dHRvbi5OT1RFXTogYWRkTm90ZUJ1dHRvbixcclxuXHRcdFx0W1NlbGVjdG9yTW9kYWxCdXR0b24uRk9MREVSXTogYWRkRm9sZGVyQnV0dG9uLFxyXG5cdFx0XHRbU2VsZWN0b3JNb2RhbEJ1dHRvbi5HRU5FUkFURV06IGdlbmVyYXRlUXVpekJ1dHRvbixcclxuXHRcdH07XHJcblxyXG5cdFx0c2V0SWNvbkFuZFRvb2x0aXAoY2xlYXJCdXR0b24sIFwiYm9vay14XCIsIFwiUmVtb3ZlIGFsbFwiKTtcclxuXHRcdHNldEljb25BbmRUb29sdGlwKG9wZW5RdWl6QnV0dG9uLCBcInNjcm9sbC10ZXh0XCIsIFwiT3BlbiBxdWl6XCIpO1xyXG5cdFx0c2V0SWNvbkFuZFRvb2x0aXAoYWRkTm90ZUJ1dHRvbiwgXCJmaWxlLXBsdXMtMlwiLCBcIkFkZCBub3RlXCIpO1xyXG5cdFx0c2V0SWNvbkFuZFRvb2x0aXAoYWRkRm9sZGVyQnV0dG9uLCBcImZvbGRlci1wbHVzXCIsIFwiQWRkIGZvbGRlclwiKTtcclxuXHRcdHNldEljb25BbmRUb29sdGlwKGdlbmVyYXRlUXVpekJ1dHRvbiwgXCJ3ZWJob29rXCIsIFwiR2VuZXJhdGVcIik7XHJcblxyXG5cdFx0Y29uc3QgY2xlYXJIYW5kbGVyID0gKCk6IHZvaWQgPT4ge1xyXG5cdFx0XHR0aGlzLnRvZ2dsZUJ1dHRvbnMoW1NlbGVjdG9yTW9kYWxCdXR0b24uQ0xFQVIsIFNlbGVjdG9yTW9kYWxCdXR0b24uR0VORVJBVEVdLCB0cnVlKTtcclxuXHRcdFx0dGhpcy5zZWxlY3RlZE5vdGVzLmNsZWFyKCk7XHJcblx0XHRcdHRoaXMuc2VsZWN0ZWROb3RlRmlsZXMuY2xlYXIoKTtcclxuXHRcdFx0dGhpcy5pdGVtQ29udGFpbmVyLmVtcHR5KCk7XHJcblx0XHRcdHRoaXMudXBkYXRlUHJvbXB0VG9rZW5zKDApO1xyXG5cdFx0XHR0aGlzLm5vdGVQYXRocyA9IHRoaXMuYXBwLnZhdWx0LmdldE1hcmtkb3duRmlsZXMoKS5tYXAoZmlsZSA9PiBmaWxlLnBhdGgpO1xyXG5cdFx0XHR0aGlzLmZvbGRlclBhdGhzID0gdGhpcy5hcHAudmF1bHQuZ2V0QWxsRm9sZGVycyh0cnVlKS5tYXAoZm9sZGVyID0+IGZvbGRlci5wYXRoKTtcclxuXHRcdH07XHJcblx0XHRjb25zdCBvcGVuUXVpekhhbmRsZXIgPSBhc3luYyAoKTogUHJvbWlzZTx2b2lkPiA9PiBhd2FpdCB0aGlzLnF1aXo/LnJlbmRlclF1aXooKTtcclxuXHRcdGNvbnN0IGFkZE5vdGVIYW5kbGVyID0gKCk6IHZvaWQgPT4gdGhpcy5vcGVuTm90ZVNlbGVjdG9yKCk7XHJcblx0XHRjb25zdCBhZGRGb2xkZXJIYW5kbGVyID0gKCk6IHZvaWQgPT4gdGhpcy5vcGVuRm9sZGVyU2VsZWN0b3IoKTtcclxuXHRcdGNvbnN0IGdlbmVyYXRlUXVpekhhbmRsZXIgPSBhc3luYyAoKTogUHJvbWlzZTx2b2lkPiA9PiB7XHJcblx0XHRcdGlmICghdGhpcy52YWxpZEdlbmVyYXRpb25TZXR0aW5ncygpKSB7XHJcblx0XHRcdFx0bmV3IE5vdGljZShcIkludmFsaWQgZ2VuZXJhdGlvbiBzZXR0aW5ncyBvciBwcm9tcHQgY29udGFpbnMgMCB0b2tlbnNcIik7XHJcblx0XHRcdFx0cmV0dXJuO1xyXG5cdFx0XHR9XHJcblxyXG5cdFx0XHR0aGlzLnRvZ2dsZUJ1dHRvbnMoW1NlbGVjdG9yTW9kYWxCdXR0b24uR0VORVJBVEVdLCB0cnVlKTtcclxuXHJcblx0XHRcdHRyeSB7XHJcblx0XHRcdFx0bmV3IE5vdGljZShcIkdlbmVyYXRpbmcuLi5cIik7XHJcblx0XHRcdFx0Y29uc3QgZ2VuZXJhdG9yID0gR2VuZXJhdG9yRmFjdG9yeS5jcmVhdGVJbnN0YW5jZSh0aGlzLnNldHRpbmdzKTtcclxuXHRcdFx0XHRjb25zdCBnZW5lcmF0ZWRRdWVzdGlvbnMgPSBhd2FpdCBnZW5lcmF0b3IuZ2VuZXJhdGVRdWl6KFsuLi50aGlzLnNlbGVjdGVkTm90ZXMudmFsdWVzKCldKTtcclxuXHRcdFx0XHRpZiAoZ2VuZXJhdGVkUXVlc3Rpb25zID09PSBudWxsKSB7XHJcblx0XHRcdFx0XHR0aGlzLnRvZ2dsZUJ1dHRvbnMoW1NlbGVjdG9yTW9kYWxCdXR0b24uR0VORVJBVEVdLCBmYWxzZSk7XHJcblx0XHRcdFx0XHRuZXcgTm90aWNlKFwiRXJyb3I6IEdlbmVyYXRpb24gcmV0dXJuZWQgbm90aGluZ1wiKTtcclxuXHRcdFx0XHRcdHJldHVybjtcclxuXHRcdFx0XHR9XHJcblxyXG5cdFx0XHRcdGNvbnN0IHF1aXo6IFF1aXogPSBKU09OLnBhcnNlKGdlbmVyYXRlZFF1ZXN0aW9ucy5yZXBsYWNlKC9cXFxcKy9nLCBcIlxcXFxcXFxcXCIpKTtcclxuXHRcdFx0XHRjb25zdCBxdWVzdGlvbnM6IFF1ZXN0aW9uW10gPSBbXTtcclxuXHRcdFx0XHRxdWl6LnF1ZXN0aW9ucy5mb3JFYWNoKHF1ZXN0aW9uID0+IHtcclxuXHRcdFx0XHRcdGlmIChpc1RydWVGYWxzZShxdWVzdGlvbikpIHtcclxuXHRcdFx0XHRcdFx0cXVlc3Rpb25zLnB1c2gocXVlc3Rpb24pO1xyXG5cdFx0XHRcdFx0fSBlbHNlIGlmIChpc011bHRpcGxlQ2hvaWNlKHF1ZXN0aW9uKSkge1xyXG5cdFx0XHRcdFx0XHRxdWVzdGlvbnMucHVzaChxdWVzdGlvbik7XHJcblx0XHRcdFx0XHR9IGVsc2UgaWYgKGlzU2VsZWN0QWxsVGhhdEFwcGx5KHF1ZXN0aW9uKSkge1xyXG5cdFx0XHRcdFx0XHRxdWVzdGlvbnMucHVzaChxdWVzdGlvbik7XHJcblx0XHRcdFx0XHR9IGVsc2UgaWYgKGlzRmlsbEluVGhlQmxhbmsocXVlc3Rpb24pKSB7XHJcblx0XHRcdFx0XHRcdGNvbnN0IG5vcm1hbGl6ZUJsYW5rcyA9IChzdHI6IHN0cmluZyk6IHN0cmluZyA9PiB7XHJcblx0XHRcdFx0XHRcdFx0cmV0dXJuIHRoaXMuc2V0dGluZ3MucHJvdmlkZXIgIT09IFByb3ZpZGVyLkNPSEVSRSA/IHN0ciA6IHN0ci5yZXBsYWNlKC9fezIsfXxcXCRfezIsfVxcJC9nLCBcImBfX19fYFwiKTtcclxuXHRcdFx0XHRcdFx0fTtcclxuXHRcdFx0XHRcdFx0cXVlc3Rpb25zLnB1c2goeyBxdWVzdGlvbjogbm9ybWFsaXplQmxhbmtzKHF1ZXN0aW9uLnF1ZXN0aW9uKSwgYW5zd2VyOiBxdWVzdGlvbi5hbnN3ZXIgfSk7XHJcblx0XHRcdFx0XHR9IGVsc2UgaWYgKGlzTWF0Y2hpbmcocXVlc3Rpb24pKSB7XHJcblx0XHRcdFx0XHRcdHF1ZXN0aW9ucy5wdXNoKHF1ZXN0aW9uKTtcclxuXHRcdFx0XHRcdH0gZWxzZSBpZiAoaXNTaG9ydE9yTG9uZ0Fuc3dlcihxdWVzdGlvbikpIHtcclxuXHRcdFx0XHRcdFx0cXVlc3Rpb25zLnB1c2gocXVlc3Rpb24pO1xyXG5cdFx0XHRcdFx0fSBlbHNlIHtcclxuXHRcdFx0XHRcdFx0bmV3IE5vdGljZShcIkEgcXVlc3Rpb24gd2FzIGdlbmVyYXRlZCBpbmNvcnJlY3RseVwiKTtcclxuXHRcdFx0XHRcdH1cclxuXHRcdFx0XHR9KTtcclxuXHJcblx0XHRcdFx0dGhpcy5xdWl6ID0gbmV3IFF1aXpNb2RhbExvZ2ljKHRoaXMuYXBwLCB0aGlzLnNldHRpbmdzLCBxdWVzdGlvbnMsIFsuLi50aGlzLnNlbGVjdGVkTm90ZUZpbGVzLnZhbHVlcygpXS5mbGF0KCkpO1xyXG5cdFx0XHRcdGF3YWl0IHRoaXMucXVpei5yZW5kZXJRdWl6KCk7XHJcblx0XHRcdFx0dGhpcy50b2dnbGVCdXR0b25zKFtTZWxlY3Rvck1vZGFsQnV0dG9uLlFVSVpdLCBmYWxzZSk7XHJcblx0XHRcdH0gY2F0Y2ggKGVycm9yKSB7XHJcblx0XHRcdFx0bmV3IE5vdGljZSgoZXJyb3IgYXMgRXJyb3IpLm1lc3NhZ2UsIDApO1xyXG5cdFx0XHR9IGZpbmFsbHkge1xyXG5cdFx0XHRcdHRoaXMudG9nZ2xlQnV0dG9ucyhbU2VsZWN0b3JNb2RhbEJ1dHRvbi5HRU5FUkFURV0sIGZhbHNlKTtcclxuXHRcdFx0fVxyXG5cdFx0fTtcclxuXHJcblx0XHRjbGVhckJ1dHRvbi5hZGRFdmVudExpc3RlbmVyKFwiY2xpY2tcIiwgY2xlYXJIYW5kbGVyKTtcclxuXHRcdG9wZW5RdWl6QnV0dG9uLmFkZEV2ZW50TGlzdGVuZXIoXCJjbGlja1wiLCBvcGVuUXVpekhhbmRsZXIpO1xyXG5cdFx0YWRkTm90ZUJ1dHRvbi5hZGRFdmVudExpc3RlbmVyKFwiY2xpY2tcIiwgYWRkTm90ZUhhbmRsZXIpO1xyXG5cdFx0YWRkRm9sZGVyQnV0dG9uLmFkZEV2ZW50TGlzdGVuZXIoXCJjbGlja1wiLCBhZGRGb2xkZXJIYW5kbGVyKTtcclxuXHRcdGdlbmVyYXRlUXVpekJ1dHRvbi5hZGRFdmVudExpc3RlbmVyKFwiY2xpY2tcIiwgZ2VuZXJhdGVRdWl6SGFuZGxlcik7XHJcblxyXG5cdFx0cmV0dXJuIGJ1dHRvbk1hcDtcclxuXHR9XHJcblxyXG5cdHByaXZhdGUgb3Blbk5vdGVTZWxlY3RvcigpOiB2b2lkIHtcclxuXHRcdGNvbnN0IHNlbGVjdG9yID0gbmV3IE5vdGVBbmRGb2xkZXJTZWxlY3Rvcih0aGlzLmFwcCwgdGhpcy5ub3RlUGF0aHMsIHRoaXMubW9kYWxFbCwgdGhpcy5hZGROb3RlLmJpbmQodGhpcykpO1xyXG5cdFx0c2VsZWN0b3Iub3BlbigpO1xyXG5cdH1cclxuXHJcblx0cHJpdmF0ZSBvcGVuRm9sZGVyU2VsZWN0b3IoKTogdm9pZCB7XHJcblx0XHRjb25zdCBzZWxlY3RvciA9IG5ldyBOb3RlQW5kRm9sZGVyU2VsZWN0b3IodGhpcy5hcHAsIHRoaXMuZm9sZGVyUGF0aHMsIHRoaXMubW9kYWxFbCwgdGhpcy5hZGRGb2xkZXIuYmluZCh0aGlzKSk7XHJcblx0XHRzZWxlY3Rvci5vcGVuKCk7XHJcblx0fVxyXG5cclxuXHRwcml2YXRlIGFzeW5jIGFkZE5vdGUobm90ZTogc3RyaW5nKTogUHJvbWlzZTx2b2lkPiB7XHJcblx0XHRjb25zdCBzZWxlY3RlZE5vdGUgPSB0aGlzLmFwcC52YXVsdC5nZXRBYnN0cmFjdEZpbGVCeVBhdGgobm90ZSk7XHJcblx0XHRpZiAoc2VsZWN0ZWROb3RlIGluc3RhbmNlb2YgVEZpbGUpIHtcclxuXHRcdFx0dGhpcy5ub3RlUGF0aHMgPSB0aGlzLm5vdGVQYXRocy5maWx0ZXIobm90ZVBhdGggPT4gbm90ZVBhdGggIT09IHNlbGVjdGVkTm90ZS5wYXRoKTtcclxuXHRcdFx0dGhpcy5vcGVuTm90ZVNlbGVjdG9yKCk7XHJcblx0XHRcdGNvbnN0IG5vdGVDb250ZW50cyA9IGF3YWl0IHRoaXMuYXBwLnZhdWx0LmNhY2hlZFJlYWQoc2VsZWN0ZWROb3RlKTtcclxuXHRcdFx0dGhpcy5zZWxlY3RlZE5vdGVzLnNldChzZWxlY3RlZE5vdGUucGF0aCwgY2xlYW5VcE5vdGVDb250ZW50cyhub3RlQ29udGVudHMsIGdldEZyb250TWF0dGVySW5mbyhub3RlQ29udGVudHMpLmV4aXN0cykpO1xyXG5cdFx0XHR0aGlzLnNlbGVjdGVkTm90ZUZpbGVzLnNldChzZWxlY3RlZE5vdGUucGF0aCwgW3NlbGVjdGVkTm90ZV0pO1xyXG5cdFx0XHR0aGlzLnJlbmRlck5vdGUoc2VsZWN0ZWROb3RlKTtcclxuXHRcdH1cclxuXHR9XHJcblxyXG5cdHByaXZhdGUgYXN5bmMgYWRkRm9sZGVyKGZvbGRlcjogc3RyaW5nKTogUHJvbWlzZTx2b2lkPiB7XHJcblx0XHRjb25zdCBzZWxlY3RlZEZvbGRlciA9IHRoaXMuYXBwLnZhdWx0LmdldEFic3RyYWN0RmlsZUJ5UGF0aChmb2xkZXIpO1xyXG5cdFx0aWYgKHNlbGVjdGVkRm9sZGVyIGluc3RhbmNlb2YgVEZvbGRlcikge1xyXG5cdFx0XHR0aGlzLmZvbGRlclBhdGhzID0gdGhpcy5mb2xkZXJQYXRocy5maWx0ZXIoZm9sZGVyUGF0aCA9PiBmb2xkZXJQYXRoICE9PSBzZWxlY3RlZEZvbGRlci5wYXRoKTtcclxuXHRcdFx0dGhpcy5vcGVuRm9sZGVyU2VsZWN0b3IoKTtcclxuXHJcblx0XHRcdGNvbnN0IGZvbGRlckNvbnRlbnRzOiBzdHJpbmdbXSA9IFtdO1xyXG5cdFx0XHRjb25zdCBub3RlczogVEZpbGVbXSA9IFtdO1xyXG5cdFx0XHRjb25zdCBwcm9taXNlczogUHJvbWlzZTx2b2lkPltdID0gW107XHJcblx0XHRcdFZhdWx0LnJlY3Vyc2VDaGlsZHJlbihzZWxlY3RlZEZvbGRlciwgKGZpbGU6IFRBYnN0cmFjdEZpbGUpOiB2b2lkID0+IHtcclxuXHRcdFx0XHRpZiAoZmlsZSBpbnN0YW5jZW9mIFRGaWxlICYmIGZpbGUuZXh0ZW5zaW9uID09PSBcIm1kXCIgJiZcclxuXHRcdFx0XHRcdCh0aGlzLnNldHRpbmdzLmluY2x1ZGVTdWJmb2xkZXJOb3RlcyB8fCBmaWxlLnBhcmVudD8ucGF0aCA9PT0gc2VsZWN0ZWRGb2xkZXIucGF0aCkpIHtcclxuXHRcdFx0XHRcdHByb21pc2VzLnB1c2goXHJcblx0XHRcdFx0XHRcdChhc3luYyAoKTogUHJvbWlzZTx2b2lkPiA9PiB7XHJcblx0XHRcdFx0XHRcdFx0Y29uc3Qgbm90ZUNvbnRlbnRzID0gYXdhaXQgdGhpcy5hcHAudmF1bHQuY2FjaGVkUmVhZChmaWxlKTtcclxuXHRcdFx0XHRcdFx0XHRmb2xkZXJDb250ZW50cy5wdXNoKGNsZWFuVXBOb3RlQ29udGVudHMobm90ZUNvbnRlbnRzLCBnZXRGcm9udE1hdHRlckluZm8obm90ZUNvbnRlbnRzKS5leGlzdHMpKTtcclxuXHRcdFx0XHRcdFx0XHRub3Rlcy5wdXNoKGZpbGUpO1xyXG5cdFx0XHRcdFx0XHR9KSgpXHJcblx0XHRcdFx0XHQpO1xyXG5cdFx0XHRcdH1cclxuXHRcdFx0fSk7XHJcblxyXG5cdFx0XHRhd2FpdCBQcm9taXNlLmFsbChwcm9taXNlcyk7XHJcblx0XHRcdHRoaXMuc2VsZWN0ZWROb3Rlcy5zZXQoc2VsZWN0ZWRGb2xkZXIucGF0aCwgZm9sZGVyQ29udGVudHMuam9pbihcIiBcIikpO1xyXG5cdFx0XHR0aGlzLnNlbGVjdGVkTm90ZUZpbGVzLnNldChzZWxlY3RlZEZvbGRlci5wYXRoLCBub3Rlcyk7XHJcblx0XHRcdHRoaXMucmVuZGVyRm9sZGVyKHNlbGVjdGVkRm9sZGVyKTtcclxuXHRcdH1cclxuXHR9XHJcblxyXG5cdHByaXZhdGUgcmVuZGVyTm90ZShub3RlOiBURmlsZSk6IHZvaWQge1xyXG5cdFx0Y29uc3QgdG9rZW5zID0gdGhpcy5yZW5kZXJOb3RlT3JGb2xkZXIobm90ZSwgdGhpcy5zZXR0aW5ncy5zaG93Tm90ZVBhdGggPyBub3RlLnBhdGggOiBub3RlLmJhc2VuYW1lKTtcclxuXHRcdHRoaXMudG9nZ2xlQnV0dG9ucyhbU2VsZWN0b3JNb2RhbEJ1dHRvbi5DTEVBUiwgU2VsZWN0b3JNb2RhbEJ1dHRvbi5HRU5FUkFURV0sIGZhbHNlKTtcclxuXHRcdHRoaXMudXBkYXRlUHJvbXB0VG9rZW5zKHRoaXMucHJvbXB0VG9rZW5zICsgdG9rZW5zKTtcclxuXHR9XHJcblxyXG5cdHByaXZhdGUgcmVuZGVyRm9sZGVyKGZvbGRlcjogVEZvbGRlcik6IHZvaWQge1xyXG5cdFx0bGV0IGZvbGRlck5hbWUgPSB0aGlzLnNldHRpbmdzLnNob3dGb2xkZXJQYXRoID8gZm9sZGVyLnBhdGggOiBmb2xkZXIubmFtZTtcclxuXHRcdGlmIChmb2xkZXIucGF0aCA9PT0gXCIvXCIpIHtcclxuXHRcdFx0Zm9sZGVyTmFtZSA9IHRoaXMuYXBwLnZhdWx0LmdldE5hbWUoKSArIFwiIChWYXVsdClcIjtcclxuXHRcdH1cclxuXHJcblx0XHRjb25zdCB0b2tlbnMgPSB0aGlzLnJlbmRlck5vdGVPckZvbGRlcihmb2xkZXIsIGZvbGRlck5hbWUpO1xyXG5cdFx0dGhpcy50b2dnbGVCdXR0b25zKFtTZWxlY3Rvck1vZGFsQnV0dG9uLkNMRUFSLCBTZWxlY3Rvck1vZGFsQnV0dG9uLkdFTkVSQVRFXSwgZmFsc2UpO1xyXG5cdFx0dGhpcy51cGRhdGVQcm9tcHRUb2tlbnModGhpcy5wcm9tcHRUb2tlbnMgKyB0b2tlbnMpO1xyXG5cdH1cclxuXHJcblx0cHJpdmF0ZSByZW5kZXJOb3RlT3JGb2xkZXIoaXRlbTogVEZpbGUgfCBURm9sZGVyLCBmaWxlTmFtZTogc3RyaW5nKTogbnVtYmVyIHtcclxuXHRcdGNvbnN0IGl0ZW1Db250YWluZXIgPSB0aGlzLml0ZW1Db250YWluZXIuY3JlYXRlRGl2KFwiaXRlbS1xZ1wiKTtcclxuXHRcdGl0ZW1Db250YWluZXIudGV4dENvbnRlbnQgPSBmaWxlTmFtZTtcclxuXHJcblx0XHRjb25zdCB0b2tlbnNFbGVtZW50ID0gaXRlbUNvbnRhaW5lci5jcmVhdGVEaXYoXCJpdGVtLXRva2Vucy1xZ1wiKTtcclxuXHRcdGNvbnN0IHRva2VucyA9IGNvdW50Tm90ZVRva2Vucyh0aGlzLnNlbGVjdGVkTm90ZXMuZ2V0KGl0ZW0ucGF0aCkhKTtcclxuXHRcdHRva2Vuc0VsZW1lbnQudGV4dENvbnRlbnQgPSB0b2tlbnMgKyBcIiB0b2tlbnNcIjtcclxuXHJcblx0XHRjb25zdCB2aWV3Q29udGVudHNCdXR0b24gPSBpdGVtQ29udGFpbmVyLmNyZWF0ZUVsKFwiYnV0dG9uXCIsIFwiaXRlbS1idXR0b24tcWdcIik7XHJcblx0XHRzZXRJY29uQW5kVG9vbHRpcCh2aWV3Q29udGVudHNCdXR0b24sIFwiZXllXCIsIFwiVmlldyBjb250ZW50c1wiKTtcclxuXHRcdHZpZXdDb250ZW50c0J1dHRvbi5hZGRFdmVudExpc3RlbmVyKFwiY2xpY2tcIiwgYXN5bmMgKCk6IFByb21pc2U8dm9pZD4gPT4ge1xyXG5cdFx0XHRpZiAoaXRlbSBpbnN0YW5jZW9mIFRGaWxlKSB7XHJcblx0XHRcdFx0bmV3IE5vdGVWaWV3ZXJNb2RhbCh0aGlzLmFwcCwgaXRlbSwgdGhpcy5tb2RhbEVsKS5vcGVuKCk7XHJcblx0XHRcdH0gZWxzZSB7XHJcblx0XHRcdFx0bmV3IEZvbGRlclZpZXdlck1vZGFsKHRoaXMuYXBwLCB0aGlzLnNldHRpbmdzLCB0aGlzLm1vZGFsRWwsIGl0ZW0pLm9wZW4oKTtcclxuXHRcdFx0fVxyXG5cdFx0fSk7XHJcblxyXG5cdFx0Y29uc3QgcmVtb3ZlQnV0dG9uID0gaXRlbUNvbnRhaW5lci5jcmVhdGVFbChcImJ1dHRvblwiLCBcIml0ZW0tYnV0dG9uLXFnXCIpO1xyXG5cdFx0c2V0SWNvbkFuZFRvb2x0aXAocmVtb3ZlQnV0dG9uLCBcInhcIiwgXCJSZW1vdmVcIik7XHJcblx0XHRyZW1vdmVCdXR0b24uYWRkRXZlbnRMaXN0ZW5lcihcImNsaWNrXCIsICgpOiB2b2lkID0+IHtcclxuXHRcdFx0dGhpcy5yZW1vdmVOb3RlT3JGb2xkZXIoaXRlbSwgaXRlbUNvbnRhaW5lcik7XHJcblx0XHRcdHRoaXMudXBkYXRlUHJvbXB0VG9rZW5zKHRoaXMucHJvbXB0VG9rZW5zIC0gdG9rZW5zKTtcclxuXHJcblx0XHRcdGlmICh0aGlzLnNlbGVjdGVkTm90ZXMuc2l6ZSA9PT0gMCkge1xyXG5cdFx0XHRcdHRoaXMudG9nZ2xlQnV0dG9ucyhbU2VsZWN0b3JNb2RhbEJ1dHRvbi5DTEVBUiwgU2VsZWN0b3JNb2RhbEJ1dHRvbi5HRU5FUkFURV0sIHRydWUpO1xyXG5cdFx0XHR9XHJcblx0XHR9KTtcclxuXHJcblx0XHRyZXR1cm4gdG9rZW5zO1xyXG5cdH1cclxuXHJcblx0cHJpdmF0ZSByZW1vdmVOb3RlT3JGb2xkZXIoaXRlbTogVEZpbGUgfCBURm9sZGVyLCBlbGVtZW50OiBIVE1MRGl2RWxlbWVudCk6IHZvaWQge1xyXG5cdFx0dGhpcy5zZWxlY3RlZE5vdGVzLmRlbGV0ZShpdGVtLnBhdGgpO1xyXG5cdFx0dGhpcy5zZWxlY3RlZE5vdGVGaWxlcy5kZWxldGUoaXRlbS5wYXRoKTtcclxuXHRcdHRoaXMuaXRlbUNvbnRhaW5lci5yZW1vdmVDaGlsZChlbGVtZW50KTtcclxuXHRcdGl0ZW0gaW5zdGFuY2VvZiBURmlsZSA/IHRoaXMubm90ZVBhdGhzLnB1c2goaXRlbS5wYXRoKSA6IHRoaXMuZm9sZGVyUGF0aHMucHVzaChpdGVtLnBhdGgpO1xyXG5cdH1cclxuXHJcblx0cHJpdmF0ZSB0b2dnbGVCdXR0b25zKGJ1dHRvbnM6IFNlbGVjdG9yTW9kYWxCdXR0b25bXSwgZGlzYWJsZWQ6IGJvb2xlYW4pOiB2b2lkIHtcclxuXHRcdGJ1dHRvbnMuZm9yRWFjaChidXR0b24gPT4gdGhpcy5idXR0b25NYXBbYnV0dG9uXS5kaXNhYmxlZCA9IGRpc2FibGVkKTtcclxuXHR9XHJcblxyXG5cdHByaXZhdGUgdXBkYXRlUHJvbXB0VG9rZW5zKHRva2VuczogbnVtYmVyKTogdm9pZCB7XHJcblx0XHR0aGlzLnByb21wdFRva2VucyA9IHRva2VucztcclxuXHRcdHRoaXMudG9rZW5Db250YWluZXIudGV4dENvbnRlbnQgPSBcIlByb21wdCB0b2tlbnM6IFwiICsgdGhpcy5wcm9tcHRUb2tlbnM7XHJcblx0fVxyXG5cclxuXHRwcml2YXRlIHZhbGlkR2VuZXJhdGlvblNldHRpbmdzKCk6IGJvb2xlYW4ge1xyXG5cdFx0cmV0dXJuICh0aGlzLnNldHRpbmdzLmdlbmVyYXRlVHJ1ZUZhbHNlIHx8IHRoaXMuc2V0dGluZ3MuZ2VuZXJhdGVNdWx0aXBsZUNob2ljZSB8fFxyXG5cdFx0XHR0aGlzLnNldHRpbmdzLmdlbmVyYXRlU2VsZWN0QWxsVGhhdEFwcGx5IHx8IHRoaXMuc2V0dGluZ3MuZ2VuZXJhdGVGaWxsSW5UaGVCbGFuayB8fFxyXG5cdFx0XHR0aGlzLnNldHRpbmdzLmdlbmVyYXRlTWF0Y2hpbmcgfHwgdGhpcy5zZXR0aW5ncy5nZW5lcmF0ZVNob3J0QW5zd2VyIHx8IHRoaXMuc2V0dGluZ3MuZ2VuZXJhdGVMb25nQW5zd2VyKSAmJlxyXG5cdFx0XHR0aGlzLnByb21wdFRva2VucyA+IDA7XHJcblx0fVxyXG59XHJcbiJdfQ==