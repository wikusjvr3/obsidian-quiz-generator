import { __awaiter } from "tslib";
import { Notice } from "obsidian";
import Anthropic from "@anthropic-ai/sdk";
import Generator from "../generator";
import { AnthropicTextGenModel } from "./anthropicModels";
export default class AnthropicGenerator extends Generator {
    constructor(settings) {
        super(settings);
        this.anthropic = new Anthropic({
            apiKey: this.settings.anthropicApiKey,
            baseURL: this.settings.anthropicBaseURL,
            dangerouslyAllowBrowser: true,
        });
    }
    generateQuiz(contents) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const response = yield this.anthropic.messages.create({
                    model: this.settings.anthropicTextGenModel,
                    system: this.systemPrompt(),
                    messages: [
                        { role: "user", content: this.userPrompt(contents) },
                    ],
                    max_tokens: this.getMaxTokens(),
                });
                if (response.stop_reason === "max_tokens") {
                    new Notice("Generation truncated: Token limit reached");
                }
                return response.content[0].type === "text" ? response.content[0].text : null;
            }
            catch (error) {
                throw new Error(error.message);
            }
        });
    }
    shortOrLongAnswerSimilarity(userAnswer, answer) {
        return __awaiter(this, void 0, void 0, function* () {
            throw new Error("Anthropic does not support grading short and long answer questions. Please switch to a provider that offers embedding models.");
        });
    }
    getMaxTokens() {
        return this.settings.anthropicTextGenModel === AnthropicTextGenModel.CLAUDE_3_5_SONNET ? 8192 : 4096;
    }
}
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiYW50aHJvcGljR2VuZXJhdG9yLmpzIiwic291cmNlUm9vdCI6IiIsInNvdXJjZXMiOlsiYW50aHJvcGljR2VuZXJhdG9yLnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7QUFBQSxPQUFPLEVBQUUsTUFBTSxFQUFFLE1BQU0sVUFBVSxDQUFDO0FBQ2xDLE9BQU8sU0FBUyxNQUFNLG1CQUFtQixDQUFDO0FBQzFDLE9BQU8sU0FBUyxNQUFNLGNBQWMsQ0FBQztBQUVyQyxPQUFPLEVBQUUscUJBQXFCLEVBQUUsTUFBTSxtQkFBbUIsQ0FBQztBQUUxRCxNQUFNLENBQUMsT0FBTyxPQUFPLGtCQUFtQixTQUFRLFNBQVM7SUFHeEQsWUFBWSxRQUFzQjtRQUNqQyxLQUFLLENBQUMsUUFBUSxDQUFDLENBQUM7UUFDaEIsSUFBSSxDQUFDLFNBQVMsR0FBRyxJQUFJLFNBQVMsQ0FBQztZQUM5QixNQUFNLEVBQUUsSUFBSSxDQUFDLFFBQVEsQ0FBQyxlQUFlO1lBQ3JDLE9BQU8sRUFBRSxJQUFJLENBQUMsUUFBUSxDQUFDLGdCQUFnQjtZQUN2Qyx1QkFBdUIsRUFBRSxJQUFJO1NBQzdCLENBQUMsQ0FBQztJQUNKLENBQUM7SUFFWSxZQUFZLENBQUMsUUFBa0I7O1lBQzNDLElBQUksQ0FBQztnQkFDSixNQUFNLFFBQVEsR0FBRyxNQUFNLElBQUksQ0FBQyxTQUFTLENBQUMsUUFBUSxDQUFDLE1BQU0sQ0FBQztvQkFDckQsS0FBSyxFQUFFLElBQUksQ0FBQyxRQUFRLENBQUMscUJBQXFCO29CQUMxQyxNQUFNLEVBQUUsSUFBSSxDQUFDLFlBQVksRUFBRTtvQkFDM0IsUUFBUSxFQUFFO3dCQUNULEVBQUUsSUFBSSxFQUFFLE1BQU0sRUFBRSxPQUFPLEVBQUUsSUFBSSxDQUFDLFVBQVUsQ0FBQyxRQUFRLENBQUMsRUFBRTtxQkFDcEQ7b0JBQ0QsVUFBVSxFQUFFLElBQUksQ0FBQyxZQUFZLEVBQUU7aUJBQy9CLENBQUMsQ0FBQztnQkFFSCxJQUFJLFFBQVEsQ0FBQyxXQUFXLEtBQUssWUFBWSxFQUFFLENBQUM7b0JBQzNDLElBQUksTUFBTSxDQUFDLDJDQUEyQyxDQUFDLENBQUM7Z0JBQ3pELENBQUM7Z0JBRUQsT0FBTyxRQUFRLENBQUMsT0FBTyxDQUFDLENBQUMsQ0FBQyxDQUFDLElBQUksS0FBSyxNQUFNLENBQUMsQ0FBQyxDQUFDLFFBQVEsQ0FBQyxPQUFPLENBQUMsQ0FBQyxDQUFDLENBQUMsSUFBSSxDQUFDLENBQUMsQ0FBQyxJQUFJLENBQUM7WUFDOUUsQ0FBQztZQUFDLE9BQU8sS0FBSyxFQUFFLENBQUM7Z0JBQ2hCLE1BQU0sSUFBSSxLQUFLLENBQUUsS0FBZSxDQUFDLE9BQU8sQ0FBQyxDQUFDO1lBQzNDLENBQUM7UUFDRixDQUFDO0tBQUE7SUFFWSwyQkFBMkIsQ0FBQyxVQUFrQixFQUFFLE1BQWM7O1lBQzFFLE1BQU0sSUFBSSxLQUFLLENBQUMsK0hBQStILENBQUMsQ0FBQztRQUNsSixDQUFDO0tBQUE7SUFFTyxZQUFZO1FBQ25CLE9BQU8sSUFBSSxDQUFDLFFBQVEsQ0FBQyxxQkFBcUIsS0FBSyxxQkFBcUIsQ0FBQyxpQkFBaUIsQ0FBQyxDQUFDLENBQUMsSUFBSSxDQUFDLENBQUMsQ0FBQyxJQUFJLENBQUM7SUFDdEcsQ0FBQztDQUNEIiwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IHsgTm90aWNlIH0gZnJvbSBcIm9ic2lkaWFuXCI7XHJcbmltcG9ydCBBbnRocm9waWMgZnJvbSBcIkBhbnRocm9waWMtYWkvc2RrXCI7XHJcbmltcG9ydCBHZW5lcmF0b3IgZnJvbSBcIi4uL2dlbmVyYXRvclwiO1xyXG5pbXBvcnQgeyBRdWl6U2V0dGluZ3MgfSBmcm9tIFwiLi4vLi4vc2V0dGluZ3MvY29uZmlnXCI7XHJcbmltcG9ydCB7IEFudGhyb3BpY1RleHRHZW5Nb2RlbCB9IGZyb20gXCIuL2FudGhyb3BpY01vZGVsc1wiO1xyXG5cclxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgQW50aHJvcGljR2VuZXJhdG9yIGV4dGVuZHMgR2VuZXJhdG9yIHtcclxuXHRwcml2YXRlIHJlYWRvbmx5IGFudGhyb3BpYzogQW50aHJvcGljO1xyXG5cclxuXHRjb25zdHJ1Y3RvcihzZXR0aW5nczogUXVpelNldHRpbmdzKSB7XHJcblx0XHRzdXBlcihzZXR0aW5ncyk7XHJcblx0XHR0aGlzLmFudGhyb3BpYyA9IG5ldyBBbnRocm9waWMoe1xyXG5cdFx0XHRhcGlLZXk6IHRoaXMuc2V0dGluZ3MuYW50aHJvcGljQXBpS2V5LFxyXG5cdFx0XHRiYXNlVVJMOiB0aGlzLnNldHRpbmdzLmFudGhyb3BpY0Jhc2VVUkwsXHJcblx0XHRcdGRhbmdlcm91c2x5QWxsb3dCcm93c2VyOiB0cnVlLFxyXG5cdFx0fSk7XHJcblx0fVxyXG5cclxuXHRwdWJsaWMgYXN5bmMgZ2VuZXJhdGVRdWl6KGNvbnRlbnRzOiBzdHJpbmdbXSk6IFByb21pc2U8c3RyaW5nIHwgbnVsbD4ge1xyXG5cdFx0dHJ5IHtcclxuXHRcdFx0Y29uc3QgcmVzcG9uc2UgPSBhd2FpdCB0aGlzLmFudGhyb3BpYy5tZXNzYWdlcy5jcmVhdGUoe1xyXG5cdFx0XHRcdG1vZGVsOiB0aGlzLnNldHRpbmdzLmFudGhyb3BpY1RleHRHZW5Nb2RlbCxcclxuXHRcdFx0XHRzeXN0ZW06IHRoaXMuc3lzdGVtUHJvbXB0KCksXHJcblx0XHRcdFx0bWVzc2FnZXM6IFtcclxuXHRcdFx0XHRcdHsgcm9sZTogXCJ1c2VyXCIsIGNvbnRlbnQ6IHRoaXMudXNlclByb21wdChjb250ZW50cykgfSxcclxuXHRcdFx0XHRdLFxyXG5cdFx0XHRcdG1heF90b2tlbnM6IHRoaXMuZ2V0TWF4VG9rZW5zKCksXHJcblx0XHRcdH0pO1xyXG5cclxuXHRcdFx0aWYgKHJlc3BvbnNlLnN0b3BfcmVhc29uID09PSBcIm1heF90b2tlbnNcIikge1xyXG5cdFx0XHRcdG5ldyBOb3RpY2UoXCJHZW5lcmF0aW9uIHRydW5jYXRlZDogVG9rZW4gbGltaXQgcmVhY2hlZFwiKTtcclxuXHRcdFx0fVxyXG5cclxuXHRcdFx0cmV0dXJuIHJlc3BvbnNlLmNvbnRlbnRbMF0udHlwZSA9PT0gXCJ0ZXh0XCIgPyByZXNwb25zZS5jb250ZW50WzBdLnRleHQgOiBudWxsO1xyXG5cdFx0fSBjYXRjaCAoZXJyb3IpIHtcclxuXHRcdFx0dGhyb3cgbmV3IEVycm9yKChlcnJvciBhcyBFcnJvcikubWVzc2FnZSk7XHJcblx0XHR9XHJcblx0fVxyXG5cclxuXHRwdWJsaWMgYXN5bmMgc2hvcnRPckxvbmdBbnN3ZXJTaW1pbGFyaXR5KHVzZXJBbnN3ZXI6IHN0cmluZywgYW5zd2VyOiBzdHJpbmcpOiBQcm9taXNlPG51bWJlcj4ge1xyXG5cdFx0dGhyb3cgbmV3IEVycm9yKFwiQW50aHJvcGljIGRvZXMgbm90IHN1cHBvcnQgZ3JhZGluZyBzaG9ydCBhbmQgbG9uZyBhbnN3ZXIgcXVlc3Rpb25zLiBQbGVhc2Ugc3dpdGNoIHRvIGEgcHJvdmlkZXIgdGhhdCBvZmZlcnMgZW1iZWRkaW5nIG1vZGVscy5cIik7XHJcblx0fVxyXG5cclxuXHRwcml2YXRlIGdldE1heFRva2VucygpOiBudW1iZXIge1xyXG5cdFx0cmV0dXJuIHRoaXMuc2V0dGluZ3MuYW50aHJvcGljVGV4dEdlbk1vZGVsID09PSBBbnRocm9waWNUZXh0R2VuTW9kZWwuQ0xBVURFXzNfNV9TT05ORVQgPyA4MTkyIDogNDA5NjtcclxuXHR9XHJcbn1cclxuIl19