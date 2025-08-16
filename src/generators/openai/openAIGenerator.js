import { __awaiter } from "tslib";
import { Notice } from "obsidian";
import OpenAI from "openai";
import Generator from "../generator";
import { cosineSimilarity } from "../../utils/helpers";
export default class OpenAIGenerator extends Generator {
    constructor(settings) {
        super(settings);
        this.openai = new OpenAI({
            apiKey: this.settings.openAIApiKey,
            baseURL: this.settings.openAIBaseURL,
            dangerouslyAllowBrowser: true,
        });
    }
    generateQuiz(contents) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const response = yield this.openai.chat.completions.create({
                    model: this.settings.openAITextGenModel,
                    messages: [
                        { role: "system", content: this.systemPrompt() },
                        { role: "user", content: this.userPrompt(contents) },
                    ],
                    response_format: { type: "json_object" },
                });
                if (response.choices[0].finish_reason === "length") {
                    new Notice("Generation truncated: Token limit reached");
                }
                return response.choices[0].message.content;
            }
            catch (error) {
                throw new Error(error.message);
            }
        });
    }
    shortOrLongAnswerSimilarity(userAnswer, answer) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const embedding = yield this.openai.embeddings.create({
                    model: this.settings.openAIEmbeddingModel,
                    input: [userAnswer, answer],
                });
                return cosineSimilarity(embedding.data[0].embedding, embedding.data[1].embedding);
            }
            catch (error) {
                throw new Error(error.message);
            }
        });
    }
}
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoib3BlbkFJR2VuZXJhdG9yLmpzIiwic291cmNlUm9vdCI6IiIsInNvdXJjZXMiOlsib3BlbkFJR2VuZXJhdG9yLnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7QUFBQSxPQUFPLEVBQUUsTUFBTSxFQUFFLE1BQU0sVUFBVSxDQUFDO0FBQ2xDLE9BQU8sTUFBTSxNQUFNLFFBQVEsQ0FBQztBQUM1QixPQUFPLFNBQVMsTUFBTSxjQUFjLENBQUM7QUFFckMsT0FBTyxFQUFFLGdCQUFnQixFQUFFLE1BQU0scUJBQXFCLENBQUM7QUFFdkQsTUFBTSxDQUFDLE9BQU8sT0FBTyxlQUFnQixTQUFRLFNBQVM7SUFHckQsWUFBWSxRQUFzQjtRQUNqQyxLQUFLLENBQUMsUUFBUSxDQUFDLENBQUM7UUFDaEIsSUFBSSxDQUFDLE1BQU0sR0FBRyxJQUFJLE1BQU0sQ0FBQztZQUN4QixNQUFNLEVBQUUsSUFBSSxDQUFDLFFBQVEsQ0FBQyxZQUFZO1lBQ2xDLE9BQU8sRUFBRSxJQUFJLENBQUMsUUFBUSxDQUFDLGFBQWE7WUFDcEMsdUJBQXVCLEVBQUUsSUFBSTtTQUM3QixDQUFDLENBQUM7SUFDSixDQUFDO0lBRVksWUFBWSxDQUFDLFFBQWtCOztZQUMzQyxJQUFJLENBQUM7Z0JBQ0osTUFBTSxRQUFRLEdBQUcsTUFBTSxJQUFJLENBQUMsTUFBTSxDQUFDLElBQUksQ0FBQyxXQUFXLENBQUMsTUFBTSxDQUFDO29CQUMxRCxLQUFLLEVBQUUsSUFBSSxDQUFDLFFBQVEsQ0FBQyxrQkFBa0I7b0JBQ3ZDLFFBQVEsRUFBRTt3QkFDVCxFQUFFLElBQUksRUFBRSxRQUFRLEVBQUUsT0FBTyxFQUFFLElBQUksQ0FBQyxZQUFZLEVBQUUsRUFBRTt3QkFDaEQsRUFBRSxJQUFJLEVBQUUsTUFBTSxFQUFFLE9BQU8sRUFBRSxJQUFJLENBQUMsVUFBVSxDQUFDLFFBQVEsQ0FBQyxFQUFFO3FCQUNwRDtvQkFDRCxlQUFlLEVBQUUsRUFBRSxJQUFJLEVBQUUsYUFBYSxFQUFFO2lCQUN4QyxDQUFDLENBQUM7Z0JBRUgsSUFBSSxRQUFRLENBQUMsT0FBTyxDQUFDLENBQUMsQ0FBQyxDQUFDLGFBQWEsS0FBSyxRQUFRLEVBQUUsQ0FBQztvQkFDcEQsSUFBSSxNQUFNLENBQUMsMkNBQTJDLENBQUMsQ0FBQztnQkFDekQsQ0FBQztnQkFFRCxPQUFPLFFBQVEsQ0FBQyxPQUFPLENBQUMsQ0FBQyxDQUFDLENBQUMsT0FBTyxDQUFDLE9BQU8sQ0FBQztZQUM1QyxDQUFDO1lBQUMsT0FBTyxLQUFLLEVBQUUsQ0FBQztnQkFDaEIsTUFBTSxJQUFJLEtBQUssQ0FBRSxLQUFlLENBQUMsT0FBTyxDQUFDLENBQUM7WUFDM0MsQ0FBQztRQUNGLENBQUM7S0FBQTtJQUVZLDJCQUEyQixDQUFDLFVBQWtCLEVBQUUsTUFBYzs7WUFDMUUsSUFBSSxDQUFDO2dCQUNKLE1BQU0sU0FBUyxHQUFHLE1BQU0sSUFBSSxDQUFDLE1BQU0sQ0FBQyxVQUFVLENBQUMsTUFBTSxDQUFDO29CQUNyRCxLQUFLLEVBQUUsSUFBSSxDQUFDLFFBQVEsQ0FBQyxvQkFBb0I7b0JBQ3pDLEtBQUssRUFBRSxDQUFDLFVBQVUsRUFBRSxNQUFNLENBQUM7aUJBQzNCLENBQUMsQ0FBQztnQkFFSCxPQUFPLGdCQUFnQixDQUFDLFNBQVMsQ0FBQyxJQUFJLENBQUMsQ0FBQyxDQUFDLENBQUMsU0FBUyxFQUFFLFNBQVMsQ0FBQyxJQUFJLENBQUMsQ0FBQyxDQUFDLENBQUMsU0FBUyxDQUFDLENBQUM7WUFDbkYsQ0FBQztZQUFDLE9BQU8sS0FBSyxFQUFFLENBQUM7Z0JBQ2hCLE1BQU0sSUFBSSxLQUFLLENBQUUsS0FBZSxDQUFDLE9BQU8sQ0FBQyxDQUFDO1lBQzNDLENBQUM7UUFDRixDQUFDO0tBQUE7Q0FDRCIsInNvdXJjZXNDb250ZW50IjpbImltcG9ydCB7IE5vdGljZSB9IGZyb20gXCJvYnNpZGlhblwiO1xyXG5pbXBvcnQgT3BlbkFJIGZyb20gXCJvcGVuYWlcIjtcclxuaW1wb3J0IEdlbmVyYXRvciBmcm9tIFwiLi4vZ2VuZXJhdG9yXCI7XHJcbmltcG9ydCB7IFF1aXpTZXR0aW5ncyB9IGZyb20gXCIuLi8uLi9zZXR0aW5ncy9jb25maWdcIjtcclxuaW1wb3J0IHsgY29zaW5lU2ltaWxhcml0eSB9IGZyb20gXCIuLi8uLi91dGlscy9oZWxwZXJzXCI7XHJcblxyXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBPcGVuQUlHZW5lcmF0b3IgZXh0ZW5kcyBHZW5lcmF0b3Ige1xyXG5cdHByaXZhdGUgcmVhZG9ubHkgb3BlbmFpOiBPcGVuQUk7XHJcblxyXG5cdGNvbnN0cnVjdG9yKHNldHRpbmdzOiBRdWl6U2V0dGluZ3MpIHtcclxuXHRcdHN1cGVyKHNldHRpbmdzKTtcclxuXHRcdHRoaXMub3BlbmFpID0gbmV3IE9wZW5BSSh7XHJcblx0XHRcdGFwaUtleTogdGhpcy5zZXR0aW5ncy5vcGVuQUlBcGlLZXksXHJcblx0XHRcdGJhc2VVUkw6IHRoaXMuc2V0dGluZ3Mub3BlbkFJQmFzZVVSTCxcclxuXHRcdFx0ZGFuZ2Vyb3VzbHlBbGxvd0Jyb3dzZXI6IHRydWUsXHJcblx0XHR9KTtcclxuXHR9XHJcblxyXG5cdHB1YmxpYyBhc3luYyBnZW5lcmF0ZVF1aXooY29udGVudHM6IHN0cmluZ1tdKTogUHJvbWlzZTxzdHJpbmcgfCBudWxsPiB7XHJcblx0XHR0cnkge1xyXG5cdFx0XHRjb25zdCByZXNwb25zZSA9IGF3YWl0IHRoaXMub3BlbmFpLmNoYXQuY29tcGxldGlvbnMuY3JlYXRlKHtcclxuXHRcdFx0XHRtb2RlbDogdGhpcy5zZXR0aW5ncy5vcGVuQUlUZXh0R2VuTW9kZWwsXHJcblx0XHRcdFx0bWVzc2FnZXM6IFtcclxuXHRcdFx0XHRcdHsgcm9sZTogXCJzeXN0ZW1cIiwgY29udGVudDogdGhpcy5zeXN0ZW1Qcm9tcHQoKSB9LFxyXG5cdFx0XHRcdFx0eyByb2xlOiBcInVzZXJcIiwgY29udGVudDogdGhpcy51c2VyUHJvbXB0KGNvbnRlbnRzKSB9LFxyXG5cdFx0XHRcdF0sXHJcblx0XHRcdFx0cmVzcG9uc2VfZm9ybWF0OiB7IHR5cGU6IFwianNvbl9vYmplY3RcIiB9LFxyXG5cdFx0XHR9KTtcclxuXHJcblx0XHRcdGlmIChyZXNwb25zZS5jaG9pY2VzWzBdLmZpbmlzaF9yZWFzb24gPT09IFwibGVuZ3RoXCIpIHtcclxuXHRcdFx0XHRuZXcgTm90aWNlKFwiR2VuZXJhdGlvbiB0cnVuY2F0ZWQ6IFRva2VuIGxpbWl0IHJlYWNoZWRcIik7XHJcblx0XHRcdH1cclxuXHJcblx0XHRcdHJldHVybiByZXNwb25zZS5jaG9pY2VzWzBdLm1lc3NhZ2UuY29udGVudDtcclxuXHRcdH0gY2F0Y2ggKGVycm9yKSB7XHJcblx0XHRcdHRocm93IG5ldyBFcnJvcigoZXJyb3IgYXMgRXJyb3IpLm1lc3NhZ2UpO1xyXG5cdFx0fVxyXG5cdH1cclxuXHJcblx0cHVibGljIGFzeW5jIHNob3J0T3JMb25nQW5zd2VyU2ltaWxhcml0eSh1c2VyQW5zd2VyOiBzdHJpbmcsIGFuc3dlcjogc3RyaW5nKTogUHJvbWlzZTxudW1iZXI+IHtcclxuXHRcdHRyeSB7XHJcblx0XHRcdGNvbnN0IGVtYmVkZGluZyA9IGF3YWl0IHRoaXMub3BlbmFpLmVtYmVkZGluZ3MuY3JlYXRlKHtcclxuXHRcdFx0XHRtb2RlbDogdGhpcy5zZXR0aW5ncy5vcGVuQUlFbWJlZGRpbmdNb2RlbCxcclxuXHRcdFx0XHRpbnB1dDogW3VzZXJBbnN3ZXIsIGFuc3dlcl0sXHJcblx0XHRcdH0pO1xyXG5cclxuXHRcdFx0cmV0dXJuIGNvc2luZVNpbWlsYXJpdHkoZW1iZWRkaW5nLmRhdGFbMF0uZW1iZWRkaW5nLCBlbWJlZGRpbmcuZGF0YVsxXS5lbWJlZGRpbmcpO1xyXG5cdFx0fSBjYXRjaCAoZXJyb3IpIHtcclxuXHRcdFx0dGhyb3cgbmV3IEVycm9yKChlcnJvciBhcyBFcnJvcikubWVzc2FnZSk7XHJcblx0XHR9XHJcblx0fVxyXG59XHJcbiJdfQ==