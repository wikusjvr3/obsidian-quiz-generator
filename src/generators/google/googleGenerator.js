import { __awaiter } from "tslib";
import { GoogleGenerativeAI } from "@google/generative-ai";
import Generator from "../generator";
import { cosineSimilarity } from "../../utils/helpers";
export default class GoogleGenerator extends Generator {
    constructor(settings) {
        super(settings);
        this.google = new GoogleGenerativeAI(this.settings.googleApiKey);
    }
    generateQuiz(contents) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const model = this.google.getGenerativeModel({
                    model: this.settings.googleTextGenModel,
                    systemInstruction: this.systemPrompt(),
                    generationConfig: { responseMimeType: "application/json" },
                }, {
                    baseUrl: this.settings.googleBaseURL,
                });
                const response = yield model.generateContent(this.userPrompt(contents));
                return response.response.text();
            }
            catch (error) {
                throw new Error(error.message);
            }
        });
    }
    shortOrLongAnswerSimilarity(userAnswer, answer) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const model = this.google.getGenerativeModel({
                    model: this.settings.googleEmbeddingModel,
                }, {
                    baseUrl: this.settings.googleBaseURL,
                });
                const embedding = yield model.batchEmbedContents({
                    requests: [
                        { content: { role: "user", parts: [{ text: userAnswer }] } },
                        { content: { role: "user", parts: [{ text: answer }] } },
                    ],
                });
                return cosineSimilarity(embedding.embeddings[0].values, embedding.embeddings[1].values);
            }
            catch (error) {
                throw new Error(error.message);
            }
        });
    }
}
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiZ29vZ2xlR2VuZXJhdG9yLmpzIiwic291cmNlUm9vdCI6IiIsInNvdXJjZXMiOlsiZ29vZ2xlR2VuZXJhdG9yLnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7QUFBQSxPQUFPLEVBQUUsa0JBQWtCLEVBQUUsTUFBTSx1QkFBdUIsQ0FBQztBQUMzRCxPQUFPLFNBQVMsTUFBTSxjQUFjLENBQUM7QUFFckMsT0FBTyxFQUFFLGdCQUFnQixFQUFFLE1BQU0scUJBQXFCLENBQUM7QUFFdkQsTUFBTSxDQUFDLE9BQU8sT0FBTyxlQUFnQixTQUFRLFNBQVM7SUFHckQsWUFBWSxRQUFzQjtRQUNqQyxLQUFLLENBQUMsUUFBUSxDQUFDLENBQUM7UUFDaEIsSUFBSSxDQUFDLE1BQU0sR0FBRyxJQUFJLGtCQUFrQixDQUFDLElBQUksQ0FBQyxRQUFRLENBQUMsWUFBWSxDQUFDLENBQUM7SUFDbEUsQ0FBQztJQUVZLFlBQVksQ0FBQyxRQUFrQjs7WUFDM0MsSUFBSSxDQUFDO2dCQUNKLE1BQU0sS0FBSyxHQUFHLElBQUksQ0FBQyxNQUFNLENBQUMsa0JBQWtCLENBQzNDO29CQUNDLEtBQUssRUFBRSxJQUFJLENBQUMsUUFBUSxDQUFDLGtCQUFrQjtvQkFDdkMsaUJBQWlCLEVBQUUsSUFBSSxDQUFDLFlBQVksRUFBRTtvQkFDdEMsZ0JBQWdCLEVBQUUsRUFBRSxnQkFBZ0IsRUFBRSxrQkFBa0IsRUFBRTtpQkFDMUQsRUFDRDtvQkFDQyxPQUFPLEVBQUUsSUFBSSxDQUFDLFFBQVEsQ0FBQyxhQUFhO2lCQUNwQyxDQUNELENBQUM7Z0JBQ0YsTUFBTSxRQUFRLEdBQUcsTUFBTSxLQUFLLENBQUMsZUFBZSxDQUFDLElBQUksQ0FBQyxVQUFVLENBQUMsUUFBUSxDQUFDLENBQUMsQ0FBQztnQkFFeEUsT0FBTyxRQUFRLENBQUMsUUFBUSxDQUFDLElBQUksRUFBRSxDQUFDO1lBQ2pDLENBQUM7WUFBQyxPQUFPLEtBQUssRUFBRSxDQUFDO2dCQUNoQixNQUFNLElBQUksS0FBSyxDQUFFLEtBQWUsQ0FBQyxPQUFPLENBQUMsQ0FBQztZQUMzQyxDQUFDO1FBQ0YsQ0FBQztLQUFBO0lBRVksMkJBQTJCLENBQUMsVUFBa0IsRUFBRSxNQUFjOztZQUMxRSxJQUFJLENBQUM7Z0JBQ0osTUFBTSxLQUFLLEdBQUcsSUFBSSxDQUFDLE1BQU0sQ0FBQyxrQkFBa0IsQ0FDM0M7b0JBQ0MsS0FBSyxFQUFFLElBQUksQ0FBQyxRQUFRLENBQUMsb0JBQW9CO2lCQUN6QyxFQUNEO29CQUNDLE9BQU8sRUFBRSxJQUFJLENBQUMsUUFBUSxDQUFDLGFBQWE7aUJBQ3BDLENBQ0QsQ0FBQztnQkFDRixNQUFNLFNBQVMsR0FBRyxNQUFNLEtBQUssQ0FBQyxrQkFBa0IsQ0FBQztvQkFDaEQsUUFBUSxFQUFFO3dCQUNULEVBQUUsT0FBTyxFQUFFLEVBQUUsSUFBSSxFQUFFLE1BQU0sRUFBRSxLQUFLLEVBQUUsQ0FBQyxFQUFFLElBQUksRUFBRSxVQUFVLEVBQUUsQ0FBQyxFQUFFLEVBQUU7d0JBQzVELEVBQUUsT0FBTyxFQUFFLEVBQUUsSUFBSSxFQUFFLE1BQU0sRUFBRSxLQUFLLEVBQUUsQ0FBQyxFQUFFLElBQUksRUFBRSxNQUFNLEVBQUUsQ0FBQyxFQUFFLEVBQUU7cUJBQ3hEO2lCQUNELENBQUMsQ0FBQztnQkFFSCxPQUFPLGdCQUFnQixDQUFDLFNBQVMsQ0FBQyxVQUFVLENBQUMsQ0FBQyxDQUFDLENBQUMsTUFBTSxFQUFFLFNBQVMsQ0FBQyxVQUFVLENBQUMsQ0FBQyxDQUFDLENBQUMsTUFBTSxDQUFDLENBQUM7WUFDekYsQ0FBQztZQUFDLE9BQU8sS0FBSyxFQUFFLENBQUM7Z0JBQ2hCLE1BQU0sSUFBSSxLQUFLLENBQUUsS0FBZSxDQUFDLE9BQU8sQ0FBQyxDQUFDO1lBQzNDLENBQUM7UUFDRixDQUFDO0tBQUE7Q0FDRCIsInNvdXJjZXNDb250ZW50IjpbImltcG9ydCB7IEdvb2dsZUdlbmVyYXRpdmVBSSB9IGZyb20gXCJAZ29vZ2xlL2dlbmVyYXRpdmUtYWlcIjtcclxuaW1wb3J0IEdlbmVyYXRvciBmcm9tIFwiLi4vZ2VuZXJhdG9yXCI7XHJcbmltcG9ydCB7IFF1aXpTZXR0aW5ncyB9IGZyb20gXCIuLi8uLi9zZXR0aW5ncy9jb25maWdcIjtcclxuaW1wb3J0IHsgY29zaW5lU2ltaWxhcml0eSB9IGZyb20gXCIuLi8uLi91dGlscy9oZWxwZXJzXCI7XHJcblxyXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBHb29nbGVHZW5lcmF0b3IgZXh0ZW5kcyBHZW5lcmF0b3Ige1xyXG5cdHByaXZhdGUgcmVhZG9ubHkgZ29vZ2xlOiBHb29nbGVHZW5lcmF0aXZlQUk7XHJcblxyXG5cdGNvbnN0cnVjdG9yKHNldHRpbmdzOiBRdWl6U2V0dGluZ3MpIHtcclxuXHRcdHN1cGVyKHNldHRpbmdzKTtcclxuXHRcdHRoaXMuZ29vZ2xlID0gbmV3IEdvb2dsZUdlbmVyYXRpdmVBSSh0aGlzLnNldHRpbmdzLmdvb2dsZUFwaUtleSk7XHJcblx0fVxyXG5cclxuXHRwdWJsaWMgYXN5bmMgZ2VuZXJhdGVRdWl6KGNvbnRlbnRzOiBzdHJpbmdbXSk6IFByb21pc2U8c3RyaW5nPiB7XHJcblx0XHR0cnkge1xyXG5cdFx0XHRjb25zdCBtb2RlbCA9IHRoaXMuZ29vZ2xlLmdldEdlbmVyYXRpdmVNb2RlbChcclxuXHRcdFx0XHR7XHJcblx0XHRcdFx0XHRtb2RlbDogdGhpcy5zZXR0aW5ncy5nb29nbGVUZXh0R2VuTW9kZWwsXHJcblx0XHRcdFx0XHRzeXN0ZW1JbnN0cnVjdGlvbjogdGhpcy5zeXN0ZW1Qcm9tcHQoKSxcclxuXHRcdFx0XHRcdGdlbmVyYXRpb25Db25maWc6IHsgcmVzcG9uc2VNaW1lVHlwZTogXCJhcHBsaWNhdGlvbi9qc29uXCIgfSxcclxuXHRcdFx0XHR9LFxyXG5cdFx0XHRcdHtcclxuXHRcdFx0XHRcdGJhc2VVcmw6IHRoaXMuc2V0dGluZ3MuZ29vZ2xlQmFzZVVSTCxcclxuXHRcdFx0XHR9XHJcblx0XHRcdCk7XHJcblx0XHRcdGNvbnN0IHJlc3BvbnNlID0gYXdhaXQgbW9kZWwuZ2VuZXJhdGVDb250ZW50KHRoaXMudXNlclByb21wdChjb250ZW50cykpO1xyXG5cclxuXHRcdFx0cmV0dXJuIHJlc3BvbnNlLnJlc3BvbnNlLnRleHQoKTtcclxuXHRcdH0gY2F0Y2ggKGVycm9yKSB7XHJcblx0XHRcdHRocm93IG5ldyBFcnJvcigoZXJyb3IgYXMgRXJyb3IpLm1lc3NhZ2UpO1xyXG5cdFx0fVxyXG5cdH1cclxuXHJcblx0cHVibGljIGFzeW5jIHNob3J0T3JMb25nQW5zd2VyU2ltaWxhcml0eSh1c2VyQW5zd2VyOiBzdHJpbmcsIGFuc3dlcjogc3RyaW5nKTogUHJvbWlzZTxudW1iZXI+IHtcclxuXHRcdHRyeSB7XHJcblx0XHRcdGNvbnN0IG1vZGVsID0gdGhpcy5nb29nbGUuZ2V0R2VuZXJhdGl2ZU1vZGVsKFxyXG5cdFx0XHRcdHtcclxuXHRcdFx0XHRcdG1vZGVsOiB0aGlzLnNldHRpbmdzLmdvb2dsZUVtYmVkZGluZ01vZGVsLFxyXG5cdFx0XHRcdH0sXHJcblx0XHRcdFx0e1xyXG5cdFx0XHRcdFx0YmFzZVVybDogdGhpcy5zZXR0aW5ncy5nb29nbGVCYXNlVVJMLFxyXG5cdFx0XHRcdH1cclxuXHRcdFx0KTtcclxuXHRcdFx0Y29uc3QgZW1iZWRkaW5nID0gYXdhaXQgbW9kZWwuYmF0Y2hFbWJlZENvbnRlbnRzKHtcclxuXHRcdFx0XHRyZXF1ZXN0czogW1xyXG5cdFx0XHRcdFx0eyBjb250ZW50OiB7IHJvbGU6IFwidXNlclwiLCBwYXJ0czogW3sgdGV4dDogdXNlckFuc3dlciB9XSB9IH0sXHJcblx0XHRcdFx0XHR7IGNvbnRlbnQ6IHsgcm9sZTogXCJ1c2VyXCIsIHBhcnRzOiBbeyB0ZXh0OiBhbnN3ZXIgfV0gfSB9LFxyXG5cdFx0XHRcdF0sXHJcblx0XHRcdH0pO1xyXG5cclxuXHRcdFx0cmV0dXJuIGNvc2luZVNpbWlsYXJpdHkoZW1iZWRkaW5nLmVtYmVkZGluZ3NbMF0udmFsdWVzLCBlbWJlZGRpbmcuZW1iZWRkaW5nc1sxXS52YWx1ZXMpO1xyXG5cdFx0fSBjYXRjaCAoZXJyb3IpIHtcclxuXHRcdFx0dGhyb3cgbmV3IEVycm9yKChlcnJvciBhcyBFcnJvcikubWVzc2FnZSk7XHJcblx0XHR9XHJcblx0fVxyXG59XHJcbiJdfQ==