import { __awaiter } from "tslib";
import { Notice } from "obsidian";
import { Mistral } from "@mistralai/mistralai";
import Generator from "../generator";
import { cosineSimilarity } from "../../utils/helpers";
export default class MistralGenerator extends Generator {
    constructor(settings) {
        super(settings);
        this.mistral = new Mistral({
            apiKey: this.settings.mistralApiKey,
            serverURL: this.settings.mistralBaseURL,
        });
    }
    generateQuiz(contents) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const response = yield this.mistral.chat.complete({
                    model: this.settings.mistralTextGenModel,
                    messages: [
                        { role: "system", content: this.systemPrompt() },
                        { role: "user", content: this.userPrompt(contents) },
                    ],
                    responseFormat: { type: "json_object" },
                });
                if (!response.choices || !response.choices[0].message.content) {
                    return null;
                }
                if (response.choices[0].finishReason === "length" || response.choices[0].finishReason === "model_length") {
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
                const embedding = yield this.mistral.embeddings.create({
                    model: this.settings.mistralEmbeddingModel,
                    inputs: [userAnswer, answer],
                });
                if (!embedding.data[0].embedding || !embedding.data[1].embedding) {
                    new Notice("Error: Incomplete API response");
                    return 0;
                }
                return cosineSimilarity(embedding.data[0].embedding, embedding.data[1].embedding);
            }
            catch (error) {
                throw new Error(error.message);
            }
        });
    }
}
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibWlzdHJhbEdlbmVyYXRvci5qcyIsInNvdXJjZVJvb3QiOiIiLCJzb3VyY2VzIjpbIm1pc3RyYWxHZW5lcmF0b3IudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IjtBQUFBLE9BQU8sRUFBRSxNQUFNLEVBQUUsTUFBTSxVQUFVLENBQUM7QUFDbEMsT0FBTyxFQUFFLE9BQU8sRUFBRSxNQUFNLHNCQUFzQixDQUFDO0FBQy9DLE9BQU8sU0FBUyxNQUFNLGNBQWMsQ0FBQztBQUVyQyxPQUFPLEVBQUUsZ0JBQWdCLEVBQUUsTUFBTSxxQkFBcUIsQ0FBQztBQUV2RCxNQUFNLENBQUMsT0FBTyxPQUFPLGdCQUFpQixTQUFRLFNBQVM7SUFHdEQsWUFBWSxRQUFzQjtRQUNqQyxLQUFLLENBQUMsUUFBUSxDQUFDLENBQUM7UUFDaEIsSUFBSSxDQUFDLE9BQU8sR0FBRyxJQUFJLE9BQU8sQ0FBQztZQUMxQixNQUFNLEVBQUUsSUFBSSxDQUFDLFFBQVEsQ0FBQyxhQUFhO1lBQ25DLFNBQVMsRUFBRSxJQUFJLENBQUMsUUFBUSxDQUFDLGNBQWM7U0FDdkMsQ0FBQyxDQUFDO0lBQ0osQ0FBQztJQUVZLFlBQVksQ0FBQyxRQUFrQjs7WUFDM0MsSUFBSSxDQUFDO2dCQUNKLE1BQU0sUUFBUSxHQUFHLE1BQU0sSUFBSSxDQUFDLE9BQU8sQ0FBQyxJQUFJLENBQUMsUUFBUSxDQUFDO29CQUNqRCxLQUFLLEVBQUUsSUFBSSxDQUFDLFFBQVEsQ0FBQyxtQkFBbUI7b0JBQ3hDLFFBQVEsRUFBRTt3QkFDVCxFQUFFLElBQUksRUFBRSxRQUFRLEVBQUUsT0FBTyxFQUFFLElBQUksQ0FBQyxZQUFZLEVBQUUsRUFBRTt3QkFDaEQsRUFBRSxJQUFJLEVBQUUsTUFBTSxFQUFFLE9BQU8sRUFBRSxJQUFJLENBQUMsVUFBVSxDQUFDLFFBQVEsQ0FBQyxFQUFFO3FCQUNwRDtvQkFDRCxjQUFjLEVBQUUsRUFBRSxJQUFJLEVBQUUsYUFBYSxFQUFFO2lCQUN2QyxDQUFDLENBQUM7Z0JBRUgsSUFBSSxDQUFDLFFBQVEsQ0FBQyxPQUFPLElBQUksQ0FBQyxRQUFRLENBQUMsT0FBTyxDQUFDLENBQUMsQ0FBQyxDQUFDLE9BQU8sQ0FBQyxPQUFPLEVBQUUsQ0FBQztvQkFDL0QsT0FBTyxJQUFJLENBQUM7Z0JBQ2IsQ0FBQztnQkFFRCxJQUFJLFFBQVEsQ0FBQyxPQUFPLENBQUMsQ0FBQyxDQUFDLENBQUMsWUFBWSxLQUFLLFFBQVEsSUFBSSxRQUFRLENBQUMsT0FBTyxDQUFDLENBQUMsQ0FBQyxDQUFDLFlBQVksS0FBSyxjQUFjLEVBQUUsQ0FBQztvQkFDMUcsSUFBSSxNQUFNLENBQUMsMkNBQTJDLENBQUMsQ0FBQztnQkFDekQsQ0FBQztnQkFFRCxPQUFPLFFBQVEsQ0FBQyxPQUFPLENBQUMsQ0FBQyxDQUFDLENBQUMsT0FBTyxDQUFDLE9BQU8sQ0FBQztZQUM1QyxDQUFDO1lBQUMsT0FBTyxLQUFLLEVBQUUsQ0FBQztnQkFDaEIsTUFBTSxJQUFJLEtBQUssQ0FBRSxLQUFlLENBQUMsT0FBTyxDQUFDLENBQUM7WUFDM0MsQ0FBQztRQUNGLENBQUM7S0FBQTtJQUVZLDJCQUEyQixDQUFDLFVBQWtCLEVBQUUsTUFBYzs7WUFDMUUsSUFBSSxDQUFDO2dCQUNKLE1BQU0sU0FBUyxHQUFHLE1BQU0sSUFBSSxDQUFDLE9BQU8sQ0FBQyxVQUFVLENBQUMsTUFBTSxDQUFDO29CQUN0RCxLQUFLLEVBQUUsSUFBSSxDQUFDLFFBQVEsQ0FBQyxxQkFBcUI7b0JBQzFDLE1BQU0sRUFBRSxDQUFDLFVBQVUsRUFBRSxNQUFNLENBQUM7aUJBQzVCLENBQUMsQ0FBQztnQkFFSCxJQUFJLENBQUMsU0FBUyxDQUFDLElBQUksQ0FBQyxDQUFDLENBQUMsQ0FBQyxTQUFTLElBQUksQ0FBQyxTQUFTLENBQUMsSUFBSSxDQUFDLENBQUMsQ0FBQyxDQUFDLFNBQVMsRUFBRSxDQUFDO29CQUNsRSxJQUFJLE1BQU0sQ0FBQyxnQ0FBZ0MsQ0FBQyxDQUFDO29CQUM3QyxPQUFPLENBQUMsQ0FBQztnQkFDVixDQUFDO2dCQUVELE9BQU8sZ0JBQWdCLENBQUMsU0FBUyxDQUFDLElBQUksQ0FBQyxDQUFDLENBQUMsQ0FBQyxTQUFTLEVBQUUsU0FBUyxDQUFDLElBQUksQ0FBQyxDQUFDLENBQUMsQ0FBQyxTQUFTLENBQUMsQ0FBQztZQUNuRixDQUFDO1lBQUMsT0FBTyxLQUFLLEVBQUUsQ0FBQztnQkFDaEIsTUFBTSxJQUFJLEtBQUssQ0FBRSxLQUFlLENBQUMsT0FBTyxDQUFDLENBQUM7WUFDM0MsQ0FBQztRQUNGLENBQUM7S0FBQTtDQUNEIiwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IHsgTm90aWNlIH0gZnJvbSBcIm9ic2lkaWFuXCI7XHJcbmltcG9ydCB7IE1pc3RyYWwgfSBmcm9tIFwiQG1pc3RyYWxhaS9taXN0cmFsYWlcIjtcclxuaW1wb3J0IEdlbmVyYXRvciBmcm9tIFwiLi4vZ2VuZXJhdG9yXCI7XHJcbmltcG9ydCB7IFF1aXpTZXR0aW5ncyB9IGZyb20gXCIuLi8uLi9zZXR0aW5ncy9jb25maWdcIjtcclxuaW1wb3J0IHsgY29zaW5lU2ltaWxhcml0eSB9IGZyb20gXCIuLi8uLi91dGlscy9oZWxwZXJzXCI7XHJcblxyXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBNaXN0cmFsR2VuZXJhdG9yIGV4dGVuZHMgR2VuZXJhdG9yIHtcclxuXHRwcml2YXRlIHJlYWRvbmx5IG1pc3RyYWw6IE1pc3RyYWw7XHJcblxyXG5cdGNvbnN0cnVjdG9yKHNldHRpbmdzOiBRdWl6U2V0dGluZ3MpIHtcclxuXHRcdHN1cGVyKHNldHRpbmdzKTtcclxuXHRcdHRoaXMubWlzdHJhbCA9IG5ldyBNaXN0cmFsKHtcclxuXHRcdFx0YXBpS2V5OiB0aGlzLnNldHRpbmdzLm1pc3RyYWxBcGlLZXksXHJcblx0XHRcdHNlcnZlclVSTDogdGhpcy5zZXR0aW5ncy5taXN0cmFsQmFzZVVSTCxcclxuXHRcdH0pO1xyXG5cdH1cclxuXHJcblx0cHVibGljIGFzeW5jIGdlbmVyYXRlUXVpeihjb250ZW50czogc3RyaW5nW10pOiBQcm9taXNlPHN0cmluZyB8IG51bGw+IHtcclxuXHRcdHRyeSB7XHJcblx0XHRcdGNvbnN0IHJlc3BvbnNlID0gYXdhaXQgdGhpcy5taXN0cmFsLmNoYXQuY29tcGxldGUoe1xyXG5cdFx0XHRcdG1vZGVsOiB0aGlzLnNldHRpbmdzLm1pc3RyYWxUZXh0R2VuTW9kZWwsXHJcblx0XHRcdFx0bWVzc2FnZXM6IFtcclxuXHRcdFx0XHRcdHsgcm9sZTogXCJzeXN0ZW1cIiwgY29udGVudDogdGhpcy5zeXN0ZW1Qcm9tcHQoKSB9LFxyXG5cdFx0XHRcdFx0eyByb2xlOiBcInVzZXJcIiwgY29udGVudDogdGhpcy51c2VyUHJvbXB0KGNvbnRlbnRzKSB9LFxyXG5cdFx0XHRcdF0sXHJcblx0XHRcdFx0cmVzcG9uc2VGb3JtYXQ6IHsgdHlwZTogXCJqc29uX29iamVjdFwiIH0sXHJcblx0XHRcdH0pO1xyXG5cclxuXHRcdFx0aWYgKCFyZXNwb25zZS5jaG9pY2VzIHx8ICFyZXNwb25zZS5jaG9pY2VzWzBdLm1lc3NhZ2UuY29udGVudCkge1xyXG5cdFx0XHRcdHJldHVybiBudWxsO1xyXG5cdFx0XHR9XHJcblxyXG5cdFx0XHRpZiAocmVzcG9uc2UuY2hvaWNlc1swXS5maW5pc2hSZWFzb24gPT09IFwibGVuZ3RoXCIgfHwgcmVzcG9uc2UuY2hvaWNlc1swXS5maW5pc2hSZWFzb24gPT09IFwibW9kZWxfbGVuZ3RoXCIpIHtcclxuXHRcdFx0XHRuZXcgTm90aWNlKFwiR2VuZXJhdGlvbiB0cnVuY2F0ZWQ6IFRva2VuIGxpbWl0IHJlYWNoZWRcIik7XHJcblx0XHRcdH1cclxuXHJcblx0XHRcdHJldHVybiByZXNwb25zZS5jaG9pY2VzWzBdLm1lc3NhZ2UuY29udGVudDtcclxuXHRcdH0gY2F0Y2ggKGVycm9yKSB7XHJcblx0XHRcdHRocm93IG5ldyBFcnJvcigoZXJyb3IgYXMgRXJyb3IpLm1lc3NhZ2UpO1xyXG5cdFx0fVxyXG5cdH1cclxuXHJcblx0cHVibGljIGFzeW5jIHNob3J0T3JMb25nQW5zd2VyU2ltaWxhcml0eSh1c2VyQW5zd2VyOiBzdHJpbmcsIGFuc3dlcjogc3RyaW5nKTogUHJvbWlzZTxudW1iZXI+IHtcclxuXHRcdHRyeSB7XHJcblx0XHRcdGNvbnN0IGVtYmVkZGluZyA9IGF3YWl0IHRoaXMubWlzdHJhbC5lbWJlZGRpbmdzLmNyZWF0ZSh7XHJcblx0XHRcdFx0bW9kZWw6IHRoaXMuc2V0dGluZ3MubWlzdHJhbEVtYmVkZGluZ01vZGVsLFxyXG5cdFx0XHRcdGlucHV0czogW3VzZXJBbnN3ZXIsIGFuc3dlcl0sXHJcblx0XHRcdH0pO1xyXG5cclxuXHRcdFx0aWYgKCFlbWJlZGRpbmcuZGF0YVswXS5lbWJlZGRpbmcgfHwgIWVtYmVkZGluZy5kYXRhWzFdLmVtYmVkZGluZykge1xyXG5cdFx0XHRcdG5ldyBOb3RpY2UoXCJFcnJvcjogSW5jb21wbGV0ZSBBUEkgcmVzcG9uc2VcIik7XHJcblx0XHRcdFx0cmV0dXJuIDA7XHJcblx0XHRcdH1cclxuXHJcblx0XHRcdHJldHVybiBjb3NpbmVTaW1pbGFyaXR5KGVtYmVkZGluZy5kYXRhWzBdLmVtYmVkZGluZywgZW1iZWRkaW5nLmRhdGFbMV0uZW1iZWRkaW5nKTtcclxuXHRcdH0gY2F0Y2ggKGVycm9yKSB7XHJcblx0XHRcdHRocm93IG5ldyBFcnJvcigoZXJyb3IgYXMgRXJyb3IpLm1lc3NhZ2UpO1xyXG5cdFx0fVxyXG5cdH1cclxufVxyXG4iXX0=