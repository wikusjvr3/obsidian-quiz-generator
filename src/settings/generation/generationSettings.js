import { __awaiter } from "tslib";
import { Setting } from "obsidian";
const displayGenerationSettings = (containerEl, plugin) => {
    new Setting(containerEl).setName("Generation").setHeading();
    const generationSection = containerEl.createDiv("generation-container-qg");
    new Setting(generationSection)
        .setClass("first-item-qg")
        .setName("True or false")
        .setDesc("Generate true or false questions.")
        .addToggle(toggle => toggle
        .setValue(plugin.settings.generateTrueFalse)
        .onChange((value) => __awaiter(void 0, void 0, void 0, function* () {
        plugin.settings.generateTrueFalse = value;
        yield plugin.saveSettings();
    })));
    new Setting(generationSection)
        .setName("True or false quantity")
        .setDesc("Number of questions to generate.")
        .addSlider(slider => slider
        .setValue(plugin.settings.numberOfTrueFalse)
        .setLimits(1, 20, 1)
        .onChange((value) => __awaiter(void 0, void 0, void 0, function* () {
        plugin.settings.numberOfTrueFalse = value;
        yield plugin.saveSettings();
    }))
        .setDynamicTooltip()
        .showTooltip());
    new Setting(generationSection)
        .setName("Multiple choice")
        .setDesc("Generate multiple choice questions.")
        .addToggle(toggle => toggle
        .setValue(plugin.settings.generateMultipleChoice)
        .onChange((value) => __awaiter(void 0, void 0, void 0, function* () {
        plugin.settings.generateMultipleChoice = value;
        yield plugin.saveSettings();
    })));
    new Setting(generationSection)
        .setName("Multiple choice quantity")
        .setDesc("Number of questions to generate.")
        .addSlider(slider => slider
        .setValue(plugin.settings.numberOfMultipleChoice)
        .setLimits(1, 20, 1)
        .onChange((value) => __awaiter(void 0, void 0, void 0, function* () {
        plugin.settings.numberOfMultipleChoice = value;
        yield plugin.saveSettings();
    }))
        .setDynamicTooltip()
        .showTooltip());
    new Setting(generationSection)
        .setName("Select all that apply")
        .setDesc("Generate select all that apply questions.")
        .addToggle(toggle => toggle
        .setValue(plugin.settings.generateSelectAllThatApply)
        .onChange((value) => __awaiter(void 0, void 0, void 0, function* () {
        plugin.settings.generateSelectAllThatApply = value;
        yield plugin.saveSettings();
    })));
    new Setting(generationSection)
        .setName("Select all that apply quantity")
        .setDesc("Number of questions to generate.")
        .addSlider(slider => slider
        .setValue(plugin.settings.numberOfSelectAllThatApply)
        .setLimits(1, 20, 1)
        .onChange((value) => __awaiter(void 0, void 0, void 0, function* () {
        plugin.settings.numberOfSelectAllThatApply = value;
        yield plugin.saveSettings();
    }))
        .setDynamicTooltip()
        .showTooltip());
    new Setting(generationSection)
        .setName("Fill in the blank")
        .setDesc("Generate fill in the blank questions.")
        .addToggle(toggle => toggle
        .setValue(plugin.settings.generateFillInTheBlank)
        .onChange((value) => __awaiter(void 0, void 0, void 0, function* () {
        plugin.settings.generateFillInTheBlank = value;
        yield plugin.saveSettings();
    })));
    new Setting(generationSection)
        .setName("Fill in the blank quantity")
        .setDesc("Number of questions to generate.")
        .addSlider(slider => slider
        .setValue(plugin.settings.numberOfFillInTheBlank)
        .setLimits(1, 20, 1)
        .onChange((value) => __awaiter(void 0, void 0, void 0, function* () {
        plugin.settings.numberOfFillInTheBlank = value;
        yield plugin.saveSettings();
    }))
        .setDynamicTooltip()
        .showTooltip());
    new Setting(generationSection)
        .setName("Matching")
        .setDesc("Generate matching questions.")
        .addToggle(toggle => toggle
        .setValue(plugin.settings.generateMatching)
        .onChange((value) => __awaiter(void 0, void 0, void 0, function* () {
        plugin.settings.generateMatching = value;
        yield plugin.saveSettings();
    })));
    new Setting(generationSection)
        .setName("Matching quantity")
        .setDesc("Number of questions to generate.")
        .addSlider(slider => slider
        .setValue(plugin.settings.numberOfMatching)
        .setLimits(1, 20, 1)
        .onChange((value) => __awaiter(void 0, void 0, void 0, function* () {
        plugin.settings.numberOfMatching = value;
        yield plugin.saveSettings();
    }))
        .setDynamicTooltip()
        .showTooltip());
    new Setting(generationSection)
        .setName("Short answer")
        .setDesc("Generate short answer questions.")
        .addToggle(toggle => toggle
        .setValue(plugin.settings.generateShortAnswer)
        .onChange((value) => __awaiter(void 0, void 0, void 0, function* () {
        plugin.settings.generateShortAnswer = value;
        yield plugin.saveSettings();
    })));
    new Setting(generationSection)
        .setName("Short answer quantity")
        .setDesc("Number of questions to generate.")
        .addSlider(slider => slider
        .setValue(plugin.settings.numberOfShortAnswer)
        .setLimits(1, 20, 1)
        .onChange((value) => __awaiter(void 0, void 0, void 0, function* () {
        plugin.settings.numberOfShortAnswer = value;
        yield plugin.saveSettings();
    }))
        .setDynamicTooltip()
        .showTooltip());
    new Setting(generationSection)
        .setName("Long answer")
        .setDesc("Generate long answer questions.")
        .addToggle(toggle => toggle
        .setValue(plugin.settings.generateLongAnswer)
        .onChange((value) => __awaiter(void 0, void 0, void 0, function* () {
        plugin.settings.generateLongAnswer = value;
        yield plugin.saveSettings();
    })));
    new Setting(generationSection)
        .setName("Long answer quantity")
        .setDesc("Number of questions to generate.")
        .addSlider(slider => slider
        .setValue(plugin.settings.numberOfLongAnswer)
        .setLimits(1, 20, 1)
        .onChange((value) => __awaiter(void 0, void 0, void 0, function* () {
        plugin.settings.numberOfLongAnswer = value;
        yield plugin.saveSettings();
    }))
        .setDynamicTooltip()
        .showTooltip());
};
export default displayGenerationSettings;
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiZ2VuZXJhdGlvblNldHRpbmdzLmpzIiwic291cmNlUm9vdCI6IiIsInNvdXJjZXMiOlsiZ2VuZXJhdGlvblNldHRpbmdzLnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7QUFBQSxPQUFPLEVBQUUsT0FBTyxFQUFFLE1BQU0sVUFBVSxDQUFDO0FBR25DLE1BQU0seUJBQXlCLEdBQUcsQ0FBQyxXQUF3QixFQUFFLE1BQXFCLEVBQVEsRUFBRTtJQUMzRixJQUFJLE9BQU8sQ0FBQyxXQUFXLENBQUMsQ0FBQyxPQUFPLENBQUMsWUFBWSxDQUFDLENBQUMsVUFBVSxFQUFFLENBQUM7SUFFNUQsTUFBTSxpQkFBaUIsR0FBRyxXQUFXLENBQUMsU0FBUyxDQUFDLHlCQUF5QixDQUFDLENBQUM7SUFFM0UsSUFBSSxPQUFPLENBQUMsaUJBQWlCLENBQUM7U0FDNUIsUUFBUSxDQUFDLGVBQWUsQ0FBQztTQUN6QixPQUFPLENBQUMsZUFBZSxDQUFDO1NBQ3hCLE9BQU8sQ0FBQyxtQ0FBbUMsQ0FBQztTQUM1QyxTQUFTLENBQUMsTUFBTSxDQUFDLEVBQUUsQ0FDbkIsTUFBTTtTQUNKLFFBQVEsQ0FBQyxNQUFNLENBQUMsUUFBUSxDQUFDLGlCQUFpQixDQUFDO1NBQzNDLFFBQVEsQ0FBQyxDQUFPLEtBQUssRUFBRSxFQUFFO1FBQ3pCLE1BQU0sQ0FBQyxRQUFRLENBQUMsaUJBQWlCLEdBQUcsS0FBSyxDQUFDO1FBQzFDLE1BQU0sTUFBTSxDQUFDLFlBQVksRUFBRSxDQUFDO0lBQzdCLENBQUMsQ0FBQSxDQUFDLENBQ0gsQ0FBQztJQUVILElBQUksT0FBTyxDQUFDLGlCQUFpQixDQUFDO1NBQzVCLE9BQU8sQ0FBQyx3QkFBd0IsQ0FBQztTQUNqQyxPQUFPLENBQUMsa0NBQWtDLENBQUM7U0FDM0MsU0FBUyxDQUFDLE1BQU0sQ0FBQyxFQUFFLENBQ25CLE1BQU07U0FDSixRQUFRLENBQUMsTUFBTSxDQUFDLFFBQVEsQ0FBQyxpQkFBaUIsQ0FBQztTQUMzQyxTQUFTLENBQUMsQ0FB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R0FBRyxLQUFLLENBQUM7UUFDM0MsTUFBTSxNQUFNLENBQUMsWUFBWSxFQUFFLENBQUM7SUFDN0IsQ0FBQyxDQUFBLENBQUM7U0FDRCxpQkFBaUIsRUFBRTtTQUNuQixXQUFXLEVBQUUsQ0FDZixDQUFDO0FBQ0osQ0FBQyxDQUFDO0FBRUYsZUFBZSx5QkFBeUIsQ0FBQyIsInNvdXJjZXNDb250ZW50IjpbImltcG9ydCB7IFNldHRpbmcgfSBmcm9tIFwib2JzaWRpYW5cIjtcclxuaW1wb3J0IFF1aXpHZW5lcmF0b3IgZnJvbSBcIi4uLy4uL21haW5cIjtcclxuXHJcbmNvbnN0IGRpc3BsYXlHZW5lcmF0aW9uU2V0dGluZ3MgPSAoY29udGFpbmVyRWw6IEhUTUxFbGVtZW50LCBwbHVnaW46IFF1aXpHZW5lcmF0b3IpOiB2b2lkID0+IHtcclxuXHRuZXcgU2V0dGluZyhjb250YWluZXJFbCkuc2V0TmFtZShcIkdlbmVyYXRpb25cIikuc2V0SGVhZGluZygpO1xyXG5cclxuXHRjb25zdCBnZW5lcmF0aW9uU2VjdGlvbiA9IGNvbnRhaW5lckVsLmNyZWF0ZURpdihcImdlbmVyYXRpb24tY29udGFpbmVyLXFnXCIpO1xyXG5cclxuXHRuZXcgU2V0dGluZyhnZW5lcmF0aW9uU2VjdGlvbilcclxuXHRcdC5zZXRDbGFzcyhcImZpcnN0LWl0ZW0tcWdcIilcclxuXHRcdC5zZXROYW1lKFwiVHJ1ZSBvciBmYWxzZVwiKVxyXG5cdFx0LnNldERlc2MoXCJHZW5lcmF0ZSB0cnVlIG9yIGZhbHNlIHF1ZXN0aW9ucy5cIilcclxuXHRcdC5hZGRUb2dnbGUodG9nZ2xlID0+XHJcblx0XHRcdHRvZ2dsZVxyXG5cdFx0XHRcdC5zZXRWYWx1ZShwbHVnaW4uc2V0dGluZ3MuZ2VuZXJhdGVUcnVlRmFsc2UpXHJcblx0XHRcdFx0Lm9uQ2hhbmdlKGFzeW5jICh2YWx1ZSkgPT4ge1xyXG5cdFx0XHRcdFx0cGx1Z2luLnNldHRpbmdzLmdlbmVyYXRlVHJ1ZUZhbHNlID0gdmFsdWU7XHJcblx0XHRcdFx0XHRhd2FpdCBwbHVnaW4uc2F2ZVNldHRpbmdzKCk7XHJcblx0XHRcdFx0fSlcclxuXHRcdCk7XHJcblxyXG5cdG5ldyBTZXR0aW5nKGdlbmVyYXRpb25TZWN0aW9uKVxyXG5cdFx0LnNldE5hbWUoXCJUcnVlIG9yIGZhbHNlIHF1YW50aXR5XCIpXHJcblx0XHQuc2V0RGVzYyhcIk51bWJlciBvZiBxdWVzdGlvbnMgdG8gZ2VuZXJhdGUuXCIpXHJcblx0XHQuYWRkU2xpZGVyKHNsaWRlciA9PlxyXG5cdFx0XHRzbGlkZXJcclxuXHRcdFx0XHQuc2V0VmFsdWUocGx1Z2luLnNldHRpbmdzLm51bWJlck9mVHJ1ZUZhbHNlKVxyXG5cdFx0XHRcdC5zZXRMaW1pdHMoMSwgMjAsIDEpXHJcblx0XHRcdFx0Lm9uQ2hhbmdlKGFzeW5jICh2YWx1ZSkgPT4ge1xyXG5cdFx0XHRcdFx0cGx1Z2luLnNldHRpbmdzLm51bWJlck9mVHJ1ZUZhbHNlID0gdmFsdWU7XHJcblx0XHRcdFx0XHRhd2FpdCBwbHVnaW4uc2F2ZVNldHRpbmdzKCk7XHJcblx0XHRcdFx0fSlcclxuXHRcdFx0XHQuc2V0RHluYW1pY1Rvb2x0aXAoKVxyXG5cdFx0XHRcdC5zaG93VG9vbHRpcCgpXHJcblx0XHQpO1xyXG5cclxuXHRuZXcgU2V0dGluZyhnZW5lcmF0aW9uU2VjdGlvbilcclxuXHRcdC5zZXROYW1lKFwiTXVsdGlwbGUgY2hvaWNlXCIpXHJcblx0XHQuc2V0RGVzYyhcIkdlbmVyYXRlIG11bHRpcGxlIGNob2ljZSBxdWVzdGlvbnMuXCIpXHJcblx0XHQuYWRkVG9nZ2xlKHRvZ2dsZSA9PlxyXG5cdFx0XHR0b2dnbGVcclxuXHRcdFx0XHQuc2V0VmFsdWUocGx1Z2luLnNldHRpbmdzLmdlbmVyYXRlTXVsdGlwbGVDaG9pY2UpXHJcblx0XHRcdFx0Lm9uQ2hhbmdlKGFzeW5jICh2YWx1ZSkgPT4ge1xyXG5cdFx0XHRcdFx0cGx1Z2luLnNldHRpbmdzLmdlbmVyYXRlTXVsdGlwbGVDaG9pY2UgPSB2YWx1ZTtcclxuXHRcdFx0XHRcdGF3YWl0IHBsdWdpbi5zYXZlU2V0dGluZ3MoKTtcclxuXHRcdFx0XHR9KVxyXG5cdFx0KTtcclxuXHJcblx0bmV3IFNldHRpbmcoZ2VuZXJhdGlvblNlY3Rpb24pXHJcblx0XHQuc2V0TmFtZShcIk11bHRpcGxlIGNob2ljZSBxdWFudGl0eVwiKVxyXG5cdFx0LnNldERlc2MoXCJOdW1iZXIgb2YgcXVlc3Rpb25zIHRvIGdlbmVyYXRlLlwiKVxyXG5cdFx0LmFkZFNsaWRlcihzbGlkZXIgPT5cclxuXHRcdFx0c2xpZGVyXHJcblx0XHRcdFx0LnNldFZhbHVlKHBsdWdpbi5zZXR0aW5ncy5udW1iZXJPZk11bHRpcGxlQ2hvaWNlKVxyXG5cdFx0XHRcdC5zZXRMaW1pdHMoMSwgMjAsIDEpXHJcblx0XHRcdFx0Lm9uQ2hhbmdlKGFzeW5jICh2YWx1ZSkgPT4ge1xyXG5cdFx0XHRcdFx0cGx1Z2luLnNldHRpbmdzLm51bWJlck9mTXVsdGlwbGVDaG9pY2UgPSB2YWx1ZTtcclxuXHRcdFx0XHRcdGF3YWl0IHBsdWdpbi5zYXZlU2V0dGluZ3MoKTtcclxuXHRcdFx0XHR9KVxyXG5cdFx0XHRcdC5zZXREeW5hbWljVG9vbHRpcCgpXHJcblx0XHRcdFx0LnNob3dUb29sdGlwKClcclxuXHRcdCk7XHJcblxyXG5cdG5ldyBTZXR0aW5nKGdlbmVyYXRpb25TZWN0aW9uKVxyXG5cdFx0LnNldE5hbWUoXCJTZWxlY3QgYWxsIHRoYXQgYXBwbHlcIilcclxuXHRcdC5zZXREZXNjKFwiR2VuZXJhdGUgc2VsZWN0IGFsbCB0aGF0IGFwcGx5IHF1ZXN0aW9ucy5cIilcclxuXHRcdC5hZGRUb2dnbGUodG9nZ2xlID0+XHJcblx0XHRcdHRvZ2dsZVxyXG5cdFx0XHRcdC5zZXRWYWx1ZShwbHVnaW4uc2V0dGluZ3MuZ2VuZXJhdGVTZWxlY3RBbGxUaGF0QXBwbHkpXHJcblx0XHRcdFx0Lm9uQ2hhbmdlKGFzeW5jICh2YWx1ZSkgPT4ge1xyXG5cdFx0XHRcdFx0cGx1Z2luLnNldHRpbmdzLmdlbmVyYXRlU2VsZWN0QWxsVGhhdEFwcGx5ID0gdmFsdWU7XHJcblx0XHRcdFx0XHRhd2FpdCBwbHVnaW4uc2F2ZVNldHRpbmdzKCk7XHJcblx0XHRcdFx0fSlcclxuXHRcdCk7XHJcblxyXG5cdG5ldyBTZXR0aW5nKGdlbmVyYXRpb25TZWN0aW9uKVxyXG5cdFx0LnNldE5hbWUoXCJTZWxlY3QgYWxsIHRoYXQgYXBwbHkgcXVhbnRpdHlcIilcclxuXHRcdC5zZXREZXNjKFwiTnVtYmVyIG9mIHF1ZXN0aW9ucyB0byBnZW5lcmF0ZS5cIilcclxuXHRcdC5hZGRTbGlkZXIoc2xpZGVyID0+XHJcblx0XHRcdHNsaWRlclxyXG5cdFx0XHRcdC5zZXRWYWx1ZShwbHVnaW4uc2V0dGluZ3MubnVtYmVyT2ZTZWxlY3RBbGxUaGF0QXBwbHkpXHJcblx0XHRcdFx0LnNldExpbWl0cygxLCAyMCwgMSlcclxuXHRcdFx0XHQub25DaGFuZ2UoYXN5bmMgKHZhbHVlKSA9PiB7XHJcblx0XHRcdFx0XHRwbHVnaW4uc2V0dGluZ3MubnVtYmVyT2ZTZWxlY3RBbGxUaGF0QXBwbHkgPSB2YWx1ZTtcclxuXHRcdFx0XHRcdGF3YWl0IHBsdWdpbi5zYXZlU2V0dGluZ3MoKTtcclxuXHRcdFx0XHR9KVxyXG5cdFx0XHRcdC5zZXREeW5hbWljVG9vbHRpcCgpXHJcblx0XHRcdFx0LnNob3dUb29sdGlwKClcclxuXHRcdCk7XHJcblxyXG5cdG5ldyBTZXR0aW5nKGdlbmVyYXRpb25TZWN0aW9uKVxyXG5cdFx0LnNldE5hbWUoXCJGaWxsIGluIHRoZSBibGFua1wiKVxyXG5cdFx0LnNldERlc2MoXCJHZW5lcmF0ZSBmaWxsIGluIHRoZSBibGFuayBxdWVzdGlvbnMuXCIpXHJcblx0XHQuYWRkVG9nZ2xlKHRvZ2dsZSA9PlxyXG5cdFx0XHR0b2dnbGVcclxuXHRcdFx0XHQuc2V0VmFsdWUocGx1Z2luLnNldHRpbmdzLmdlbmVyYXRlRmlsbEluVGhlQmxhbmspXHJcblx0XHRcdFx0Lm9uQ2hhbmdlKGFzeW5jICh2YWx1ZSkgPT4ge1xyXG5cdFx0XHRcdFx0cGx1Z2luLnNldHRpbmdzLmdlbmVyYXRlRmlsbEluVGhlQmxhbmsgPSB2YWx1ZTtcclxuXHRcdFx0XHRcdGF3YWl0IHBsdWdpbi5zYXZlU2V0dGluZ3MoKTtcclxuXHRcdFx0XHR9KVxyXG5cdFx0KTtcclxuXHJcblx0bmV3IFNldHRpbmcoZ2VuZXJhdGlvblNlY3Rpb24pXHJcblx0XHQuc2V0TmFtZShcIkZpbGwgaW4gdGhlIGJsYW5rIHF1YW50aXR5XCIpXHJcblx0XHQuc2V0RGVzYyhcIk51bWJlciBvZiBxdWVzdGlvbnMgdG8gZ2VuZXJhdGUuXCIpXHJcblx0XHQuYWRkU2xpZGVyKHNsaWRlciA9PlxyXG5cdFx0XHRzbGlkZXJcclxuXHRcdFx0XHQuc2V0VmFsdWUocGx1Z2luLnNldHRpbmdzLm51bWJlck9mRmlsbEluVGhlQmxhbmspXHJcblx0XHRcdFx0LnNldExpbWl0cygxLCAyMCwgMSlcclxuXHRcdFx0XHQub25DaGFuZ2UoYXN5bmMgKHZhbHVlKSA9PiB7XHJcblx0XHRcdFx0XHRwbHVnaW4uc2V0dGluZ3MubnVtYmVyT2ZGaWxsSW5UaGVCbGFuayA9IHZhbHVlO1xyXG5cdFx0XHRcdFx0YXdhaXQgcGx1Z2luLnNhdmVTZXR0aW5ncygpO1xyXG5cdFx0XHRcdH0pXHJcblx0XHRcdFx0LnNldER5bmFtaWNUb29sdGlwKClcclxuXHRcdFx0XHQuc2hvd1Rvb2x0aXAoKVxyXG5cdFx0KTtcclxuXHJcblx0bmV3IFNldHRpbmcoZ2VuZXJhdGlvblNlY3Rpb24pXHJcblx0XHQuc2V0TmFtZShcIk1hdGNoaW5nXCIpXHJcblx0XHQuc2V0RGVzYyhcIkdlbmVyYXRlIG1hdGNoaW5nIHF1ZXN0aW9ucy5cIilcclxuXHRcdC5hZGRUb2dnbGUodG9nZ2xlID0+XHJcblx0XHRcdHRvZ2dsZVxyXG5cdFx0XHRcdC5zZXRWYWx1ZShwbHVnaW4uc2V0dGluZ3MuZ2VuZXJhdGVNYXRjaGluZylcclxuXHRcdFx0XHQub25DaGFuZ2UoYXN5bmMgKHZhbHVlKSA9PiB7XHJcblx0XHRcdFx0XHRwbHVnaW4uc2V0dGluZ3MuZ2VuZXJhdGVNYXRjaGluZyA9IHZhbHVlO1xyXG5cdFx0XHRcdFx0YXdhaXQgcGx1Z2luLnNhdmVTZXR0aW5ncygpO1xyXG5cdFx0XHRcdH0pXHJcblx0XHQpO1xyXG5cclxuXHRuZXcgU2V0dGluZyhnZW5lcmF0aW9uU2VjdGlvbilcclxuXHRcdC5zZXROYW1lKFwiTWF0Y2hpbmcgcXVhbnRpdHlcIilcclxuXHRcdC5zZXREZXNjKFwiTnVtYmVyIG9mIHF1ZXN0aW9ucyB0byBnZW5lcmF0ZS5cIilcclxuXHRcdC5hZGRTbGlkZXIoc2xpZGVyID0+XHJcblx0XHRcdHNsaWRlclxyXG5cdFx0XHRcdC5zZXRWYWx1ZShwbHVnaW4uc2V0dGluZ3MubnVtYmVyT2ZNYXRjaGluZylcclxuXHRcdFx0XHQuc2V0TGltaXRzKDEsIDIwLCAxKVxyXG5cdFx0XHRcdC5vbkNoYW5nZShhc3luYyAodmFsdWUpID0+IHtcclxuXHRcdFx0XHRcdHBsdWdpbi5zZXR0aW5ncy5udW1iZXJPZk1hdGNoaW5nID0gdmFsdWU7XHJcblx0XHRcdFx0XHRhd2FpdCBwbHVnaW4uc2F2ZVNldHRpbmdzKCk7XHJcblx0XHRcdFx0fSlcclxuXHRcdFx0XHQuc2V0RHluYW1pY1Rvb2x0aXAoKVxyXG5cdFx0XHRcdC5zaG93VG9vbHRpcCgpXHJcblx0XHQpO1xyXG5cclxuXHRuZXcgU2V0dGluZyhnZW5lcmF0aW9uU2VjdGlvbilcclxuXHRcdC5zZXROYW1lKFwiU2hvcnQgYW5zd2VyXCIpXHJcblx0XHQuc2V0RGVzYyhcIkdlbmVyYXRlIHNob3J0IGFuc3dlciBxdWVzdGlvbnMuXCIpXHJcblx0XHQuYWRkVG9nZ2xlKHRvZ2dsZSA9PlxyXG5cdFx0XHR0b2dnbGVcclxuXHRcdFx0XHQuc2V0VmFsdWUocGx1Z2luLnNldHRpbmdzLmdlbmVyYXRlU2hvcnRBbnN3ZXIpXHJcblx0XHRcdFx0Lm9uQ2hhbmdlKGFzeW5jICh2YWx1ZSkgPT4ge1xyXG5cdFx0XHRcdFx0cGx1Z2luLnNldHRpbmdzLmdlbmVyYXRlU2hvcnRBbnN3ZXIgPSB2YWx1ZTtcclxuXHRcdFx0XHRcdGF3YWl0IHBsdWdpbi5zYXZlU2V0dGluZ3MoKTtcclxuXHRcdFx0XHR9KVxyXG5cdFx0KTtcclxuXHJcblx0bmV3IFNldHRpbmcoZ2VuZXJhdGlvblNlY3Rpb24pXHJcblx0XHQuc2V0TmFtZShcIlNob3J0IGFuc3dlciBxdWFudGl0eVwiKVxyXG5cdFx0LnNldERlc2MoXCJOdW1iZXIgb2YgcXVlc3Rpb25zIHRvIGdlbmVyYXRlLlwiKVxyXG5cdFx0LmFkZFNsaWRlcihzbGlkZXIgPT5cclxuXHRcdFx0c2xpZGVyXHJcblx0XHRcdFx0LnNldFZhbHVlKHBsdWdpbi5zZXR0aW5ncy5udW1iZXJPZlNob3J0QW5zd2VyKVxyXG5cdFx0XHRcdC5zZXRMaW1pdHMoMSwgMjAsIDEpXHJcblx0XHRcdFx0Lm9uQ2hhbmdlKGFzeW5jICh2YWx1ZSkgPT4ge1xyXG5cdFx0XHRcdFx0cGx1Z2luLnNldHRpbmdzLm51bWJlck9mU2hvcnRBbnN3ZXIgPSB2YWx1ZTtcclxuXHRcdFx0XHRcdGF3YWl0IHBsdWdpbi5zYXZlU2V0dGluZ3MoKTtcclxuXHRcdFx0XHR9KVxyXG5cdFx0XHRcdC5zZXREeW5hbWljVG9vbHRpcCgpXHJcblx0XHRcdFx0LnNob3dUb29sdGlwKClcclxuXHRcdCk7XHJcblxyXG5cdG5ldyBTZXR0aW5nKGdlbmVyYXRpb25TZWN0aW9uKVxyXG5cdFx0LnNldE5hbWUoXCJMb25nIGFuc3dlclwiKVxyXG5cdFx0LnNldERlc2MoXCJHZW5lcmF0ZSBsb25nIGFuc3dlciBxdWVzdGlvbnMuXCIpXHJcblx0XHQuYWRkVG9nZ2xlKHRvZ2dsZSA9PlxyXG5cdFx0XHR0b2dnbGVcclxuXHRcdFx0XHQuc2V0VmFsdWUocGx1Z2luLnNldHRpbmdzLmdlbmVyYXRlTG9uZ0Fuc3dlcilcclxuXHRcdFx0XHQub25DaGFuZ2UoYXN5bmMgKHZhbHVlKSA9PiB7XHJcblx0XHRcdFx0XHRwbHVnaW4uc2V0dGluZ3MuZ2VuZXJhdGVMb25nQW5zd2VyID0gdmFsdWU7XHJcblx0XHRcdFx0XHRhd2FpdCBwbHVnaW4uc2F2ZVNldHRpbmdzKCk7XHJcblx0XHRcdFx0fSlcclxuXHRcdCk7XHJcblxyXG5cdG5ldyBTZXR0aW5nKGdlbmVyYXRpb25TZWN0aW9uKVxyXG5cdFx0LnNldE5hbWUoXCJMb25nIGFuc3dlciBxdWFudGl0eVwiKVxyXG5cdFx0LnNldERlc2MoXCJOdW1iZXIgb2YgcXVlc3Rpb25zIHRvIGdlbmVyYXRlLlwiKVxyXG5cdFx0LmFkZFNsaWRlcihzbGlkZXIgPT5cclxuXHRcdFx0c2xpZGVyXHJcblx0XHRcdFx0LnNldFZhbHVlKHBsdWdpbi5zZXR0aW5ncy5udW1iZXJPZkxvbmdBbnN3ZXIpXHJcblx0XHRcdFx0LnNldExpbWl0cygxLCAyMCwgMSlcclxuXHRcdFx0XHQub25DaGFuZ2UoYXN5bmMgKHZhbHVlKSA9PiB7XHJcblx0XHRcdFx0XHRwbHVnaW4uc2V0dGluZ3MubnVtYmVyT2ZMb25nQW5zd2VyID0gdmFsdWU7XHJcblx0XHRcdFx0XHRhd2FpdCBwbHVnaW4uc2F2ZVNldHRpbmdzKCk7XHJcblx0XHRcdFx0fSlcclxuXHRcdFx0XHQuc2V0RHluYW1pY1Rvb2x0aXAoKVxyXG5cdFx0XHRcdC5zaG93VG9vbHRpcCgpXHJcblx0XHQpO1xyXG59O1xyXG5cclxuZXhwb3J0IGRlZmF1bHQgZGlzcGxheUdlbmVyYXRpb25TZXR0aW5ncztcclxuIl19