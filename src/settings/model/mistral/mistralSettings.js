import { __awaiter } from "tslib";
import { Setting } from "obsidian";
import { mistralEmbeddingModels, mistralTextGenModels } from "../../../generators/mistral/mistralModels";
import { DEFAULT_MISTRAL_SETTINGS } from "./mistralConfig";
const displayMistralSettings = (containerEl, plugin, refreshSettings) => {
    new Setting(containerEl)
        .setName("Mistral API key")
        .setDesc("Enter your Mistral API key here.")
        .addText(text => text
        .setValue(plugin.settings.mistralApiKey)
        .onChange((value) => __awaiter(void 0, void 0, void 0, function* () {
        plugin.settings.mistralApiKey = value.trim();
        yield plugin.saveSettings();
    })).inputEl.type = "password");
    new Setting(containerEl)
        .setName("Mistral API base url")
        .setDesc("Enter your Mistral API base URL here.")
        .addButton(button => button
        .setClass("clickable-icon")
        .setIcon("rotate-ccw")
        .setTooltip("Restore default")
        .onClick(() => __awaiter(void 0, void 0, void 0, function* () {
        plugin.settings.mistralBaseURL = DEFAULT_MISTRAL_SETTINGS.mistralBaseURL;
        yield plugin.saveSettings();
        refreshSettings();
    })))
        .addText(text => text
        .setValue(plugin.settings.mistralBaseURL)
        .onChange((value) => __awaiter(void 0, void 0, void 0, function* () {
        plugin.settings.mistralBaseURL = value.trim();
        yield plugin.saveSettings();
    })));
    new Setting(containerEl)
        .setName("Generation model")
        .setDesc("Model used for quiz generation.")
        .addDropdown(dropdown => dropdown
        .addOptions(mistralTextGenModels)
        .setValue(plugin.settings.mistralTextGenModel)
        .onChange((value) => __awaiter(void 0, void 0, void 0, function* () {
        plugin.settings.mistralTextGenModel = value;
        yield plugin.saveSettings();
    })));
    new Setting(containerEl)
        .setName("Embedding model")
        .setDesc("Model used for evaluating short and long answer questions.")
        .addDropdown(dropdown => dropdown
        .addOptions(mistralEmbeddingModels)
        .setValue(plugin.settings.mistralEmbeddingModel)
        .onChange((value) => __awaiter(void 0, void 0, void 0, function* () {
        plugin.settings.mistralEmbeddingModel = value;
        yield plugin.saveSettings();
    })));
};
export default displayMistralSettings;
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibWlzdHJhbFNldHRpbmdzLmpzIiwic291cmNlUm9vdCI6IiIsInNvdXJjZXMiOlsibWlzdHJhbFNldHRpbmdzLnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7QUFBQSxPQUFPLEVBQUUsT0FBTyxFQUFFLE1BQU0sVUFBVSxDQUFDO0FBRW5DLE9BQU8sRUFBRSxzQkFBc0IsRUFBRSxvQkFBb0IsRUFBRSxNQUFNLDJDQUEyQyxDQUFDO0FBQ3pHLE9BQU8sRUFBRSx3QkFBd0IsRUFBQyxNQUFNLGlCQUFpQixDQUFDO0FBRTFELE1BQU0sc0JBQXNCLEdBQUcsQ0FBQyxXQUF3QixFQUFFLE1BQXFCLEVBQUUsZUFBMkIsRUFBUSxFQUFFO0lBQ3JILElBQUksT0FBTyxDQUFDLFdBQVcsQ0FBQztTQUN0QixPQUFPLENBQUMsaUJBQWlCLENBQUM7U0FDMUIsT0FBTyxDQUFDLGtDQUFrQyxDQUFDO1NBQzNDLE9BQU8sQ0FBQyxJQUFJLENBQUMsRUFBRSxDQUNmLElBQUk7U0FDRixRQUFRLENBQUMsTUFBTSxDQUFDLFFBQVEsQ0FBQyxhQUFhLENBQUM7U0FDdkMsUUFBUSxDQUFDLENBQU8sS0FBSyxFQUFFLEVBQUU7UUFDekIsTUFBTSxDQUFDLFFBQVEsQ0FBQyxhQUFhLEdBQUcsS0FBSyxDQUFDLElBQUksRUFBRSxDQUFDO1FBQzdDLE1BQU0sTUFBTSxDQUFDLFlBQVksRUFBRSxDQUFDO0lBQzdCLENBQUMsQ0FBQSxDQUFDLENBQUMsT0FBTyxDQUFDLElBQUksR0FBRyxVQUFVLENBQzdCLENBQUM7SUFFSCxJQUFJLE9BQU8sQ0FBQyxXQUFXLENBQUM7U0FDdEIsT0FBTyxDQUFDLHNCQUFzQixDQUFDO1NBQy9CLE9BQU8sQ0FBQyx1Q0FBdUMsQ0FBQztTQUNoRCxTQUFTLENBQUMsTUFBTSxDQUFDLEVBQUUsQ0FDbkIsTUFBTTtTQUNKLFFBQVEsQ0FBQyxnQkFBZ0IsQ0FBQztTQUMxQixPQUFPLENBQUMsWUFBWSxDQUFDO1NBQ3JCLFVBQVUsQ0FBQyxpQkFBaUIsQ0FBQztTQUM3QixPQUFPLENBQUMsR0FBUyxFQUFFO1FBQ25CLE1BQU0sQ0FBQyxRQUFRLENBQUMsY0FBYyxHQUFHLHdCQUF3QixDQUFDLGNBQWMsQ0FBQztRQUN6RSxNQUFNLE1BQU0sQ0FBQyxZQUFZLEVBQUUsQ0FBQztRQUM1QixlQUFlLEVBQUUsQ0FBQztJQUNuQixDQUFDLENBQUEsQ0FBQyxDQUNIO1NBQ0EsT0FBTyxDQUFDLElBQUksQ0FBQyxFQUFFLENBQ2YsSUFBSTtTQUNGLFFBQVEsQ0FBQyxNQUFNLENBQUMsUUFBUSxDQUFDLGNBQWMsQ0FBQztTQUN4QyxRQUFRLENBQUMsQ0FBTyxLQUFLLEVBQUUsRUFBRTtRQUN6QixNQUFNLENBQUMsUUFBUSxDQUFDLGNBQWMsR0FBRyxLQUFLLENBQUMsSUFBSSxFQUFFLENBQUM7UUFDOUMsTUFBTSxNQUFNLENBQUMsWUFBWSxFQUFFLENBQUM7SUFDN0IsQ0FBQyxDQUFBLENBQUMsQ0FDSCxDQUFDO0lBRUgsSUFBSSxPQUFPLENBQUMsV0FBVyxDQUFDO1NBQ3RCLE9BQU8sQ0FBQyxrQkFBa0IsQ0FBQztTQUMzQixPQUFPLENBQUMsaUNBQWlDLENBQUM7U0FDMUMsV0FBVyxDQUFDLFFBQVEsQ0FBQyxFQUFFLENBQ3ZCLFFBQVE7U0FDTixVQUFVLENBQUMsb0JBQW9CLENBQUM7U0FDaEMsUUFBUSxDQUFDLE1BQU0sQ0FBQyxRQUFRLENBQUMsbUJBQW1CLENBQUM7U0FDN0MsUUFBUSxDQUFDLENBQU8sS0FBSyxFQUFFLEVBQUU7UUFDekIsTUFBTSxDQUFDLFFBQVEsQ0FBQyxtQkFBbUIsR0FBRyxLQUFLLENBQUM7UUFDNUMsTUFBTSxNQUFNLENBQUMsWUFBWSxFQUFFLENBQUM7SUFDN0IsQ0FBQyxDQUFBLENBQUMsQ0FDSCxDQUFDO0lBRUgsSUFBSSxPQUFPLENBQUMsV0FBVyxDQUFDO1NBQ3RCLE9BQU8sQ0FBQyxpQkFBaUIsQ0FBQztTQUMxQixPQUFPLENBQUMsNERBQTRELENBQUM7U0FDckUsV0FBVyxDQUFDLFFBQVEsQ0FBQyxFQUFFLENBQ3ZCLFFBQVE7U0FDTixVQUFVLENBQUMsc0JBQXNCLENBQUM7U0FDbEMsUUFBUSxDQUFDLE1BQU0sQ0FBQyxRQUFRLENBQUMscUJBQXFCLENBQUM7U0FDL0MsUUFBUSxDQUFDLENBQU8sS0FBSyxFQUFFLEVBQUU7UUFDekIsTUFBTSxDQUFDLFFBQVEsQ0FBQyxxQkFBcUIsR0FBRyxLQUFLLENBQUM7UUFDOUMsTUFBTSxNQUFNLENBQUMsWUFBWSxFQUFFLENBQUM7SUFDN0IsQ0FBQyxDQUFBLENBQUMsQ0FDSCxDQUFDO0FBQ0osQ0FBQyxDQUFDO0FBRUYsZUFBZSxzQkFBc0IsQ0FBQyIsInNvdXJjZXNDb250ZW50IjpbImltcG9ydCB7IFNldHRpbmcgfSBmcm9tIFwib2JzaWRpYW5cIjtcclxuaW1wb3J0IFF1aXpHZW5lcmF0b3IgZnJvbSBcIi4uLy4uLy4uL21haW5cIjtcclxuaW1wb3J0IHsgbWlzdHJhbEVtYmVkZGluZ01vZGVscywgbWlzdHJhbFRleHRHZW5Nb2RlbHMgfSBmcm9tIFwiLi4vLi4vLi4vZ2VuZXJhdG9ycy9taXN0cmFsL21pc3RyYWxNb2RlbHNcIjtcclxuaW1wb3J0IHsgREVGQVVMVF9NSVNUUkFMX1NFVFRJTkdTfSBmcm9tIFwiLi9taXN0cmFsQ29uZmlnXCI7XHJcblxyXG5jb25zdCBkaXNwbGF5TWlzdHJhbFNldHRpbmdzID0gKGNvbnRhaW5lckVsOiBIVE1MRWxlbWVudCwgcGx1Z2luOiBRdWl6R2VuZXJhdG9yLCByZWZyZXNoU2V0dGluZ3M6ICgpID0+IHZvaWQpOiB2b2lkID0+IHtcclxuXHRuZXcgU2V0dGluZyhjb250YWluZXJFbClcclxuXHRcdC5zZXROYW1lKFwiTWlzdHJhbCBBUEkga2V5XCIpXHJcblx0XHQuc2V0RGVzYyhcIkVudGVyIHlvdXIgTWlzdHJhbCBBUEkga2V5IGhlcmUuXCIpXHJcblx0XHQuYWRkVGV4dCh0ZXh0ID0+XHJcblx0XHRcdHRleHRcclxuXHRcdFx0XHQuc2V0VmFsdWUocGx1Z2luLnNldHRpbmdzLm1pc3RyYWxBcGlLZXkpXHJcblx0XHRcdFx0Lm9uQ2hhbmdlKGFzeW5jICh2YWx1ZSkgPT4ge1xyXG5cdFx0XHRcdFx0cGx1Z2luLnNldHRpbmdzLm1pc3RyYWxBcGlLZXkgPSB2YWx1ZS50cmltKCk7XHJcblx0XHRcdFx0XHRhd2FpdCBwbHVnaW4uc2F2ZVNldHRpbmdzKCk7XHJcblx0XHRcdFx0fSkuaW5wdXRFbC50eXBlID0gXCJwYXNzd29yZFwiXHJcblx0XHQpO1xyXG5cclxuXHRuZXcgU2V0dGluZyhjb250YWluZXJFbClcclxuXHRcdC5zZXROYW1lKFwiTWlzdHJhbCBBUEkgYmFzZSB1cmxcIilcclxuXHRcdC5zZXREZXNjKFwiRW50ZXIgeW91ciBNaXN0cmFsIEFQSSBiYXNlIFVSTCBoZXJlLlwiKVxyXG5cdFx0LmFkZEJ1dHRvbihidXR0b24gPT5cclxuXHRcdFx0YnV0dG9uXHJcblx0XHRcdFx0LnNldENsYXNzKFwiY2xpY2thYmxlLWljb25cIilcclxuXHRcdFx0XHQuc2V0SWNvbihcInJvdGF0ZS1jY3dcIilcclxuXHRcdFx0XHQuc2V0VG9vbHRpcChcIlJlc3RvcmUgZGVmYXVsdFwiKVxyXG5cdFx0XHRcdC5vbkNsaWNrKGFzeW5jICgpID0+IHtcclxuXHRcdFx0XHRcdHBsdWdpbi5zZXR0aW5ncy5taXN0cmFsQmFzZVVSTCA9IERFRkFVTFRfTUlTVFJBTF9TRVRUSU5HUy5taXN0cmFsQmFzZVVSTDtcclxuXHRcdFx0XHRcdGF3YWl0IHBsdWdpbi5zYXZlU2V0dGluZ3MoKTtcclxuXHRcdFx0XHRcdHJlZnJlc2hTZXR0aW5ncygpO1xyXG5cdFx0XHRcdH0pXHJcblx0XHQpXHJcblx0XHQuYWRkVGV4dCh0ZXh0ID0+XHJcblx0XHRcdHRleHRcclxuXHRcdFx0XHQuc2V0VmFsdWUocGx1Z2luLnNldHRpbmdzLm1pc3RyYWxCYXNlVVJMKVxyXG5cdFx0XHRcdC5vbkNoYW5nZShhc3luYyAodmFsdWUpID0+IHtcclxuXHRcdFx0XHRcdHBsdWdpbi5zZXR0aW5ncy5taXN0cmFsQmFzZVVSTCA9IHZhbHVlLnRyaW0oKTtcclxuXHRcdFx0XHRcdGF3YWl0IHBsdWdpbi5zYXZlU2V0dGluZ3MoKTtcclxuXHRcdFx0XHR9KVxyXG5cdFx0KTtcclxuXHJcblx0bmV3IFNldHRpbmcoY29udGFpbmVyRWwpXHJcblx0XHQuc2V0TmFtZShcIkdlbmVyYXRpb24gbW9kZWxcIilcclxuXHRcdC5zZXREZXNjKFwiTW9kZWwgdXNlZCBmb3IgcXVpeiBnZW5lcmF0aW9uLlwiKVxyXG5cdFx0LmFkZERyb3Bkb3duKGRyb3Bkb3duID0+XHJcblx0XHRcdGRyb3Bkb3duXHJcblx0XHRcdFx0LmFkZE9wdGlvbnMobWlzdHJhbFRleHRHZW5Nb2RlbHMpXHJcblx0XHRcdFx0LnNldFZhbHVlKHBsdWdpbi5zZXR0aW5ncy5taXN0cmFsVGV4dEdlbk1vZGVsKVxyXG5cdFx0XHRcdC5vbkNoYW5nZShhc3luYyAodmFsdWUpID0+IHtcclxuXHRcdFx0XHRcdHBsdWdpbi5zZXR0aW5ncy5taXN0cmFsVGV4dEdlbk1vZGVsID0gdmFsdWU7XHJcblx0XHRcdFx0XHRhd2FpdCBwbHVnaW4uc2F2ZVNldHRpbmdzKCk7XHJcblx0XHRcdFx0fSlcclxuXHRcdCk7XHJcblxyXG5cdG5ldyBTZXR0aW5nKGNvbnRhaW5lckVsKVxyXG5cdFx0LnNldE5hbWUoXCJFbWJlZGRpbmcgbW9kZWxcIilcclxuXHRcdC5zZXREZXNjKFwiTW9kZWwgdXNlZCBmb3IgZXZhbHVhdGluZyBzaG9ydCBhbmQgbG9uZyBhbnN3ZXIgcXVlc3Rpb25zLlwiKVxyXG5cdFx0LmFkZERyb3Bkb3duKGRyb3Bkb3duID0+XHJcblx0XHRcdGRyb3Bkb3duXHJcblx0XHRcdFx0LmFkZE9wdGlvbnMobWlzdHJhbEVtYmVkZGluZ01vZGVscylcclxuXHRcdFx0XHQuc2V0VmFsdWUocGx1Z2luLnNldHRpbmdzLm1pc3RyYWxFbWJlZGRpbmdNb2RlbClcclxuXHRcdFx0XHQub25DaGFuZ2UoYXN5bmMgKHZhbHVlKSA9PiB7XHJcblx0XHRcdFx0XHRwbHVnaW4uc2V0dGluZ3MubWlzdHJhbEVtYmVkZGluZ01vZGVsID0gdmFsdWU7XHJcblx0XHRcdFx0XHRhd2FpdCBwbHVnaW4uc2F2ZVNldHRpbmdzKCk7XHJcblx0XHRcdFx0fSlcclxuXHRcdCk7XHJcbn07XHJcblxyXG5leHBvcnQgZGVmYXVsdCBkaXNwbGF5TWlzdHJhbFNldHRpbmdzO1xyXG4iXX0=