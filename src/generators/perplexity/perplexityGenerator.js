import { __awaiter } from "tslib";
import { Notice } from "obsidian";
import OpenAI from "openai";
import Generator from "../generator";
export default class PerplexityGenerator extends Generator {
    constructor(settings) {
        super(settings);
        this.perplexity = new OpenAI({
            apiKey: this.settings.perplexityApiKey,
            baseURL: this.settings.perplexityBaseURL,
            dangerouslyAllowBrowser: true,
        });
    }
    generateQuiz(contents) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const response = yield this.perplexity.chat.completions.create({
                    model: this.settings.perplexityTextGenModel,
                    messages: [
                        { role: "system", content: this.systemPrompt() },
                        { role: "user", content: this.userPrompt(contents) },
                    ],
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
            throw new Error("Perplexity does not support grading short and long answer questions. Please switch to a provider that offers embedding models.");
        });
    }
}
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoicGVycGxleGl0eUdlbmVyYXRvci5qcyIsInNvdXJjZVJvb3QiOiIiLCJzb3VyY2VzIjpbInBlcnBsZXhpdHlHZW5lcmF0b3IudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IjtBQUFBLE9BQU8sRUFBRSxNQUFNLEVBQUUsTUFBTSxVQUFVLENBQUM7QUFDbEMsT0FBTyxNQUFNLE1BQU0sUUFBUSxDQUFDO0FBQzVCLE9BQU8sU0FBUyxNQUFNLGNBQWMsQ0FBQztBQUdyQyxNQUFNLENBQUMsT0FBTyxPQUFPLG1CQUFvQixTQUFRLFNBQVM7SUFHekQsWUFBWSxRQUFzQjtRQUNqQyxLQUFLLENBQUMsUUFBUSxDQUFDLENBQUM7UUFDaEIsSUFBSSxDQUFDLFVBQVUsR0FBRyxJQUFJLE1BQU0sQ0FBQztZQUM1QixNQUFNLEVBQUUsSUFBSSxDQUFDLFFBQVEsQ0FBQyxnQkFBZ0I7WUFDdEMsT0FBTyxFQUFFLElBQUksQ0FBQyxRQUFRLENBQUMsaUJBQWlCO1lBQ3hDLHVCQUF1QixFQUFFLElBQUk7U0FDN0IsQ0FBQyxDQUFDO0lBQ0osQ0FBQztJQUVZLFlBQVksQ0FBQyxRQUFrQjs7WUFDM0MsSUFBSSxDQUFDO2dCQUNKLE1BQU0sUUFBUSxHQUFHLE1BQU0sSUFBSSxDQUFDLFVBQVUsQ0FBQyxJQUFJLENBQUMsV0FBVyxDQUFDLE1BQU0sQ0FBQztvQkFDOUQsS0FBSyxFQUFFLElBQUksQ0FBQyxRQUFRLENBQUMsc0JBQXNCO29CQUMzQyxRQUFRLEVBQUU7d0JBQ1QsRUFBRSxJQUFJLEVBQUUsUUFBUSxFQUFFLE9BQU8sRUFBRSxJQUFJLENBQUMsWUFBWSxFQUFFLEVBQUU7d0JBQ2hELEVBQUUsSUFBSSxFQUFFLE1BQU0sRUFBRSxPQUFPLEVBQUUsSUFBSSxDQUFDLFVBQVUsQ0FBQyxRQUFRLENBQUMsRUFBRTtxQkFDcEQ7aUJBQ0QsQ0FBQyxDQUFDO2dCQUVILElBQUksUUFBUSxDQUFDLE9BQU8sQ0FBQyxDQUFDLENBQUMsQ0FBQyxhQUFhLEtBQUssUUFBUSxFQUFFLENBQUM7b0JBQ3BELElBQUksTUFBTSxDQUFDLDJDQUEyQyxDQUFDLENBQUM7Z0JBQ3pELENBQUM7Z0JBRUQsT0FBTyxRQUFRLENBQUMsT0FBTyxDQUFDLENBQUMsQ0FBQyxDQUFDLE9BQU8sQ0FBQyxPQUFPLENBQUM7WUFDNUMsQ0FBQztZQUFDLE9BQU8sS0FBSyxFQUFFLENBQUM7Z0JBQ2hCLE1BQU0sSUFBSSxLQUFLLENBQUUsS0FBZSxDQUFDLE9BQU8sQ0FBQyxDQUFDO1lBQzNDLENBQUM7UUFDRixDQUFDO0tBQUE7SUFFWSwyQkFBMkIsQ0FBQyxVQUFrQixFQUFFLE1BQWM7O1lBQzFFLE1BQU0sSUFBSSxLQUFLLENBQUMsZ0lBQWdJLENBQUMsQ0FBQztRQUNuSixDQUFDO0tBQUE7Q0FDRCIsInNvdXJjZXNDb250ZW50IjpbImltcG9ydCB7IE5vdGljZSB9IGZyb20gXCJvYnNpZGlhblwiO1xyXG5pbXBvcnQgT3BlbkFJIGZyb20gXCJvcGVuYWlcIjtcclxuaW1wb3J0IEdlbmVyYXRvciBmcm9tIFwiLi4vZ2VuZXJhdG9yXCI7XHJcbmltcG9ydCB7IFF1aXpTZXR0aW5ncyB9IGZyb20gXCIuLi8uLi9zZXR0aW5ncy9jb25maWdcIjtcclxuXHJcbmV4cG9ydCBkZWZhdWx0IGNsYXNzIFBlcnBsZXhpdHlHZW5lcmF0b3IgZXh0ZW5kcyBHZW5lcmF0b3Ige1xyXG5cdHByaXZhdGUgcmVhZG9ubHkgcGVycGxleGl0eTogT3BlbkFJO1xyXG5cclxuXHRjb25zdHJ1Y3RvcihzZXR0aW5nczogUXVpelNldHRpbmdzKSB7XHJcblx0XHRzdXBlcihzZXR0aW5ncyk7XHJcblx0XHR0aGlzLnBlcnBsZXhpdHkgPSBuZXcgT3BlbkFJKHtcclxuXHRcdFx0YXBpS2V5OiB0aGlzLnNldHRpbmdzLnBlcnBsZXhpdHlBcGlLZXksXHJcblx0XHRcdGJhc2VVUkw6IHRoaXMuc2V0dGluZ3MucGVycGxleGl0eUJhc2VVUkwsXHJcblx0XHRcdGRhbmdlcm91c2x5QWxsb3dCcm93c2VyOiB0cnVlLFxyXG5cdFx0fSk7XHJcblx0fVxyXG5cclxuXHRwdWJsaWMgYXN5bmMgZ2VuZXJhdGVRdWl6KGNvbnRlbnRzOiBzdHJpbmdbXSk6IFByb21pc2U8c3RyaW5nIHwgbnVsbD4ge1xyXG5cdFx0dHJ5IHtcclxuXHRcdFx0Y29uc3QgcmVzcG9uc2UgPSBhd2FpdCB0aGlzLnBlcnBsZXhpdHkuY2hhdC5jb21wbGV0aW9ucy5jcmVhdGUoe1xyXG5cdFx0XHRcdG1vZGVsOiB0aGlzLnNldHRpbmdzLnBlcnBsZXhpdHlUZXh0R2VuTW9kZWwsXHJcblx0XHRcdFx0bWVzc2FnZXM6IFtcclxuXHRcdFx0XHRcdHsgcm9sZTogXCJzeXN0ZW1cIiwgY29udGVudDogdGhpcy5zeXN0ZW1Qcm9tcHQoKSB9LFxyXG5cdFx0XHRcdFx0eyByb2xlOiBcInVzZXJcIiwgY29udGVudDogdGhpcy51c2VyUHJvbXB0KGNvbnRlbnRzKSB9LFxyXG5cdFx0XHRcdF0sXHJcblx0XHRcdH0pO1xyXG5cclxuXHRcdFx0aWYgKHJlc3BvbnNlLmNob2ljZXNbMF0uZmluaXNoX3JlYXNvbiA9PT0gXCJsZW5ndGhcIikge1xyXG5cdFx0XHRcdG5ldyBOb3RpY2UoXCJHZW5lcmF0aW9uIHRydW5jYXRlZDogVG9rZW4gbGltaXQgcmVhY2hlZFwiKTtcclxuXHRcdFx0fVxyXG5cclxuXHRcdFx0cmV0dXJuIHJlc3BvbnNlLmNob2ljZXNbMF0ubWVzc2FnZS5jb250ZW50O1xyXG5cdFx0fSBjYXRjaCAoZXJyb3IpIHtcclxuXHRcdFx0dGhyb3cgbmV3IEVycm9yKChlcnJvciBhcyBFcnJvcikubWVzc2FnZSk7XHJcblx0XHR9XHJcblx0fVxyXG5cclxuXHRwdWJsaWMgYXN5bmMgc2hvcnRPckxvbmdBbnN3ZXJTaW1pbGFyaXR5KHVzZXJBbnN3ZXI6IHN0cmluZywgYW5zd2VyOiBzdHJpbmcpOiBQcm9taXNlPG51bWJlcj4ge1xyXG5cdFx0dGhyb3cgbmV3IEVycm9yKFwiUGVycGxleGl0eSBkb2VzIG5vdCBzdXBwb3J0IGdyYWRpbmcgc2hvcnQgYW5kIGxvbmcgYW5zd2VyIHF1ZXN0aW9ucy4gUGxlYXNlIHN3aXRjaCB0byBhIHByb3ZpZGVyIHRoYXQgb2ZmZXJzIGVtYmVkZGluZyBtb2RlbHMuXCIpO1xyXG5cdH1cclxufVxyXG4iXX0=