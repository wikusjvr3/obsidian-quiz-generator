import { __awaiter } from "tslib";
import { normalizePath, Setting } from "obsidian";
import FolderSuggester from "./folderSuggester";
import { saveFormats } from "./savingConfig";
const displaySavingSettings = (containerEl, plugin) => {
    new Setting(containerEl).setName("Saving").setHeading();
    new Setting(containerEl)
        .setName("Automatically save questions")
        .setDesc("Autosave all questions upon generation.")
        .addToggle(toggle => toggle
        .setValue(plugin.settings.autoSave)
        .onChange((value) => __awaiter(void 0, void 0, void 0, function* () {
        plugin.settings.autoSave = value;
        yield plugin.saveSettings();
    })));
    new Setting(containerEl)
        .setName("Save location")
        .setDesc("Enter vault path to folder where questions are saved.")
        .addSearch(search => {
        new FolderSuggester(plugin.app, search.inputEl);
        search
            .setValue(plugin.settings.savePath)
            .onChange((value) => __awaiter(void 0, void 0, void 0, function* () {
            plugin.settings.savePath = normalizePath(value.trim());
            yield plugin.saveSettings();
        }));
    });
    new Setting(containerEl)
        .setName("Save format")
        .setDesc("Format questions are saved as.")
        .addDropdown(dropdown => dropdown
        .addOptions(saveFormats)
        .setValue(plugin.settings.saveFormat)
        .onChange((value) => __awaiter(void 0, void 0, void 0, function* () {
        plugin.settings.saveFormat = value;
        yield plugin.saveSettings();
    })));
    new Setting(containerEl)
        .setName("Quiz material property")
        .setDesc("Property name for links to notes used in quiz generation. Leave empty to disable.")
        .addText(text => text
        .setValue(plugin.settings.quizMaterialProperty)
        .onChange((value) => __awaiter(void 0, void 0, void 0, function* () {
        plugin.settings.quizMaterialProperty = value.trim();
        yield plugin.saveSettings();
    })));
    new Setting(containerEl)
        .setName("Inline separator")
        .setDesc("Separator for spaced repetition inline flashcards.")
        .addText(text => text
        .setValue(plugin.settings.inlineSeparator)
        .onChange((value) => __awaiter(void 0, void 0, void 0, function* () {
        plugin.settings.inlineSeparator = value.trim();
        yield plugin.saveSettings();
    })));
    new Setting(containerEl)
        .setName("Multiline separator")
        .setDesc("Separator for spaced repetition multiline flashcards.")
        .addText(text => text
        .setValue(plugin.settings.multilineSeparator)
        .onChange((value) => __awaiter(void 0, void 0, void 0, function* () {
        plugin.settings.multilineSeparator = value.trim();
        yield plugin.saveSettings();
    })));
};
export default displaySavingSettings;
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2F2aW5nU2V0dGluZ3MuanMiLCJzb3VyY2VSb290IjoiIiwic291cmNlcyI6WyJzYXZpbmdTZXR0aW5ncy50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiO0FBQUEsT0FBTyxFQUFFLGFBQWEsRUFBRSxPQUFPLEVBQUUsTUFBTSxVQUFVLENBQUM7QUFFbEQsT0FBTyxlQUFlLE1BQU0sbUJBQW1CLENBQUM7QUFDaEQsT0FBTyxFQUFFLFdBQVcsRUFBRSxNQUFNLGdCQUFnQixDQUFDO0FBRTdDLE1BQU0scUJBQXFCLEdBQUcsQ0FBQyxXQUF3QixFQUFFLE1BQXFCLEVBQVEsRUFBRTtJQUN2RixJQUFJLE9BQU8sQ0FBQyxXQUFXLENBQUMsQ0FBQyxPQUFPLENBQUMsUUFBUSxDQUFDLENBQUMsVUFBVSxFQUFFLENBQUM7SUFFeEQsSUFBSSxPQUFPLENBQUMsV0FBVyxDQUFDO1NBQ3RCLE9BQU8sQ0FBQyw4QkFBOEIsQ0FBQztTQUN2QyxPQUFPLENBQUMseUNBQXlDLENBQUM7U0FDbEQsU0FBUyxDQUFDLE1BQU0sQ0FBQyxFQUFFLENBQ25CLE1BQU07U0FDSixRQUFRLENBQUMsTUFBTSxDQUFDLFFBQVEsQ0FBQyxRQUFRLENBQUM7U0FDbEMsUUFBUSxDQUFDLENBQU8sS0FBSyxFQUFFLEVBQUU7UUFDekIsTUFBTSxDQUFDLFFBQVEsQ0FBQyxRQUFRLEdBQUcsS0FBSyxDQUFDO1FBQ2pDLE1BQU0sTUFBTSxDQUFDLFlBQVksRUFBRSxDQUFDO0lBQzdCLENBQUMsQ0FBQSxDQUFDLENBQ0gsQ0FBQztJQUVILElBQUksT0FBTyxDQUFDLFdBQVcsQ0FBQztTQUN0QixPQUFPLENBQUMsZUFBZSxDQUFDO1NBQ3hCLE9BQU8sQ0FBQyx1REFBdUQsQ0FBQztTQUNoRSxTQUFTLENBQUMsTUFBTSxDQUFDLEVBQUU7UUFDbkIsSUFBSSxlQUFlLENBQUMsTUFBTSxDQUFDLEdBQUcsRUFBRSxNQUFNLENBQUMsT0FBTyxDQUFDLENBQUM7UUFDaEQsTUFBTTthQUNKLFFBQVEsQ0FBQyxNQUFNLENBQUMsUUFBUSxDQUFDLFFBQVEsQ0FBQzthQUNsQyxRQUFRLENBQUMsQ0FBTyxLQUFLLEVBQUUsRUFBRTtZQUN6QixNQUFNLENBQUMsUUFBUSxDQUFDLFFBQVEsR0FBRyxhQUFhLENBQUMsS0FBSyxDQUFDLElBQUksRUFBRSxDQUFDLENBQUM7WUFDdkQsTUFBTSxNQUFNLENBQUMsWUFBWSxFQUFFLENBQUM7UUFDN0IsQ0FBQyxDQUFBLENBQUMsQ0FBQTtJQUNKLENBQUMsQ0FBQyxDQUFDO0lBRUosSUFBSSxPQUFPLENBQUMsV0FBVyxDQUFDO1NBQ3RCLE9BQU8sQ0FBQyxhQUFhLENBQUM7U0FDdEIsT0FBTyxDQUFDLGdDQUFnQyxDQUFDO1NBQ3pDLFdBQVcsQ0FBQyxRQUFRLENBQUMsRUFBRSxDQUN2QixRQUFRO1NBQ04sVUFBVSxDQUFDLFdBQVcsQ0FBQztTQUN2QixRQUFRLENBQUMsTUFBTSxDQUFDLFFBQVEsQ0FBQyxVQUFVLENBQUM7U0FDcEMsUUFBUSxDQUFDLENBQU8sS0FBSyxFQUFFLEVBQUU7UUFDekIsTUFBTSxDQUFDLFFBQVEsQ0FBQyxVQUFVLEdBQUcsS0FBSyxDQUFDO1FBQ25DLE1BQU0sTUFBTSxDQUFDLFlBQVksRUFBRSxDQUFDO0lBQzdCLENBQUMsQ0FBQSxDQUFDLENBQ0gsQ0FBQztJQUVILElBQUksT0FBTyxDQUFDLFdBQVcsQ0FBQztTQUN0QixPQUFPLENBQUMsd0JBQXdCLENBQUM7U0FDakMsT0FBTyxDQUFDLG1GQUFtRixDQUFDO1NBQzVGLE9BQU8sQ0FBQyxJQUFJLENBQUMsRUFBRSxDQUNmLElBQUk7U0FDRixRQUFRLENBQUMsTUFBTSxDQUFDLFFBQVEsQ0FBQyxvQkFBb0IsQ0FBQztTQUM5QyxRQUFRLENBQUMsQ0FBTyxLQUFLLEVBQUUsRUFBRTtRQUN6QixNQUFNLENBQUMsUUFBUSxDQUFDLG9CQUFvQixHQUFHLEtBQUssQ0FBQyxJQUFJLEVBQUUsQ0FBQztRQUNwRCxNQUFNLE1BQU0sQ0FBQyxZQUFZLEVBQUUsQ0FBQztJQUM3QixDQUFDLENBQUEsQ0FBQyxDQUNILENBQUM7SUFFSCxJQUFJLE9BQU8sQ0FBQyxXQUFXLENBQUM7U0FDdEIsT0FBTyxDQUFDLGtCQUFrQixDQUFDO1NBQzNCLE9BQU8sQ0FBQyxvREFBb0QsQ0FBQztTQUM3RCxPQUFPLENBQUMsSUFBSSxDQUFDLEVBQUUsQ0FDZixJQUFJO1NBQ0YsUUFBUSxDQUFDLE1BQU0sQ0FBQyxRQUFRLENBQUMsZUFBZSxDQUFDO1NBQ3pDLFFBQVEsQ0FBQyxDQUFPLEtBQUssRUFBRSxFQUFFO1FBQ3pCLE1BQU0sQ0FBQyxRQUFRLENBQUMsZUFBZSxHQUFHLEtBQUssQ0FBQyxJQUFJLEVBQUUsQ0FBQztRQUMvQyxNQUFNLE1BQU0sQ0FBQyxZQUFZLEVBQUUsQ0FBQztJQUM3QixDQUFDLENBQUEsQ0FBQyxDQUNILENBQUM7SUFFSCxJQUFJLE9BQU8sQ0FBQyxXQUFXLENBQUM7U0FDdEIsT0FBTyxDQUFDLHFCQUFxQixDQUFDO1NBQzlCLE9BQU8sQ0FBQyx1REFBdUQsQ0FBQztTQUNoRSxPQUFPLENBQUMsSUFBSSxDQUFDLEVBQUUsQ0FDZixJQUFJO1NBQ0YsUUFBUSxDQUFDLE1BQU0sQ0FBQyxRQUFRLENBQUMsa0JBQWtCLENBQUM7U0FDNUMsUUFBUSxDQUFDLENBQU8sS0FBSyxFQUFFLEVBQUU7UUFDekIsTUFBTSxDQUFDLFFBQVEsQ0FBQyxrQkFBa0IsR0FBRyxLQUFLLENBQUMsSUFBSSxFQUFFLENBQUM7UUFDbEQsTUFBTSxNQUFNLENBQUMsWUFBWSxFQUFFLENBQUM7SUFDN0IsQ0FBQyxDQUFBLENBQUMsQ0FDSCxDQUFDO0FBQ0osQ0FBQyxDQUFDO0FBRUYsZUFBZSxxQkFBcUIsQ0FBQyIsInNvdXJjZXNDb250ZW50IjpbImltcG9ydCB7IG5vcm1hbGl6ZVBhdGgsIFNldHRpbmcgfSBmcm9tIFwib2JzaWRpYW5cIjtcclxuaW1wb3J0IFF1aXpHZW5lcmF0b3IgZnJvbSBcIi4uLy4uL21haW5cIjtcclxuaW1wb3J0IEZvbGRlclN1Z2dlc3RlciBmcm9tIFwiLi9mb2xkZXJTdWdnZXN0ZXJcIjtcclxuaW1wb3J0IHsgc2F2ZUZvcm1hdHMgfSBmcm9tIFwiLi9zYXZpbmdDb25maWdcIjtcclxuXHJcbmNvbnN0IGRpc3BsYXlTYXZpbmdTZXR0aW5ncyA9IChjb250YWluZXJFbDogSFRNTEVsZW1lbnQsIHBsdWdpbjogUXVpekdlbmVyYXRvcik6IHZvaWQgPT4ge1xyXG5cdG5ldyBTZXR0aW5nKGNvbnRhaW5lckVsKS5zZXROYW1lKFwiU2F2aW5nXCIpLnNldEhlYWRpbmcoKTtcclxuXHJcblx0bmV3IFNldHRpbmcoY29udGFpbmVyRWwpXHJcblx0XHQuc2V0TmFtZShcIkF1dG9tYXRpY2FsbHkgc2F2ZSBxdWVzdGlvbnNcIilcclxuXHRcdC5zZXREZXNjKFwiQXV0b3NhdmUgYWxsIHF1ZXN0aW9ucyB1cG9uIGdlbmVyYXRpb24uXCIpXHJcblx0XHQuYWRkVG9nZ2xlKHRvZ2dsZSA9PlxyXG5cdFx0XHR0b2dnbGVcclxuXHRcdFx0XHQuc2V0VmFsdWUocGx1Z2luLnNldHRpbmdzLmF1dG9TYXZlKVxyXG5cdFx0XHRcdC5vbkNoYW5nZShhc3luYyAodmFsdWUpID0+IHtcclxuXHRcdFx0XHRcdHBsdWdpbi5zZXR0aW5ncy5hdXRvU2F2ZSA9IHZhbHVlO1xyXG5cdFx0XHRcdFx0YXdhaXQgcGx1Z2luLnNhdmVTZXR0aW5ncygpO1xyXG5cdFx0XHRcdH0pXHJcblx0XHQpO1xyXG5cclxuXHRuZXcgU2V0dGluZyhjb250YWluZXJFbClcclxuXHRcdC5zZXROYW1lKFwiU2F2ZSBsb2NhdGlvblwiKVxyXG5cdFx0LnNldERlc2MoXCJFbnRlciB2YXVsdCBwYXRoIHRvIGZvbGRlciB3aGVyZSBxdWVzdGlvbnMgYXJlIHNhdmVkLlwiKVxyXG5cdFx0LmFkZFNlYXJjaChzZWFyY2ggPT4ge1xyXG5cdFx0XHRuZXcgRm9sZGVyU3VnZ2VzdGVyKHBsdWdpbi5hcHAsIHNlYXJjaC5pbnB1dEVsKTtcclxuXHRcdFx0c2VhcmNoXHJcblx0XHRcdFx0LnNldFZhbHVlKHBsdWdpbi5zZXR0aW5ncy5zYXZlUGF0aClcclxuXHRcdFx0XHQub25DaGFuZ2UoYXN5bmMgKHZhbHVlKSA9PiB7XHJcblx0XHRcdFx0XHRwbHVnaW4uc2V0dGluZ3Muc2F2ZVBhdGggPSBub3JtYWxpemVQYXRoKHZhbHVlLnRyaW0oKSk7XHJcblx0XHRcdFx0XHRhd2FpdCBwbHVnaW4uc2F2ZVNldHRpbmdzKCk7XHJcblx0XHRcdFx0fSlcclxuXHRcdH0pO1xyXG5cclxuXHRuZXcgU2V0dGluZyhjb250YWluZXJFbClcclxuXHRcdC5zZXROYW1lKFwiU2F2ZSBmb3JtYXRcIilcclxuXHRcdC5zZXREZXNjKFwiRm9ybWF0IHF1ZXN0aW9ucyBhcmUgc2F2ZWQgYXMuXCIpXHJcblx0XHQuYWRkRHJvcGRvd24oZHJvcGRvd24gPT5cclxuXHRcdFx0ZHJvcGRvd25cclxuXHRcdFx0XHQuYWRkT3B0aW9ucyhzYXZlRm9ybWF0cylcclxuXHRcdFx0XHQuc2V0VmFsdWUocGx1Z2luLnNldHRpbmdzLnNhdmVGb3JtYXQpXHJcblx0XHRcdFx0Lm9uQ2hhbmdlKGFzeW5jICh2YWx1ZSkgPT4ge1xyXG5cdFx0XHRcdFx0cGx1Z2luLnNldHRpbmdzLnNhdmVGb3JtYXQgPSB2YWx1ZTtcclxuXHRcdFx0XHRcdGF3YWl0IHBsdWdpbi5zYXZlU2V0dGluZ3MoKTtcclxuXHRcdFx0XHR9KVxyXG5cdFx0KTtcclxuXHJcblx0bmV3IFNldHRpbmcoY29udGFpbmVyRWwpXHJcblx0XHQuc2V0TmFtZShcIlF1aXogbWF0ZXJpYWwgcHJvcGVydHlcIilcclxuXHRcdC5zZXREZXNjKFwiUHJvcGVydHkgbmFtZSBmb3IgbGlua3MgdG8gbm90ZXMgdXNlZCBpbiBxdWl6IGdlbmVyYXRpb24uIExlYXZlIGVtcHR5IHRvIGRpc2FibGUuXCIpXHJcblx0XHQuYWRkVGV4dCh0ZXh0ID0+XHJcblx0XHRcdHRleHRcclxuXHRcdFx0XHQuc2V0VmFsdWUocGx1Z2luLnNldHRpbmdzLnF1aXpNYXRlcmlhbFByb3BlcnR5KVxyXG5cdFx0XHRcdC5vbkNoYW5nZShhc3luYyAodmFsdWUpID0+IHtcclxuXHRcdFx0XHRcdHBsdWdpbi5zZXR0aW5ncy5xdWl6TWF0ZXJpYWxQcm9wZXJ0eSA9IHZhbHVlLnRyaW0oKTtcclxuXHRcdFx0XHRcdGF3YWl0IHBsdWdpbi5zYXZlU2V0dGluZ3MoKTtcclxuXHRcdFx0XHR9KVxyXG5cdFx0KTtcclxuXHJcblx0bmV3IFNldHRpbmcoY29udGFpbmVyRWwpXHJcblx0XHQuc2V0TmFtZShcIklubGluZSBzZXBhcmF0b3JcIilcclxuXHRcdC5zZXREZXNjKFwiU2VwYXJhdG9yIGZvciBzcGFjZWQgcmVwZXRpdGlvbiBpbmxpbmUgZmxhc2hjYXJkcy5cIilcclxuXHRcdC5hZGRUZXh0KHRleHQgPT5cclxuXHRcdFx0dGV4dFxyXG5cdFx0XHRcdC5zZXRWYWx1ZShwbHVnaW4uc2V0dGluZ3MuaW5saW5lU2VwYXJhdG9yKVxyXG5cdFx0XHRcdC5vbkNoYW5nZShhc3luYyAodmFsdWUpID0+IHtcclxuXHRcdFx0XHRcdHBsdWdpbi5zZXR0aW5ncy5pbmxpbmVTZXBhcmF0b3IgPSB2YWx1ZS50cmltKCk7XHJcblx0XHRcdFx0XHRhd2FpdCBwbHVnaW4uc2F2ZVNldHRpbmdzKCk7XHJcblx0XHRcdFx0fSlcclxuXHRcdCk7XHJcblxyXG5cdG5ldyBTZXR0aW5nKGNvbnRhaW5lckVsKVxyXG5cdFx0LnNldE5hbWUoXCJNdWx0aWxpbmUgc2VwYXJhdG9yXCIpXHJcblx0XHQuc2V0RGVzYyhcIlNlcGFyYXRvciBmb3Igc3BhY2VkIHJlcGV0aXRpb24gbXVsdGlsaW5lIGZsYXNoY2FyZHMuXCIpXHJcblx0XHQuYWRkVGV4dCh0ZXh0ID0+XHJcblx0XHRcdHRleHRcclxuXHRcdFx0XHQuc2V0VmFsdWUocGx1Z2luLnNldHRpbmdzLm11bHRpbGluZVNlcGFyYXRvcilcclxuXHRcdFx0XHQub25DaGFuZ2UoYXN5bmMgKHZhbHVlKSA9PiB7XHJcblx0XHRcdFx0XHRwbHVnaW4uc2V0dGluZ3MubXVsdGlsaW5lU2VwYXJhdG9yID0gdmFsdWUudHJpbSgpO1xyXG5cdFx0XHRcdFx0YXdhaXQgcGx1Z2luLnNhdmVTZXR0aW5ncygpO1xyXG5cdFx0XHRcdH0pXHJcblx0XHQpO1xyXG59O1xyXG5cclxuZXhwb3J0IGRlZmF1bHQgZGlzcGxheVNhdmluZ1NldHRpbmdzO1xyXG4iXX0=