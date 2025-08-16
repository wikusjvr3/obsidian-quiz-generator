import { __awaiter } from "tslib";
import { Ollama } from "ollama/dist/browser.mjs";
import Generator from "../generator";
import { cosineSimilarity } from "../../utils/helpers";
export default class OllamaGenerator extends Generator {
    constructor(settings) {
        super(settings);
        this.ollama = new Ollama({ host: this.settings.ollamaBaseURL });
    }
    generateQuiz(contents) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const response = yield this.ollama.generate({
                    model: this.settings.ollamaTextGenModel,
                    system: this.systemPrompt(),
                    prompt: this.userPrompt(contents),
                    format: "json",
                    stream: false,
                });
                return response.response;
            }
            catch (error) {
                throw new Error(error.message);
            }
        });
    }
    shortOrLongAnswerSimilarity(userAnswer, answer) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const embedding = yield this.ollama.embed({
                    model: this.settings.ollamaEmbeddingModel,
                    input: [userAnswer, answer],
                });
                return cosineSimilarity(embedding.embeddings[0], embedding.embeddings[1]);
            }
            catch (error) {
                throw new Error(error.message);
            }
        });
    }
}
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoib2xsYW1hR2VuZXJhdG9yLmpzIiwic291cmNlUm9vdCI6IiIsInNvdXJjZXMiOlsib2xsYW1hR2VuZXJhdG9yLnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7QUFBQSxPQUFPLEVBQUUsTUFBTSxFQUFFLE1BQU0seUJBQXlCLENBQUM7QUFDakQsT0FBTyxTQUFTLE1BQU0sY0FBYyxDQUFDO0FBRXJDLE9BQU8sRUFBRSxnQkFBZ0IsRUFBRSxNQUFNLHFCQUFxQixDQUFDO0FBRXZELE1BQU0sQ0FBQyxPQUFPLE9BQU8sZUFBZ0IsU0FBUSxTQUFTO0lBR3JELFlBQVksUUFBc0I7UUFDakMsS0FBSyxDQUFDLFFBQVEsQ0FBQyxDQUFDO1FBQ2hCLElBQUksQ0FBQyxNQUFNLEdBQUcsSUFBSSxNQUFNLENBQUMsRUFBRSxJQUFJLEVBQUUsSUFBSSxDQUFDLFFBQVEsQ0FBQyxhQUFhLEVBQUUsQ0FBQyxDQUFDO0lBQ2pFLENBQUM7SUFFWSxZQUFZLENBQUMsUUFBa0I7O1lBQzNDLElBQUksQ0FBQztnQkFDSixNQUFNLFFBQVEsR0FBRyxNQUFNLElBQUksQ0FBQyxNQUFNLENBQUMsUUFBUSxDQUFDO29CQUMzQyxLQUFLLEVBQUUsSUFBSSxDQUFDLFFBQVEsQ0FBQyxrQkFBa0I7b0JBQ3ZDLE1BQU0sRUFBRSxJQUFJLENBQUMsWUFBWSxFQUFFO29CQUMzQixNQUFNLEVBQUUsSUFBSSxDQUFDLFVBQVUsQ0FBQyxRQUFRLENBQUM7b0JBQ2pDLE1BQU0sRUFBRSxNQUFNO29CQUNkLE1BQU0sRUFBRSxLQUFLO2lCQUNiLENBQUMsQ0FBQztnQkFFSCxPQUFPLFFBQVEsQ0FBQyxRQUFRLENBQUM7WUFDMUIsQ0FBQztZQUFDLE9BQU8sS0FBSyxFQUFFLENBQUM7Z0JBQ2hCLE1BQU0sSUFBSSxLQUFLLENBQUUsS0FBZSxDQUFDLE9BQU8sQ0FBQyxDQUFDO1lBQzNDLENBQUM7UUFDRixDQUFDO0tBQUE7SUFFWSwyQkFBMkIsQ0FBQyxVQUFrQixFQUFFLE1BQWM7O1lBQzFFLElBQUksQ0FBQztnQkFDSixNQUFNLFNBQVMsR0FBRyxNQUFNLElBQUksQ0FBQyxNQUFNLENBQUMsS0FBSyxDQUFDO29CQUN6QyxLQUFLLEVBQUUsSUFBSSxDQUFDLFFBQVEsQ0FBQyxvQkFBb0I7b0JBQ3pDLEtBQUssRUFBRSxDQUFDLFVBQVUsRUFBRSxNQUFNLENBQUM7aUJBQzNCLENBQUMsQ0FBQztnQkFFSCxPQUFPLGdCQUFnQixDQUFDLFNBQVMsQ0FBQyxVQUFVLENBQUMsQ0FBQyxDQUFDLEVBQUUsU0FBUyxDQUFDLFVBQVUsQ0FBQyxDQUFDLENBQUMsQ0FBQyxDQUFDO1lBQzNFLENBQUM7WUFBQyxPQUFPLEtBQUssRUFBRSxDQUFDO2dCQUNoQixNQUFNLElBQUksS0FBSyxDQUFFLEtBQWUsQ0FBQyxPQUFPLENBQUMsQ0FBQztZQUMzQyxDQUFDO1FBQ0YsQ0FBQztLQUFBO0NBQ0QiLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgeyBPbGxhbWEgfSBmcm9tIFwib2xsYW1hL2Rpc3QvYnJvd3Nlci5tanNcIjtcclxuaW1wb3J0IEdlbmVyYXRvciBmcm9tIFwiLi4vZ2VuZXJhdG9yXCI7XHJcbmltcG9ydCB7IFF1aXpTZXR0aW5ncyB9IGZyb20gXCIuLi8uLi9zZXR0aW5ncy9jb25maWdcIjtcclxuaW1wb3J0IHsgY29zaW5lU2ltaWxhcml0eSB9IGZyb20gXCIuLi8uLi91dGlscy9oZWxwZXJzXCI7XHJcblxyXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBPbGxhbWFHZW5lcmF0b3IgZXh0ZW5kcyBHZW5lcmF0b3Ige1xyXG5cdHByaXZhdGUgcmVhZG9ubHkgb2xsYW1hOiBPbGxhbWE7XHJcblxyXG5cdGNvbnN0cnVjdG9yKHNldHRpbmdzOiBRdWl6U2V0dGluZ3MpIHtcclxuXHRcdHN1cGVyKHNldHRpbmdzKTtcclxuXHRcdHRoaXMub2xsYW1hID0gbmV3IE9sbGFtYSh7IGhvc3Q6IHRoaXMuc2V0dGluZ3Mub2xsYW1hQmFzZVVSTCB9KTtcclxuXHR9XHJcblxyXG5cdHB1YmxpYyBhc3luYyBnZW5lcmF0ZVF1aXooY29udGVudHM6IHN0cmluZ1tdKTogUHJvbWlzZTxzdHJpbmc+IHtcclxuXHRcdHRyeSB7XHJcblx0XHRcdGNvbnN0IHJlc3BvbnNlID0gYXdhaXQgdGhpcy5vbGxhbWEuZ2VuZXJhdGUoe1xyXG5cdFx0XHRcdG1vZGVsOiB0aGlzLnNldHRpbmdzLm9sbGFtYVRleHRHZW5Nb2RlbCxcclxuXHRcdFx0XHRzeXN0ZW06IHRoaXMuc3lzdGVtUHJvbXB0KCksXHJcblx0XHRcdFx0cHJvbXB0OiB0aGlzLnVzZXJQcm9tcHQoY29udGVudHMpLFxyXG5cdFx0XHRcdGZvcm1hdDogXCJqc29uXCIsXHJcblx0XHRcdFx0c3RyZWFtOiBmYWxzZSxcclxuXHRcdFx0fSk7XHJcblxyXG5cdFx0XHRyZXR1cm4gcmVzcG9uc2UucmVzcG9uc2U7XHJcblx0XHR9IGNhdGNoIChlcnJvcikge1xyXG5cdFx0XHR0aHJvdyBuZXcgRXJyb3IoKGVycm9yIGFzIEVycm9yKS5tZXNzYWdlKTtcclxuXHRcdH1cclxuXHR9XHJcblxyXG5cdHB1YmxpYyBhc3luYyBzaG9ydE9yTG9uZ0Fuc3dlclNpbWlsYXJpdHkodXNlckFuc3dlcjogc3RyaW5nLCBhbnN3ZXI6IHN0cmluZyk6IFByb21pc2U8bnVtYmVyPiB7XHJcblx0XHR0cnkge1xyXG5cdFx0XHRjb25zdCBlbWJlZGRpbmcgPSBhd2FpdCB0aGlzLm9sbGFtYS5lbWJlZCh7XHJcblx0XHRcdFx0bW9kZWw6IHRoaXMuc2V0dGluZ3Mub2xsYW1hRW1iZWRkaW5nTW9kZWwsXHJcblx0XHRcdFx0aW5wdXQ6IFt1c2VyQW5zd2VyLCBhbnN3ZXJdLFxyXG5cdFx0XHR9KTtcclxuXHJcblx0XHRcdHJldHVybiBjb3NpbmVTaW1pbGFyaXR5KGVtYmVkZGluZy5lbWJlZGRpbmdzWzBdLCBlbWJlZGRpbmcuZW1iZWRkaW5nc1sxXSk7XHJcblx0XHR9IGNhdGNoIChlcnJvcikge1xyXG5cdFx0XHR0aHJvdyBuZXcgRXJyb3IoKGVycm9yIGFzIEVycm9yKS5tZXNzYWdlKTtcclxuXHRcdH1cclxuXHR9XHJcbn1cclxuIl19