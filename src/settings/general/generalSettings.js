import { __awaiter } from "tslib";
import { Setting } from "obsidian";
import { languages } from "./generalConfig";
const displayGeneralSettings = (containerEl, plugin) => {
    new Setting(containerEl)
        .setName("Show note path")
        .setDesc("Turn this off to only show the name of selected notes.")
        .addToggle(toggle => toggle
        .setValue(plugin.settings.showNotePath)
        .onChange((value) => __awaiter(void 0, void 0, void 0, function* () {
        plugin.settings.showNotePath = value;
        yield plugin.saveSettings();
    })));
    new Setting(containerEl)
        .setName("Show folder path")
        .setDesc("Turn this off to only show the name of selected folders.")
        .addToggle(toggle => toggle
        .setValue(plugin.settings.showFolderPath)
        .onChange((value) => __awaiter(void 0, void 0, void 0, function* () {
        plugin.settings.showFolderPath = value;
        yield plugin.saveSettings();
    })));
    new Setting(containerEl)
        .setName("Include notes in subfolders")
        .setDesc("Turn this off to only include notes in the selected folders.")
        .addToggle(toggle => toggle
        .setValue(plugin.settings.includeSubfolderNotes)
        .onChange((value) => __awaiter(void 0, void 0, void 0, function* () {
        plugin.settings.includeSubfolderNotes = value;
        yield plugin.saveSettings();
    })));
    new Setting(containerEl)
        .setName("Randomize question order")
        .setDesc("Turn this off to answer questions in their generated/saved order.")
        .addToggle(toggle => toggle
        .setValue(plugin.settings.randomizeQuestions)
        .onChange((value) => __awaiter(void 0, void 0, void 0, function* () {
        plugin.settings.randomizeQuestions = value;
        yield plugin.saveSettings();
    })));
    new Setting(containerEl)
        .setName("Language")
        .setDesc("Language questions are generated in.")
        .addDropdown(dropdown => dropdown
        .addOptions(languages)
        .setValue(plugin.settings.language)
        .onChange((value) => __awaiter(void 0, void 0, void 0, function* () {
        plugin.settings.language = value;
        yield plugin.saveSettings();
    })));
};
export default displayGeneralSettings;
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiZ2VuZXJhbFNldHRpbmdzLmpzIiwic291cmNlUm9vdCI6IiIsInNvdXJjZXMiOlsiZ2VuZXJhbFNldHRpbmdzLnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7QUFBQSxPQUFPLEVBQUUsT0FBTyxFQUFFLE1BQU0sVUFBVSxDQUFDO0FBRW5DLE9BQU8sRUFBRSxTQUFTLEVBQUUsTUFBTSxpQkFBaUIsQ0FBQztBQUU1QyxNQUFNLHNCQUFzQixHQUFHLENBQUMsV0FBd0IsRUFBRSxNQUFxQixFQUFRLEVBQUU7SUFDeEYsSUFBSSxPQUFPLENBQUMsV0FBVyxDQUFDO1NBQ3RCLE9BQU8sQ0FBQyxnQkFBZ0IsQ0FBQztTQUN6QixPQUFPLENBQUMsd0RBQXdELENBQUM7U0FDakUsU0FBUyxDQUFDLE1BQU0sQ0FBQyxFQUFFLENBQ25CLE1BQU07U0FDSixRQUFRLENBQUMsTUFBTSxDQUFDLFFBQVEsQ0FBQyxZQUFZLENBQUM7U0FDdEMsUUFBUSxDQUFDLENBQU8sS0FBSyxFQUFFLEVBQUU7UUFDekIsTUFBTSxDQUFDLFFBQVEsQ0FBQyxZQUFZLEdBQUcsS0FBSyxDQUFDO1FBQ3JDLE1BQU0sTUFBTSxDQUFDLFlBQVksRUFBRSxDQUFDO0lBQzdCLENBQUMsQ0FBQSxDQUFDLENBQ0gsQ0FBQztJQUVILElBQUksT0FBTyxDQUFDLFdBQVcsQ0FBQztTQUN0QixPQUFPLENBQUMsa0JBQWtCLENBQUM7U0FDM0IsT0FBTyxDQUFDLDBEQUEwRCxDQUFDO1NBQ25FLFNBQVMsQ0FBQyxNQUFNLENBQUMsRUFBRSxDQUNuQixNQUFNO1NBQ0osUUFBUSxDQUFDLE1BQU0sQ0FBQyxRQUFRLENBQUMsY0FBYyxDQUFDO1NBQ3hDLFFBQVEsQ0FBQyxDQUFPLEtBQUssRUFBRSxFQUFFO1FBQ3pCLE1BQU0sQ0FBQyxRQUFRLENBQUMsY0FBYyxHQUFHLEtBQUssQ0FBQztRQUN2QyxNQUFNLE1BQU0sQ0FBQyxZQUFZLEVBQUUsQ0FBQztJQUM3QixDQUFDLENBQUEsQ0FBQyxDQUNILENBQUM7SUFFSCxJQUFJLE9BQU8sQ0FBQyxXQUFXLENBQUM7U0FDdEIsT0FBTyxDQUFDLDZCQUE2QixDQUFDO1NBQ3RDLE9BQU8sQ0FBQyw4REFBOEQsQ0FBQztTQUN2RSxTQUFTLENBQUMsTUFBTSxDQUFDLEVBQUUsQ0FDbkIsTUFBTTtTQUNKLFFBQVEsQ0FBQyxNQUFNLENBQUMsUUFBUSxDQUFDLHFCQUFxQixDQUFDO1NBQy9DLFFBQVEsQ0FBQyxDQUFPLEtBQUssRUFBRSxFQUFFO1FBQ3pCLE1BQU0sQ0FBQyxRQUFRLENBQUMscUJBQXFCLEdBQUcsS0FBSyxDQUFDO1FBQzlDLE1BQU0sTUFBTSxDQUFDLFlBQVksRUFBRSxDQUFDO0lBQzdCLENBQUMsQ0FBQSxDQUFDLENBQ0gsQ0FBQztJQUVILElBQUksT0FBTyxDQUFDLFdBQVcsQ0FBQztTQUN0QixPQUFPLENBQUMsMEJBQTBCLENBQUM7U0FDbkMsT0FBTyxDQUFDLG1FQUFtRSxDQUFDO1NBQzVFLFNBQVMsQ0FBQyxNQUFNLENBQUMsRUFBRSxDQUNuQixNQUFNO1NBQ0osUUFBUSxDQUFDLE1BQU0sQ0FBQyxRQUFRLENBQUMsa0JBQWtCLENBQUM7U0FDNUMsUUFBUSxDQUFDLENBQU8sS0FBSyxFQUFFLEVBQUU7UUFDekIsTUFBTSxDQUFDLFFBQVEsQ0FBQyxrQkFBa0IsR0FBRyxLQUFLLENBQUM7UUFDM0MsTUFBTSxNQUFNLENBQUMsWUFBWSxFQUFFLENBQUM7SUFDN0IsQ0FBQyxDQUFBLENBQUMsQ0FDSCxDQUFDO0lBRUgsSUFBSSxPQUFPLENBQUMsV0FBVyxDQUFDO1NBQ3RCLE9BQU8sQ0FBQyxVQUFVLENBQUM7U0FDbkIsT0FBTyxDQUFDLHNDQUFzQyxDQUFDO1NBQy9DLFdBQVcsQ0FBQyxRQUFRLENBQUMsRUFBRSxDQUN2QixRQUFRO1NBQ04sVUFBVSxDQUFDLFNBQVMsQ0FBQztTQUNyQixRQUFRLENBQUMsTUFBTSxDQUFDLFFBQVEsQ0FBQyxRQUFRLENBQUM7U0FDbEMsUUFBUSxDQUFDLENBQU8sS0FBYSxFQUFFLEVBQUU7UUFDakMsTUFBTSxDQUFDLFFBQVEsQ0FBQyxRQUFRLEdBQUcsS0FBSyxDQUFDO1FBQ2pDLE1BQU0sTUFBTSxDQUFDLFlBQVksRUFBRSxDQUFDO0lBQzdCLENBQUMsQ0FBQSxDQUFDLENBQ0gsQ0FBQztBQUNKLENBQUMsQ0FBQztBQUVGLGVBQWUsc0JBQXNCLENBQUMiLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgeyBTZXR0aW5nIH0gZnJvbSBcIm9ic2lkaWFuXCI7XHJcbmltcG9ydCBRdWl6R2VuZXJhdG9yIGZyb20gXCIuLi8uLi9tYWluXCI7XHJcbmltcG9ydCB7IGxhbmd1YWdlcyB9IGZyb20gXCIuL2dlbmVyYWxDb25maWdcIjtcclxuXHJcbmNvbnN0IGRpc3BsYXlHZW5lcmFsU2V0dGluZ3MgPSAoY29udGFpbmVyRWw6IEhUTUxFbGVtZW50LCBwbHVnaW46IFF1aXpHZW5lcmF0b3IpOiB2b2lkID0+IHtcclxuXHRuZXcgU2V0dGluZyhjb250YWluZXJFbClcclxuXHRcdC5zZXROYW1lKFwiU2hvdyBub3RlIHBhdGhcIilcclxuXHRcdC5zZXREZXNjKFwiVHVybiB0aGlzIG9mZiB0byBvbmx5IHNob3cgdGhlIG5hbWUgb2Ygc2VsZWN0ZWQgbm90ZXMuXCIpXHJcblx0XHQuYWRkVG9nZ2xlKHRvZ2dsZSA9PlxyXG5cdFx0XHR0b2dnbGVcclxuXHRcdFx0XHQuc2V0VmFsdWUocGx1Z2luLnNldHRpbmdzLnNob3dOb3RlUGF0aClcclxuXHRcdFx0XHQub25DaGFuZ2UoYXN5bmMgKHZhbHVlKSA9PiB7XHJcblx0XHRcdFx0XHRwbHVnaW4uc2V0dGluZ3Muc2hvd05vdGVQYXRoID0gdmFsdWU7XHJcblx0XHRcdFx0XHRhd2FpdCBwbHVnaW4uc2F2ZVNldHRpbmdzKCk7XHJcblx0XHRcdFx0fSlcclxuXHRcdCk7XHJcblxyXG5cdG5ldyBTZXR0aW5nKGNvbnRhaW5lckVsKVxyXG5cdFx0LnNldE5hbWUoXCJTaG93IGZvbGRlciBwYXRoXCIpXHJcblx0XHQuc2V0RGVzYyhcIlR1cm4gdGhpcyBvZmYgdG8gb25seSBzaG93IHRoZSBuYW1lIG9mIHNlbGVjdGVkIGZvbGRlcnMuXCIpXHJcblx0XHQuYWRkVG9nZ2xlKHRvZ2dsZSA9PlxyXG5cdFx0XHR0b2dnbGVcclxuXHRcdFx0XHQuc2V0VmFsdWUocGx1Z2luLnNldHRpbmdzLnNob3dGb2xkZXJQYXRoKVxyXG5cdFx0XHRcdC5vbkNoYW5nZShhc3luYyAodmFsdWUpID0+IHtcclxuXHRcdFx0XHRcdHBsdWdpbi5zZXR0aW5ncy5zaG93Rm9sZGVyUGF0aCA9IHZhbHVlO1xyXG5cdFx0XHRcdFx0YXdhaXQgcGx1Z2luLnNhdmVTZXR0aW5ncygpO1xyXG5cdFx0XHRcdH0pXHJcblx0XHQpO1xyXG5cclxuXHRuZXcgU2V0dGluZyhjb250YWluZXJFbClcclxuXHRcdC5zZXROYW1lKFwiSW5jbHVkZSBub3RlcyBpbiBzdWJmb2xkZXJzXCIpXHJcblx0XHQuc2V0RGVzYyhcIlR1cm4gdGhpcyBvZmYgdG8gb25seSBpbmNsdWRlIG5vdGVzIGluIHRoZSBzZWxlY3RlZCBmb2xkZXJzLlwiKVxyXG5cdFx0LmFkZFRvZ2dsZSh0b2dnbGUgPT5cclxuXHRcdFx0dG9nZ2xlXHJcblx0XHRcdFx0LnNldFZhbHVlKHBsdWdpbi5zZXR0aW5ncy5pbmNsdWRlU3ViZm9sZGVyTm90ZXMpXHJcblx0XHRcdFx0Lm9uQ2hhbmdlKGFzeW5jICh2YWx1ZSkgPT4ge1xyXG5cdFx0XHRcdFx0cGx1Z2luLnNldHRpbmdzLmluY2x1ZGVTdWJmb2xkZXJOb3RlcyA9IHZhbHVlO1xyXG5cdFx0XHRcdFx0YXdhaXQgcGx1Z2luLnNhdmVTZXR0aW5ncygpO1xyXG5cdFx0XHRcdH0pXHJcblx0XHQpO1xyXG5cclxuXHRuZXcgU2V0dGluZyhjb250YWluZXJFbClcclxuXHRcdC5zZXROYW1lKFwiUmFuZG9taXplIHF1ZXN0aW9uIG9yZGVyXCIpXHJcblx0XHQuc2V0RGVzYyhcIlR1cm4gdGhpcyBvZmYgdG8gYW5zd2VyIHF1ZXN0aW9ucyBpbiB0aGVpciBnZW5lcmF0ZWQvc2F2ZWQgb3JkZXIuXCIpXHJcblx0XHQuYWRkVG9nZ2xlKHRvZ2dsZSA9PlxyXG5cdFx0XHR0b2dnbGVcclxuXHRcdFx0XHQuc2V0VmFsdWUocGx1Z2luLnNldHRpbmdzLnJhbmRvbWl6ZVF1ZXN0aW9ucylcclxuXHRcdFx0XHQub25DaGFuZ2UoYXN5bmMgKHZhbHVlKSA9PiB7XHJcblx0XHRcdFx0XHRwbHVnaW4uc2V0dGluZ3MucmFuZG9taXplUXVlc3Rpb25zID0gdmFsdWU7XHJcblx0XHRcdFx0XHRhd2FpdCBwbHVnaW4uc2F2ZVNldHRpbmdzKCk7XHJcblx0XHRcdFx0fSlcclxuXHRcdCk7XHJcblxyXG5cdG5ldyBTZXR0aW5nKGNvbnRhaW5lckVsKVxyXG5cdFx0LnNldE5hbWUoXCJMYW5ndWFnZVwiKVxyXG5cdFx0LnNldERlc2MoXCJMYW5ndWFnZSBxdWVzdGlvbnMgYXJlIGdlbmVyYXRlZCBpbi5cIilcclxuXHRcdC5hZGREcm9wZG93bihkcm9wZG93biA9PlxyXG5cdFx0XHRkcm9wZG93blxyXG5cdFx0XHRcdC5hZGRPcHRpb25zKGxhbmd1YWdlcylcclxuXHRcdFx0XHQuc2V0VmFsdWUocGx1Z2luLnNldHRpbmdzLmxhbmd1YWdlKVxyXG5cdFx0XHRcdC5vbkNoYW5nZShhc3luYyAodmFsdWU6IHN0cmluZykgPT4ge1xyXG5cdFx0XHRcdFx0cGx1Z2luLnNldHRpbmdzLmxhbmd1YWdlID0gdmFsdWU7XHJcblx0XHRcdFx0XHRhd2FpdCBwbHVnaW4uc2F2ZVNldHRpbmdzKCk7XHJcblx0XHRcdFx0fSlcclxuXHRcdCk7XHJcbn07XHJcblxyXG5leHBvcnQgZGVmYXVsdCBkaXNwbGF5R2VuZXJhbFNldHRpbmdzO1xyXG4iXX0=