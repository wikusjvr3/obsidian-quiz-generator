import { __awaiter } from "tslib";
import { createRoot } from "react-dom/client";
import QuizSaver from "../../services/quizSaver";
import QuizModalWrapper from "./QuizModalWrapper";
import { shuffleArray } from "../../utils/helpers";
export default class QuizModalLogic {
    constructor(app, settings, quiz, quizSources) {
        this.app = app;
        this.settings = settings;
        this.quiz = quiz;
        this.quizSources = quizSources;
        this.quizSaver = new QuizSaver(this.app, this.settings, this.quizSources);
        this.handleEscapePressed = (event) => {
            if (event.key === "Escape" && !(event.target instanceof HTMLInputElement)) {
                this.removeQuiz();
            }
        };
    }
    renderQuiz() {
        return __awaiter(this, void 0, void 0, function* () {
            const quiz = this.settings.randomizeQuestions ? shuffleArray(this.quiz) : this.quiz;
            if (this.settings.autoSave && this.quizSources.length > 0) {
                yield this.quizSaver.saveAllQuestions(quiz); // move into QuizModal or QuizModalWrapper?
            }
            this.container = document.body.createDiv();
            this.root = createRoot(this.container);
            this.root.render(QuizModalWrapper({
                app: this.app,
                settings: this.settings,
                quiz: quiz,
                quizSaver: this.quizSaver,
                reviewing: this.quizSources.length === 0,
                handleClose: () => this.removeQuiz(),
            }));
            document.body.addEventListener("keydown", this.handleEscapePressed);
        });
    }
    removeQuiz() {
        var _a, _b;
        (_a = this.root) === null || _a === void 0 ? void 0 : _a.unmount();
        (_b = this.container) === null || _b === void 0 ? void 0 : _b.remove();
        document.body.removeEventListener("keydown", this.handleEscapePressed);
    }
}
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoicXVpek1vZGFsTG9naWMuanMiLCJzb3VyY2VSb290IjoiIiwic291cmNlcyI6WyJxdWl6TW9kYWxMb2dpYy50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiO0FBQ0EsT0FBTyxFQUFFLFVBQVUsRUFBUSxNQUFNLGtCQUFrQixDQUFDO0FBR3BELE9BQU8sU0FBUyxNQUFNLDBCQUEwQixDQUFDO0FBQ2pELE9BQU8sZ0JBQWdCLE1BQU0sb0JBQW9CLENBQUM7QUFDbEQsT0FBTyxFQUFFLFlBQVksRUFBRSxNQUFNLHFCQUFxQixDQUFDO0FBRW5ELE1BQU0sQ0FBQyxPQUFPLE9BQU8sY0FBYztJQVVsQyxZQUFZLEdBQVEsRUFBRSxRQUFzQixFQUFFLElBQWdCLEVBQUUsV0FBb0I7UUFDbkYsSUFBSSxDQUFDLEdBQUcsR0FBRyxHQUFHLENBQUM7UUFDZixJQUFJLENBQUMsUUFBUSxHQUFHLFFBQVEsQ0FBQztRQUN6QixJQUFJLENBQUMsSUFBSSxHQUFHLElBQUksQ0FBQztRQUNqQixJQUFJLENBQUMsV0FBVyxHQUFHLFdBQVcsQ0FBQztRQUMvQixJQUFJLENBQUMsU0FBUyxHQUFHLElBQUksU0FBUyxDQUFDLElBQUksQ0FBQyxHQUFHLEVBQUUsSUFBSSxDQUFDLFFBQVEsRUFBRSxJQUFJLENBQUMsV0FBVyxDQUFDLENBQUM7UUFDMUUsSUFBSSxDQUFDLG1CQUFtQixHQUFHLENBQUMsS0FBb0IsRUFBUSxFQUFFO1lBQ3pELElBQUksS0FBSyxDQUFDLEdBQUcsS0FBSyxRQUFRLElBQUksQ0FBQyxDQUFDLEtBQUssQ0FBQyxNQUFNLFlBQVksZ0JBQWdCLENBQUMsRUFBRSxDQUFDO2dCQUMzRSxJQUFJLENBQUMsVUFBVSxFQUFFLENBQUM7WUFDbkIsQ0FBQztRQUNGLENBQUMsQ0FBQztJQUNILENBQUM7SUFFWSxVQUFVOztZQUN0QixNQUFNLElBQUksR0FBRyxJQUFJLENBQUMsUUFBUSxDQUFDLGtCQUFrQixDQUFDLENBQUMsQ0FBQyxZQUFZLENBQUMsSUFBSSxDQUFDLElBQUksQ0FBQyxDQUFDLENBQUMsQ0FBQyxJQUFJLENBQUMsSUFBSSxDQUFDO1lBRXBGLElBQUksSUFBSSxDQUFDLFFBQVEsQ0FBQyxRQUFRLElBQUksSUFBSSxDQUFDLFdBQVcsQ0FBQyxNQUFNLEdBQUcsQ0FBQyxFQUFFLENBQUM7Z0JBQzNELE1BQU0sSUFBSSxDQUFDLFNBQVMsQ0FBQyxnQkFBZ0IsQ0FBQyxJQUFJLENBQUMsQ0FBQyxDQUFDLDJDQUEyQztZQUN6RixDQUFDO1lBRUQsSUFBSSxDQUFDLFNBQVMsR0FBRyxRQUFRLENBQUMsSUFBSSxDQUFDLFNBQVMsRUFBRSxDQUFDO1lBQzNDLElBQUksQ0FBQyxJQUFJLEdBQUcsVUFBVSxDQUFDLElBQUksQ0FBQyxTQUFTLENBQUMsQ0FBQztZQUN2QyxJQUFJLENBQUMsSUFBSSxDQUFDLE1BQU0sQ0FBQyxnQkFBZ0IsQ0FBQztnQkFDakMsR0FBRyxFQUFFLElBQUksQ0FBQyxHQUFHO2dCQUNiLFFBQVEsRUFBRSxJQUFJLENBQUMsUUFBUTtnQkFDdkIsSUFBSSxFQUFFLElBQUk7Z0JBQ1YsU0FBUyxFQUFFLElBQUksQ0FBQyxTQUFTO2dCQUN6QixTQUFTLEVBQUUsSUFBSSxDQUFDLFdBQVcsQ0FBQyxNQUFNLEtBQUssQ0FBQztnQkFDeEMsV0FBVyxFQUFFLEdBQUcsRUFBRSxDQUFDLElBQUksQ0FBQyxVQUFVLEVBQUU7YUFDcEMsQ0FBQyxDQUFDLENBQUM7WUFDSixRQUFRLENBQUMsSUFBSSxDQUFDLGdCQUFnQixDQUFDLFNBQVMsRUFBRSxJQUFJLENBQUMsbUJBQW1CLENBQUMsQ0FBQztRQUNyRSxDQUFDO0tBQUE7SUFFTyxVQUFVOztRQUNqQixNQUFBLElBQUksQ0FBQyxJQUFJLDBDQUFFLE9BQU8sRUFBRSxDQUFDO1FBQ3JCLE1BQUEsSUFBSSxDQUFDLFNBQVMsMENBQUUsTUFBTSxFQUFFLENBQUM7UUFDekIsUUFBUSxDQUFDLElBQUksQ0FBQyxtQkFBbUIsQ0FBQyxTQUFTLEVBQUUsSUFBSSxDQUFDLG1CQUFtQixDQUFDLENBQUM7SUFDeEUsQ0FBQztDQUNEIiwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IHsgQXBwLCBURmlsZSB9IGZyb20gXCJvYnNpZGlhblwiO1xyXG5pbXBvcnQgeyBjcmVhdGVSb290LCBSb290IH0gZnJvbSBcInJlYWN0LWRvbS9jbGllbnRcIjtcclxuaW1wb3J0IHsgUXVpelNldHRpbmdzIH0gZnJvbSBcIi4uLy4uL3NldHRpbmdzL2NvbmZpZ1wiO1xyXG5pbXBvcnQgeyBRdWVzdGlvbiB9IGZyb20gXCIuLi8uLi91dGlscy90eXBlc1wiO1xyXG5pbXBvcnQgUXVpelNhdmVyIGZyb20gXCIuLi8uLi9zZXJ2aWNlcy9xdWl6U2F2ZXJcIjtcclxuaW1wb3J0IFF1aXpNb2RhbFdyYXBwZXIgZnJvbSBcIi4vUXVpek1vZGFsV3JhcHBlclwiO1xyXG5pbXBvcnQgeyBzaHVmZmxlQXJyYXkgfSBmcm9tIFwiLi4vLi4vdXRpbHMvaGVscGVyc1wiO1xyXG5cclxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgUXVpek1vZGFsTG9naWMge1xyXG5cdHByaXZhdGUgcmVhZG9ubHkgYXBwOiBBcHA7XHJcblx0cHJpdmF0ZSByZWFkb25seSBzZXR0aW5nczogUXVpelNldHRpbmdzO1xyXG5cdHByaXZhdGUgcmVhZG9ubHkgcXVpejogUXVlc3Rpb25bXTtcclxuXHRwcml2YXRlIHJlYWRvbmx5IHF1aXpTb3VyY2VzOiBURmlsZVtdO1xyXG5cdHByaXZhdGUgcmVhZG9ubHkgcXVpelNhdmVyOiBRdWl6U2F2ZXI7XHJcblx0cHJpdmF0ZSBjb250YWluZXI6IEhUTUxEaXZFbGVtZW50IHwgdW5kZWZpbmVkO1xyXG5cdHByaXZhdGUgcm9vdDogUm9vdCB8IHVuZGVmaW5lZDtcclxuXHRwcml2YXRlIHJlYWRvbmx5IGhhbmRsZUVzY2FwZVByZXNzZWQ6IChldmVudDogS2V5Ym9hcmRFdmVudCkgPT4gdm9pZDtcclxuXHJcblx0Y29uc3RydWN0b3IoYXBwOiBBcHAsIHNldHRpbmdzOiBRdWl6U2V0dGluZ3MsIHF1aXo6IFF1ZXN0aW9uW10sIHF1aXpTb3VyY2VzOiBURmlsZVtdKSB7XHJcblx0XHR0aGlzLmFwcCA9IGFwcDtcclxuXHRcdHRoaXMuc2V0dGluZ3MgPSBzZXR0aW5ncztcclxuXHRcdHRoaXMucXVpeiA9IHF1aXo7XHJcblx0XHR0aGlzLnF1aXpTb3VyY2VzID0gcXVpelNvdXJjZXM7XHJcblx0XHR0aGlzLnF1aXpTYXZlciA9IG5ldyBRdWl6U2F2ZXIodGhpcy5hcHAsIHRoaXMuc2V0dGluZ3MsIHRoaXMucXVpelNvdXJjZXMpO1xyXG5cdFx0dGhpcy5oYW5kbGVFc2NhcGVQcmVzc2VkID0gKGV2ZW50OiBLZXlib2FyZEV2ZW50KTogdm9pZCA9PiB7XHJcblx0XHRcdGlmIChldmVudC5rZXkgPT09IFwiRXNjYXBlXCIgJiYgIShldmVudC50YXJnZXQgaW5zdGFuY2VvZiBIVE1MSW5wdXRFbGVtZW50KSkge1xyXG5cdFx0XHRcdHRoaXMucmVtb3ZlUXVpeigpO1xyXG5cdFx0XHR9XHJcblx0XHR9O1xyXG5cdH1cclxuXHJcblx0cHVibGljIGFzeW5jIHJlbmRlclF1aXooKTogUHJvbWlzZTx2b2lkPiB7XHJcblx0XHRjb25zdCBxdWl6ID0gdGhpcy5zZXR0aW5ncy5yYW5kb21pemVRdWVzdGlvbnMgPyBzaHVmZmxlQXJyYXkodGhpcy5xdWl6KSA6IHRoaXMucXVpejtcclxuXHJcblx0XHRpZiAodGhpcy5zZXR0aW5ncy5hdXRvU2F2ZSAmJiB0aGlzLnF1aXpTb3VyY2VzLmxlbmd0aCA+IDApIHtcclxuXHRcdFx0YXdhaXQgdGhpcy5xdWl6U2F2ZXIuc2F2ZUFsbFF1ZXN0aW9ucyhxdWl6KTsgLy8gbW92ZSBpbnRvIFF1aXpNb2RhbCBvciBRdWl6TW9kYWxXcmFwcGVyP1xyXG5cdFx0fVxyXG5cclxuXHRcdHRoaXMuY29udGFpbmVyID0gZG9jdW1lbnQuYm9keS5jcmVhdGVEaXYoKTtcclxuXHRcdHRoaXMucm9vdCA9IGNyZWF0ZVJvb3QodGhpcy5jb250YWluZXIpO1xyXG5cdFx0dGhpcy5yb290LnJlbmRlcihRdWl6TW9kYWxXcmFwcGVyKHtcclxuXHRcdFx0YXBwOiB0aGlzLmFwcCxcclxuXHRcdFx0c2V0dGluZ3M6IHRoaXMuc2V0dGluZ3MsXHJcblx0XHRcdHF1aXo6IHF1aXosXHJcblx0XHRcdHF1aXpTYXZlcjogdGhpcy5xdWl6U2F2ZXIsXHJcblx0XHRcdHJldmlld2luZzogdGhpcy5xdWl6U291cmNlcy5sZW5ndGggPT09IDAsXHJcblx0XHRcdGhhbmRsZUNsb3NlOiAoKSA9PiB0aGlzLnJlbW92ZVF1aXooKSxcclxuXHRcdH0pKTtcclxuXHRcdGRvY3VtZW50LmJvZHkuYWRkRXZlbnRMaXN0ZW5lcihcImtleWRvd25cIiwgdGhpcy5oYW5kbGVFc2NhcGVQcmVzc2VkKTtcclxuXHR9XHJcblxyXG5cdHByaXZhdGUgcmVtb3ZlUXVpeigpOiB2b2lkIHtcclxuXHRcdHRoaXMucm9vdD8udW5tb3VudCgpO1xyXG5cdFx0dGhpcy5jb250YWluZXI/LnJlbW92ZSgpO1xyXG5cdFx0ZG9jdW1lbnQuYm9keS5yZW1vdmVFdmVudExpc3RlbmVyKFwia2V5ZG93blwiLCB0aGlzLmhhbmRsZUVzY2FwZVByZXNzZWQpO1xyXG5cdH1cclxufVxyXG4iXX0=