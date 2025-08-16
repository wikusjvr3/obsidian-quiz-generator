import { __awaiter } from "tslib";
import { Notice, Setting } from "obsidian";
import { DEFAULT_OLLAMA_SETTINGS } from "./ollamaConfig";
import { getOllamaEmbeddingModels, getOllamaTextGenModels } from "../../../generators/ollama/ollamaModels";
const displayOllamaSettings = (containerEl, plugin, refreshSettings) => {
    new Setting(containerEl)
        .setName("Ollama API base url")
        .setDesc("Enter your Ollama API base URL here.")
        .addButton(button => button
        .setClass("clickable-icon")
        .setIcon("rotate-ccw")
        .setTooltip("Restore default")
        .onClick(() => __awaiter(void 0, void 0, void 0, function* () {
        plugin.settings.ollamaBaseURL = DEFAULT_OLLAMA_SETTINGS.ollamaBaseURL;
        yield plugin.saveSettings();
        refreshSettings();
    })))
        .addText(text => text
        .setValue(plugin.settings.ollamaBaseURL)
        .onChange((value) => __awaiter(void 0, void 0, void 0, function* () {
        plugin.settings.ollamaBaseURL = value.trim();
        yield plugin.saveSettings();
    })));
    new Setting(containerEl)
        .setName("Generation model")
        .setDesc("Model used for quiz generation.")
        .addButton(button => button
        .setClass("clickable-icon")
        .setIcon("refresh-cw")
        .setTooltip("Refresh models")
        .onClick(() => refreshSettings()))
        .addDropdown((dropdown) => __awaiter(void 0, void 0, void 0, function* () {
        const models = yield getOllamaTextGenModels(plugin.settings.ollamaBaseURL);
        const noModelsAvailable = Object.keys(models).length === 0;
        if (noModelsAvailable) {
            new Notice("No Ollama text generation models found");
        }
        dropdown
            .addOptions(models)
            .setValue(plugin.settings.ollamaTextGenModel)
            .onChange((value) => __awaiter(void 0, void 0, void 0, function* () {
            plugin.settings.ollamaTextGenModel = value;
            yield plugin.saveSettings();
        }))
            .setDisabled(noModelsAvailable);
    }));
    new Setting(containerEl)
        .setName("Embedding model")
        .setDesc("Model used for evaluating short and long answer questions.")
        .addButton(button => button
        .setClass("clickable-icon")
        .setIcon("refresh-cw")
        .setTooltip("Refresh models")
        .onClick(() => refreshSettings()))
        .addDropdown((dropdown) => __awaiter(void 0, void 0, void 0, function* () {
        const models = yield getOllamaEmbeddingModels(plugin.settings.ollamaBaseURL);
        const noModelsAvailable = Object.keys(models).length === 0;
        if (noModelsAvailable) {
            new Notice("No Ollama embedding models found");
        }
        dropdown
            .addOptions(models)
            .setValue(plugin.settings.ollamaEmbeddingModel)
            .onChange((value) => __awaiter(void 0, void 0, void 0, function* () {
            plugin.settings.ollamaEmbeddingModel = value;
            yield plugin.saveSettings();
        }))
            .setDisabled(noModelsAvailable);
    }));
};
export default displayOllamaSettings;
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoib2xsYW1hU2V0dGluZ3MuanMiLCJzb3VyY2VSb290IjoiIiwic291cmNlcyI6WyJvbGxhbWFTZXR0aW5ncy50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiO0FBQUEsT0FBTyxFQUFFLE1BQU0sRUFBRSxPQUFPLEVBQUUsTUFBTSxVQUFVLENBQUM7QUFFM0MsT0FBTyxFQUFFLHVCQUF1QixFQUFFLE1BQU0sZ0JBQWdCLENBQUM7QUFDekQsT0FBTyxFQUFFLHdCQUF3QixFQUFFLHNCQUFzQixFQUFFLE1BQU0seUNBQXlDLENBQUM7QUFFM0csTUFBTSxxQkFBcUIsR0FBRyxDQUFDLFdBQXdCLEVBQUUsTUFBcUIsRUFBRSxlQUEyQixFQUFRLEVBQUU7SUFDcEgsSUFBSSxPQUFPLENBQUMsV0FBVyxDQUFDO1NBQ3RCLE9BQU8sQ0FBQyxxQkFBcUIsQ0FBQztTQUM5QixPQUFPLENBQUMsc0NBQXNDLENBQUM7U0FDL0MsU0FBUyxDQUFDLE1BQU0sQ0FBQyxFQUFFLENBQ25CLE1BQU07U0FDSixRQUFRLENBQUMsZ0JBQWdCLENBQUM7U0FDMUIsT0FBTyxDQUFDLFlBQVksQ0FBQztTQUNyQixVQUFVLENBQUMsaUJBQWlCLENBQUM7U0FDN0IsT0FBTyxDQUFDLEdBQVMsRUFBRTtRQUNuQixNQUFNLENBQUMsUUFBUSxDQUFDLGFBQWEsR0FBRyx1QkFBdUIsQ0FBQyxhQUFhLENBQUM7UUFDdEUsTUFBTSxNQUFNLENBQUMsWUFBWSxFQUFFLENBQUM7UUFDNUIsZUFBZSxFQUFFLENBQUM7SUFDbkIsQ0FBQyxDQUFBLENBQUMsQ0FDSDtTQUNBLE9BQU8sQ0FBQyxJQUFJLENBQUMsRUFBRSxDQUNmLElBQUk7U0FDRixRQUFRLENBQUMsTUFBTSxDQUFDLFFBQVEsQ0FBQyxhQUFhLENBQUM7U0FDdkMsUUFBUSxDQUFDLENBQU8sS0FBSyxFQUFFLEVBQUU7UUFDekIsTUFBTSxDQUFDLFFBQVEsQ0FBQyxhQUFhLEdBQUcsS0FBSyxDQUFDLElBQUksRUFBRSxDQUFDO1FBQzdDLE1BQU0sTUFBTSxDQUFDLFlBQVksRUFBRSxDQUFDO0lBQzdCLENBQUMsQ0FBQSxDQUFDLENBQ0gsQ0FBQztJQUVILElBQUksT0FBTyxDQUFDLFdBQVcsQ0FBQztTQUN0QixPQUFPLENBQUMsa0JBQWtCLENBQUM7U0FDM0IsT0FBTyxDQUFDLGlDQUFpQyxDQUFDO1NBQzFDLFNBQVMsQ0FBQyxNQUFNLENBQUMsRUFBRSxDQUNuQixNQUFNO1NBQ0osUUFBUSxDQUFDLGdCQUFnQixDQUFDO1NBQzFCLE9BQU8sQ0FBQyxZQUFZLENBQUM7U0FDckIsVUFBVSxDQUFDLGdCQUFnQixDQUFDO1NBQzVCLE9BQU8sQ0FBQyxHQUFHLEVBQUUsQ0FBQyxlQUFlLEVBQUUsQ0FBQyxDQUNsQztTQUNBLFdBQVcsQ0FBQyxDQUFPLFFBQVEsRUFBRSxFQUFFO1FBQy9CLE1BQU0sTUFBTSxHQUFHLE1BQU0sc0JBQXNCLENBQUMsTUFBTSxDQUFDLFFBQVEsQ0FBQyxhQUFhLENBQUMsQ0FBQztRQUMzRSxNQUFNLGlCQUFpQixHQUFHLE1BQU0sQ0FBQyxJQUFJLENBQUMsTUFBTSxDQUFDLENBQUMsTUFBTSxLQUFLLENBQUMsQ0FBQztRQUMzRCxJQUFJLGlCQUFpQixFQUFFLENBQUM7WUFDdkIsSUFBSSxNQUFNLENBQUMsd0NBQXdDLENBQUMsQ0FBQztRQUN0RCxDQUFDO1FBQ0QsUUFBUTthQUNOLFVBQVUsQ0FBQyxNQUFNLENBQUM7YUFDbEIsUUFBUSxDQUFDLE1BQU0sQ0FBQyxRQUFRLENBQUMsa0JBQWtCLENBQUM7YUFDNUMsUUFBUSxDQUFDLENBQU8sS0FBSyxFQUFFLEVBQUU7WUFDekIsTUFBTSxDQUFDLFFBQVEsQ0FBQyxrQkFBa0IsR0FBRyxLQUFLLENBQUM7WUFDM0MsTUFBTSxNQUFNLENBQUMsWUFBWSxFQUFFLENBQUM7UUFDN0IsQ0FBQyxDQUFBLENBQUM7YUFDRCxXQUFXLENBQUMsaUJBQWlCLENBQUMsQ0FBQztJQUNsQyxDQUFDLENBQUEsQ0FBQyxDQUFDO0lBRUosSUFBSSxPQUFPLENBQUMsV0FBVyxDQUFDO1NBQ3RCLE9BQU8sQ0FBQyxpQkFBaUIsQ0FBQztTQUMxQixPQUFPLENBQUMsNERBQTRELENBQUM7U0FDckUsU0FBUyxDQUFDLE1BQU0sQ0FBQyxFQUFFLENBQ25CLE1BQU07U0FDSixRQUFRLENBQUMsZ0JBQWdCLENBQUM7U0FDMUIsT0FBTyxDQUFDLFlBQVksQ0FBQztTQUNyQixVQUFVLENBQUMsZ0JBQWdCLENBQUM7U0FDNUIsT0FBTyxDQUFDLEdBQUcsRUFBRSxDQUFDLGVBQWUsRUFBRSxDQUFDLENBQ2xDO1NBQ0EsV0FBVyxDQUFDLENBQU8sUUFBUSxFQUFFLEVBQUU7UUFDL0IsTUFBTSxNQUFNLEdBQUcsTUFBTSx3QkFBd0IsQ0FBQyxNQUFNLENBQUMsUUFBUSxDQUFDLGFBQWEsQ0FBQyxDQUFDO1FBQzdFLE1BQU0saUJBQWlCLEdBQUcsTUFBTSxDQUFDLElBQUksQ0FBQyxNQUFNLENBQUMsQ0FBQyxNQUFNLEtBQUssQ0FBQyxDQUFDO1FBQzNELElBQUksaUJBQWlCLEVBQUUsQ0FBQztZQUN2QixJQUFJLE1BQU0sQ0FBQyxrQ0FBa0MsQ0FBQyxDQUFDO1FBQ2hELENBQUM7UUFDRCxRQUFRO2FBQ04sVUFBVSxDQUFDLE1BQU0sQ0FBQzthQUNsQixRQUFRLENBQUMsTUFBTSxDQUFDLFFBQVEsQ0FBQyxvQkFBb0IsQ0FBQzthQUM5QyxRQUFRLENBQUMsQ0FBTyxLQUFLLEVBQUUsRUFBRTtZQUN6QixNQUFNLENBQUMsUUFBUSxDQUFDLG9CQUFvQixHQUFHLEtBQUssQ0FBQztZQUM3QyxNQUFNLE1BQU0sQ0FBQyxZQUFZLEVBQUUsQ0FBQztRQUM3QixDQUFDLENBQUEsQ0FBQzthQUNELFdBQVcsQ0FBQyxpQkFBaUIsQ0FBQyxDQUFDO0lBQ2xDLENBQUMsQ0FBQSxDQUFDLENBQUM7QUFDTCxDQUFDLENBQUM7QUFFRixlQUFlLHFCQUFxQixDQUFDIiwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IHsgTm90aWNlLCBTZXR0aW5nIH0gZnJvbSBcIm9ic2lkaWFuXCI7XHJcbmltcG9ydCBRdWl6R2VuZXJhdG9yIGZyb20gXCIuLi8uLi8uLi9tYWluXCI7XHJcbmltcG9ydCB7IERFRkFVTFRfT0xMQU1BX1NFVFRJTkdTIH0gZnJvbSBcIi4vb2xsYW1hQ29uZmlnXCI7XHJcbmltcG9ydCB7IGdldE9sbGFtYUVtYmVkZGluZ01vZGVscywgZ2V0T2xsYW1hVGV4dEdlbk1vZGVscyB9IGZyb20gXCIuLi8uLi8uLi9nZW5lcmF0b3JzL29sbGFtYS9vbGxhbWFNb2RlbHNcIjtcclxuXHJcbmNvbnN0IGRpc3BsYXlPbGxhbWFTZXR0aW5ncyA9IChjb250YWluZXJFbDogSFRNTEVsZW1lbnQsIHBsdWdpbjogUXVpekdlbmVyYXRvciwgcmVmcmVzaFNldHRpbmdzOiAoKSA9PiB2b2lkKTogdm9pZCA9PiB7XHJcblx0bmV3IFNldHRpbmcoY29udGFpbmVyRWwpXHJcblx0XHQuc2V0TmFtZShcIk9sbGFtYSBBUEkgYmFzZSB1cmxcIilcclxuXHRcdC5zZXREZXNjKFwiRW50ZXIgeW91ciBPbGxhbWEgQVBJIGJhc2UgVVJMIGhlcmUuXCIpXHJcblx0XHQuYWRkQnV0dG9uKGJ1dHRvbiA9PlxyXG5cdFx0XHRidXR0b25cclxuXHRcdFx0XHQuc2V0Q2xhc3MoXCJjbGlja2FibGUtaWNvblwiKVxyXG5cdFx0XHRcdC5zZXRJY29uKFwicm90YXRlLWNjd1wiKVxyXG5cdFx0XHRcdC5zZXRUb29sdGlwKFwiUmVzdG9yZSBkZWZhdWx0XCIpXHJcblx0XHRcdFx0Lm9uQ2xpY2soYXN5bmMgKCkgPT4ge1xyXG5cdFx0XHRcdFx0cGx1Z2luLnNldHRpbmdzLm9sbGFtYUJhc2VVUkwgPSBERUZBVUxUX09MTEFNQV9TRVRUSU5HUy5vbGxhbWFCYXNlVVJMO1xyXG5cdFx0XHRcdFx0YXdhaXQgcGx1Z2luLnNhdmVTZXR0aW5ncygpO1xyXG5cdFx0XHRcdFx0cmVmcmVzaFNldHRpbmdzKCk7XHJcblx0XHRcdFx0fSlcclxuXHRcdClcclxuXHRcdC5hZGRUZXh0KHRleHQgPT5cclxuXHRcdFx0dGV4dFxyXG5cdFx0XHRcdC5zZXRWYWx1ZShwbHVnaW4uc2V0dGluZ3Mub2xsYW1hQmFzZVVSTClcclxuXHRcdFx0XHQub25DaGFuZ2UoYXN5bmMgKHZhbHVlKSA9PiB7XHJcblx0XHRcdFx0XHRwbHVnaW4uc2V0dGluZ3Mub2xsYW1hQmFzZVVSTCA9IHZhbHVlLnRyaW0oKTtcclxuXHRcdFx0XHRcdGF3YWl0IHBsdWdpbi5zYXZlU2V0dGluZ3MoKTtcclxuXHRcdFx0XHR9KVxyXG5cdFx0KTtcclxuXHJcblx0bmV3IFNldHRpbmcoY29udGFpbmVyRWwpXHJcblx0XHQuc2V0TmFtZShcIkdlbmVyYXRpb24gbW9kZWxcIilcclxuXHRcdC5zZXREZXNjKFwiTW9kZWwgdXNlZCBmb3IgcXVpeiBnZW5lcmF0aW9uLlwiKVxyXG5cdFx0LmFkZEJ1dHRvbihidXR0b24gPT5cclxuXHRcdFx0YnV0dG9uXHJcblx0XHRcdFx0LnNldENsYXNzKFwiY2xpY2thYmxlLWljb25cIilcclxuXHRcdFx0XHQuc2V0SWNvbihcInJlZnJlc2gtY3dcIilcclxuXHRcdFx0XHQuc2V0VG9vbHRpcChcIlJlZnJlc2ggbW9kZWxzXCIpXHJcblx0XHRcdFx0Lm9uQ2xpY2soKCkgPT4gcmVmcmVzaFNldHRpbmdzKCkpXHJcblx0XHQpXHJcblx0XHQuYWRkRHJvcGRvd24oYXN5bmMgKGRyb3Bkb3duKSA9PiB7XHJcblx0XHRcdGNvbnN0IG1vZGVscyA9IGF3YWl0IGdldE9sbGFtYVRleHRHZW5Nb2RlbHMocGx1Z2luLnNldHRpbmdzLm9sbGFtYUJhc2VVUkwpO1xyXG5cdFx0XHRjb25zdCBub01vZGVsc0F2YWlsYWJsZSA9IE9iamVjdC5rZXlzKG1vZGVscykubGVuZ3RoID09PSAwO1xyXG5cdFx0XHRpZiAobm9Nb2RlbHNBdmFpbGFibGUpIHtcclxuXHRcdFx0XHRuZXcgTm90aWNlKFwiTm8gT2xsYW1hIHRleHQgZ2VuZXJhdGlvbiBtb2RlbHMgZm91bmRcIik7XHJcblx0XHRcdH1cclxuXHRcdFx0ZHJvcGRvd25cclxuXHRcdFx0XHQuYWRkT3B0aW9ucyhtb2RlbHMpXHJcblx0XHRcdFx0LnNldFZhbHVlKHBsdWdpbi5zZXR0aW5ncy5vbGxhbWFUZXh0R2VuTW9kZWwpXHJcblx0XHRcdFx0Lm9uQ2hhbmdlKGFzeW5jICh2YWx1ZSkgPT4ge1xyXG5cdFx0XHRcdFx0cGx1Z2luLnNldHRpbmdzLm9sbGFtYVRleHRHZW5Nb2RlbCA9IHZhbHVlO1xyXG5cdFx0XHRcdFx0YXdhaXQgcGx1Z2luLnNhdmVTZXR0aW5ncygpO1xyXG5cdFx0XHRcdH0pXHJcblx0XHRcdFx0LnNldERpc2FibGVkKG5vTW9kZWxzQXZhaWxhYmxlKTtcclxuXHRcdH0pO1xyXG5cclxuXHRuZXcgU2V0dGluZyhjb250YWluZXJFbClcclxuXHRcdC5zZXROYW1lKFwiRW1iZWRkaW5nIG1vZGVsXCIpXHJcblx0XHQuc2V0RGVzYyhcIk1vZGVsIHVzZWQgZm9yIGV2YWx1YXRpbmcgc2hvcnQgYW5kIGxvbmcgYW5zd2VyIHF1ZXN0aW9ucy5cIilcclxuXHRcdC5hZGRCdXR0b24oYnV0dG9uID0+XHJcblx0XHRcdGJ1dHRvblxyXG5cdFx0XHRcdC5zZXRDbGFzcyhcImNsaWNrYWJsZS1pY29uXCIpXHJcblx0XHRcdFx0LnNldEljb24oXCJyZWZyZXNoLWN3XCIpXHJcblx0XHRcdFx0LnNldFRvb2x0aXAoXCJSZWZyZXNoIG1vZGVsc1wiKVxyXG5cdFx0XHRcdC5vbkNsaWNrKCgpID0+IHJlZnJlc2hTZXR0aW5ncygpKVxyXG5cdFx0KVxyXG5cdFx0LmFkZERyb3Bkb3duKGFzeW5jIChkcm9wZG93bikgPT4ge1xyXG5cdFx0XHRjb25zdCBtb2RlbHMgPSBhd2FpdCBnZXRPbGxhbWFFbWJlZGRpbmdNb2RlbHMocGx1Z2luLnNldHRpbmdzLm9sbGFtYUJhc2VVUkwpO1xyXG5cdFx0XHRjb25zdCBub01vZGVsc0F2YWlsYWJsZSA9IE9iamVjdC5rZXlzKG1vZGVscykubGVuZ3RoID09PSAwO1xyXG5cdFx0XHRpZiAobm9Nb2RlbHNBdmFpbGFibGUpIHtcclxuXHRcdFx0XHRuZXcgTm90aWNlKFwiTm8gT2xsYW1hIGVtYmVkZGluZyBtb2RlbHMgZm91bmRcIik7XHJcblx0XHRcdH1cclxuXHRcdFx0ZHJvcGRvd25cclxuXHRcdFx0XHQuYWRkT3B0aW9ucyhtb2RlbHMpXHJcblx0XHRcdFx0LnNldFZhbHVlKHBsdWdpbi5zZXR0aW5ncy5vbGxhbWFFbWJlZGRpbmdNb2RlbClcclxuXHRcdFx0XHQub25DaGFuZ2UoYXN5bmMgKHZhbHVlKSA9PiB7XHJcblx0XHRcdFx0XHRwbHVnaW4uc2V0dGluZ3Mub2xsYW1hRW1iZWRkaW5nTW9kZWwgPSB2YWx1ZTtcclxuXHRcdFx0XHRcdGF3YWl0IHBsdWdpbi5zYXZlU2V0dGluZ3MoKTtcclxuXHRcdFx0XHR9KVxyXG5cdFx0XHRcdC5zZXREaXNhYmxlZChub01vZGVsc0F2YWlsYWJsZSk7XHJcblx0XHR9KTtcclxufTtcclxuXHJcbmV4cG9ydCBkZWZhdWx0IGRpc3BsYXlPbGxhbWFTZXR0aW5ncztcclxuIl19