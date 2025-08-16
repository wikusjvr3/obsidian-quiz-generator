import { __awaiter } from "tslib";
import { Notice } from "obsidian";
import { CohereClient } from "cohere-ai/Client";
import Generator from "../generator";
import { cosineSimilarity } from "../../utils/helpers";
export default class CohereGenerator extends Generator {
    constructor(settings) {
        super(settings);
        this.cohere = new CohereClient({
            token: this.settings.cohereApiKey,
            environment: this.settings.cohereBaseURL,
        });
    }
    generateQuiz(contents) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const response = yield this.cohere.chat({
                    model: this.settings.cohereTextGenModel,
                    preamble: this.systemPrompt(),
                    message: this.userPrompt(contents),
                    responseFormat: { type: "json_object" },
                });
                if (response.finishReason === "MAX_TOKENS") {
                    new Notice("Generation truncated: Token limit reached");
                }
                return response.text;
            }
            catch (error) {
                throw new Error(error.message);
            }
        });
    }
    shortOrLongAnswerSimilarity(userAnswer, answer) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const embedding = yield this.cohere.embed({
                    model: this.settings.cohereEmbeddingModel,
                    texts: [userAnswer, answer],
                    inputType: "classification",
                });
                return cosineSimilarity(embedding.embeddings[0], embedding.embeddings[1]);
            }
            catch (error) {
                throw new Error(error.message);
            }
        });
    }
}
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiY29oZXJlR2VuZXJhdG9yLmpzIiwic291cmNlUm9vdCI6IiIsInNvdXJjZXMiOlsiY29oZXJlR2VuZXJhdG9yLnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7QUFBQSxPQUFPLEVBQUUsTUFBTSxFQUFFLE1BQU0sVUFBVSxDQUFDO0FBQ2xDLE9BQU8sRUFBRSxZQUFZLEVBQUUsTUFBTSxrQkFBa0IsQ0FBQztBQUNoRCxPQUFPLFNBQVMsTUFBTSxjQUFjLENBQUM7QUFFckMsT0FBTyxFQUFFLGdCQUFnQixFQUFFLE1BQU0scUJBQXFCLENBQUM7QUFFdkQsTUFBTSxDQUFDLE9BQU8sT0FBTyxlQUFnQixTQUFRLFNBQVM7SUFHckQsWUFBWSxRQUFzQjtRQUNqQyxLQUFLLENBQUMsUUFBUSxDQUFDLENBQUM7UUFDaEIsSUFBSSxDQUFDLE1BQU0sR0FBRyxJQUFJLFlBQVksQ0FBQztZQUM5QixLQUFLLEVBQUUsSUFBSSxDQUFDLFFBQVEsQ0FBQyxZQUFZO1lBQ2pDLFdBQVcsRUFBRSxJQUFJLENBQUMsUUFBUSxDQUFDLGFBQWE7U0FDeEMsQ0FBQyxDQUFDO0lBQ0osQ0FBQztJQUVZLFlBQVksQ0FBQyxRQUFrQjs7WUFDM0MsSUFBSSxDQUFDO2dCQUNKLE1BQU0sUUFBUSxHQUFHLE1BQU0sSUFBSSxDQUFDLE1BQU0sQ0FBQyxJQUFJLENBQUM7b0JBQ3ZDLEtBQUssRUFBRSxJQUFJLENBQUMsUUFBUSxDQUFDLGtCQUFrQjtvQkFDdkMsUUFBUSxFQUFFLElBQUksQ0FBQyxZQUFZLEVBQUU7b0JBQzdCLE9BQU8sRUFBRSxJQUFJLENBQUMsVUFBVSxDQUFDLFFBQVEsQ0FBQztvQkFDbEMsY0FBYyxFQUFFLEVBQUUsSUFBSSxFQUFFLGFBQWEsRUFBRTtpQkFDdkMsQ0FBQyxDQUFDO2dCQUVILElBQUksUUFBUSxDQUFDLFlBQVksS0FBSyxZQUFZLEVBQUUsQ0FBQztvQkFDNUMsSUFBSSxNQUFNLENBQUMsMkNBQTJDLENBQUMsQ0FBQztnQkFDekQsQ0FBQztnQkFFRCxPQUFPLFFBQVEsQ0FBQyxJQUFJLENBQUM7WUFDdEIsQ0FBQztZQUFDLE9BQU8sS0FBSyxFQUFFLENBQUM7Z0JBQ2hCLE1BQU0sSUFBSSxLQUFLLENBQUUsS0FBZSxDQUFDLE9BQU8sQ0FBQyxDQUFDO1lBQzNDLENBQUM7UUFDRixDQUFDO0tBQUE7SUFFWSwyQkFBMkIsQ0FBQyxVQUFrQixFQUFFLE1BQWM7O1lBQzFFLElBQUksQ0FBQztnQkFDSixNQUFNLFNBQVMsR0FBRyxNQUFNLElBQUksQ0FBQyxNQUFNLENBQUMsS0FBSyxDQUFDO29CQUN6QyxLQUFLLEVBQUUsSUFBSSxDQUFDLFFBQVEsQ0FBQyxvQkFBb0I7b0JBQ3pDLEtBQUssRUFBRSxDQUFDLFVBQVUsRUFBRSxNQUFNLENBQUM7b0JBQzNCLFNBQVMsRUFBRSxnQkFBZ0I7aUJBQzNCLENBQUMsQ0FBQztnQkFFSCxPQUFPLGdCQUFnQixDQUFFLFNBQVMsQ0FBQyxVQUF5QixDQUFDLENBQUMsQ0FBQyxFQUFHLFNBQVMsQ0FBQyxVQUF5QixDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUM7WUFDM0csQ0FBQztZQUFDLE9BQU8sS0FBSyxFQUFFLENBQUM7Z0JBQ2hCLE1BQU0sSUFBSSxLQUFLLENBQUUsS0FBZSxDQUFDLE9BQU8sQ0FBQyxDQUFDO1lBQzNDLENBQUM7UUFDRixDQUFDO0tBQUE7Q0FDRCIsInNvdXJjZXNDb250ZW50IjpbImltcG9ydCB7IE5vdGljZSB9IGZyb20gXCJvYnNpZGlhblwiO1xyXG5pbXBvcnQgeyBDb2hlcmVDbGllbnQgfSBmcm9tIFwiY29oZXJlLWFpL0NsaWVudFwiO1xyXG5pbXBvcnQgR2VuZXJhdG9yIGZyb20gXCIuLi9nZW5lcmF0b3JcIjtcclxuaW1wb3J0IHsgUXVpelNldHRpbmdzIH0gZnJvbSBcIi4uLy4uL3NldHRpbmdzL2NvbmZpZ1wiO1xyXG5pbXBvcnQgeyBjb3NpbmVTaW1pbGFyaXR5IH0gZnJvbSBcIi4uLy4uL3V0aWxzL2hlbHBlcnNcIjtcclxuXHJcbmV4cG9ydCBkZWZhdWx0IGNsYXNzIENvaGVyZUdlbmVyYXRvciBleHRlbmRzIEdlbmVyYXRvciB7XHJcblx0cHJpdmF0ZSByZWFkb25seSBjb2hlcmU6IENvaGVyZUNsaWVudDtcclxuXHJcblx0Y29uc3RydWN0b3Ioc2V0dGluZ3M6IFF1aXpTZXR0aW5ncykge1xyXG5cdFx0c3VwZXIoc2V0dGluZ3MpO1xyXG5cdFx0dGhpcy5jb2hlcmUgPSBuZXcgQ29oZXJlQ2xpZW50KHtcclxuXHRcdFx0dG9rZW46IHRoaXMuc2V0dGluZ3MuY29oZXJlQXBpS2V5LFxyXG5cdFx0XHRlbnZpcm9ubWVudDogdGhpcy5zZXR0aW5ncy5jb2hlcmVCYXNlVVJMLFxyXG5cdFx0fSk7XHJcblx0fVxyXG5cclxuXHRwdWJsaWMgYXN5bmMgZ2VuZXJhdGVRdWl6KGNvbnRlbnRzOiBzdHJpbmdbXSk6IFByb21pc2U8c3RyaW5nPiB7XHJcblx0XHR0cnkge1xyXG5cdFx0XHRjb25zdCByZXNwb25zZSA9IGF3YWl0IHRoaXMuY29oZXJlLmNoYXQoe1xyXG5cdFx0XHRcdG1vZGVsOiB0aGlzLnNldHRpbmdzLmNvaGVyZVRleHRHZW5Nb2RlbCxcclxuXHRcdFx0XHRwcmVhbWJsZTogdGhpcy5zeXN0ZW1Qcm9tcHQoKSxcclxuXHRcdFx0XHRtZXNzYWdlOiB0aGlzLnVzZXJQcm9tcHQoY29udGVudHMpLFxyXG5cdFx0XHRcdHJlc3BvbnNlRm9ybWF0OiB7IHR5cGU6IFwianNvbl9vYmplY3RcIiB9LFxyXG5cdFx0XHR9KTtcclxuXHJcblx0XHRcdGlmIChyZXNwb25zZS5maW5pc2hSZWFzb24gPT09IFwiTUFYX1RPS0VOU1wiKSB7XHJcblx0XHRcdFx0bmV3IE5vdGljZShcIkdlbmVyYXRpb24gdHJ1bmNhdGVkOiBUb2tlbiBsaW1pdCByZWFjaGVkXCIpO1xyXG5cdFx0XHR9XHJcblxyXG5cdFx0XHRyZXR1cm4gcmVzcG9uc2UudGV4dDtcclxuXHRcdH0gY2F0Y2ggKGVycm9yKSB7XHJcblx0XHRcdHRocm93IG5ldyBFcnJvcigoZXJyb3IgYXMgRXJyb3IpLm1lc3NhZ2UpO1xyXG5cdFx0fVxyXG5cdH1cclxuXHJcblx0cHVibGljIGFzeW5jIHNob3J0T3JMb25nQW5zd2VyU2ltaWxhcml0eSh1c2VyQW5zd2VyOiBzdHJpbmcsIGFuc3dlcjogc3RyaW5nKTogUHJvbWlzZTxudW1iZXI+IHtcclxuXHRcdHRyeSB7XHJcblx0XHRcdGNvbnN0IGVtYmVkZGluZyA9IGF3YWl0IHRoaXMuY29oZXJlLmVtYmVkKHtcclxuXHRcdFx0XHRtb2RlbDogdGhpcy5zZXR0aW5ncy5jb2hlcmVFbWJlZGRpbmdNb2RlbCxcclxuXHRcdFx0XHR0ZXh0czogW3VzZXJBbnN3ZXIsIGFuc3dlcl0sXHJcblx0XHRcdFx0aW5wdXRUeXBlOiBcImNsYXNzaWZpY2F0aW9uXCIsXHJcblx0XHRcdH0pO1xyXG5cclxuXHRcdFx0cmV0dXJuIGNvc2luZVNpbWlsYXJpdHkoKGVtYmVkZGluZy5lbWJlZGRpbmdzIGFzIG51bWJlcltdW10pWzBdLCAoZW1iZWRkaW5nLmVtYmVkZGluZ3MgYXMgbnVtYmVyW11bXSlbMV0pO1xyXG5cdFx0fSBjYXRjaCAoZXJyb3IpIHtcclxuXHRcdFx0dGhyb3cgbmV3IEVycm9yKChlcnJvciBhcyBFcnJvcikubWVzc2FnZSk7XHJcblx0XHR9XHJcblx0fVxyXG59XHJcbiJdfQ==