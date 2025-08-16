import { __awaiter } from "tslib";
import { Component, MarkdownRenderer, Modal, Scope } from "obsidian";
export default class NoteViewerModal extends Modal {
    constructor(app, note, selectorModal) {
        super(app);
        this.note = note;
        this.selectorModal = selectorModal;
        this.scope = new Scope(this.app.scope);
        this.scope.register([], "Escape", () => this.close());
        this.component = new Component();
    }
    onOpen() {
        const _super = Object.create(null, {
            onOpen: { get: () => super.onOpen }
        });
        return __awaiter(this, void 0, void 0, function* () {
            var _a;
            _super.onOpen.call(this);
            this.modalEl.addClass("modal-qg");
            this.titleEl.addClass("modal-title-qg");
            this.titleEl.setText(this.note.basename);
            this.containerEl.children[0].addClass("remove-opacity-qg");
            this.modalEl.addClass("move-right-qg");
            (_a = this.selectorModal) === null || _a === void 0 ? void 0 : _a.addClass("move-left-qg");
            yield MarkdownRenderer.render(this.app, yield this.app.vault.cachedRead(this.note), this.contentEl, "", this.component);
        });
    }
    onClose() {
        var _a;
        super.onClose();
        (_a = this.selectorModal) === null || _a === void 0 ? void 0 : _a.removeClass("move-left-qg");
    }
}
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibm90ZVZpZXdlck1vZGFsLmpzIiwic291cmNlUm9vdCI6IiIsInNvdXJjZXMiOlsibm90ZVZpZXdlck1vZGFsLnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7QUFBQSxPQUFPLEVBQU8sU0FBUyxFQUFFLGdCQUFnQixFQUFFLEtBQUssRUFBRSxLQUFLLEVBQVMsTUFBTSxVQUFVLENBQUM7QUFFakYsTUFBTSxDQUFDLE9BQU8sT0FBTyxlQUFnQixTQUFRLEtBQUs7SUFLakQsWUFBWSxHQUFRLEVBQUUsSUFBVyxFQUFFLGFBQTJCO1FBQzdELEtBQUssQ0FBQyxHQUFHLENBQUMsQ0FBQztRQUNYLElBQUksQ0FBQyxJQUFJLEdBQUcsSUFBSSxDQUFDO1FBQ2pCLElBQUksQ0FBQyxhQUFhLEdBQUcsYUFBYSxDQUFDO1FBQ25DLElBQUksQ0FBQyxLQUFLLEdBQUcsSUFBSSxLQUFLLENBQUMsSUFBSSxDQUFDLEdBQUcsQ0FBQyxLQUFLLENBQUMsQ0FBQztRQUN2QyxJQUFJLENBQUMsS0FBSyxDQUFDLFFBQVEsQ0FBQyxFQUFFLEVBQUUsUUFBUSxFQUFFLEdBQUcsRUFBRSxDQUFDLElBQUksQ0FBQyxLQUFLLEVBQUUsQ0FBQyxDQUFDO1FBQ3RELElBQUksQ0FBQyxTQUFTLEdBQUcsSUFBSSxTQUFTLEVBQUUsQ0FBQztJQUNsQyxDQUFDO0lBRVksTUFBTTs7Ozs7O1lBQ2xCLE9BQU0sTUFBTSxZQUFHO1lBQ2YsSUFBSSxDQUFDLE9BQU8sQ0FBQyxRQUFRLENBQUMsVUFBVSxDQUFDLENBQUM7WUFDbEMsSUFBSSxDQUFDLE9BQU8sQ0FBQyxRQUFRLENBQUMsZ0JBQWdCLENBQUMsQ0FBQztZQUN4QyxJQUFJLENBQUMsT0FBTyxDQUFDLE9BQU8sQ0FBQyxJQUFJLENBQUMsSUFBSSxDQUFDLFFBQVEsQ0FBQyxDQUFDO1lBRXpDLElBQUksQ0FBQyxXQUFXLENBQUMsUUFBUSxDQUFDLENBQUMsQ0FBQyxDQUFDLFFBQVEsQ0FBQyxtQkFBbUIsQ0FBQyxDQUFDO1lBQzNELElBQUksQ0FBQyxPQUFPLENBQUMsUUFBUSxDQUFDLGVBQWUsQ0FBQyxDQUFDO1lBQ3ZDLE1BQUEsSUFBSSxDQUFDLGFBQWEsMENBQUUsUUFBUSxDQUFDLGNBQWMsQ0FBQyxDQUFDO1lBRTdDLE1BQU0sZ0JBQWdCLENBQUMsTUFBTSxDQUFDLElBQUksQ0FBQyxHQUFHLEVBQUUsTUFBTSxJQUFJLENBQUMsR0FBRyxDQUFDLEtBQUssQ0FBQyxVQUFVLENBQUMsSUFBSSxDQUFDLElBQUksQ0FBQyxFQUFFLElBQUksQ0FBQyxTQUFTLEVBQUUsRUFBRSxFQUFFLElBQUksQ0FBQyxTQUFTLENBQUMsQ0FBQztRQUN6SCxDQUFDO0tBQUE7SUFFTSxPQUFPOztRQUNiLEtBQUssQ0FBQyxPQUFPLEVBQUUsQ0FBQztRQUNoQixNQUFBLElBQUksQ0FBQyxhQUFhLDBDQUFFLFdBQVcsQ0FBQyxjQUFjLENBQUMsQ0FBQztJQUNqRCxDQUFDO0NBQ0QiLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgeyBBcHAsIENvbXBvbmVudCwgTWFya2Rvd25SZW5kZXJlciwgTW9kYWwsIFNjb3BlLCBURmlsZSB9IGZyb20gXCJvYnNpZGlhblwiO1xyXG5cclxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgTm90ZVZpZXdlck1vZGFsIGV4dGVuZHMgTW9kYWwge1xyXG5cdHByaXZhdGUgcmVhZG9ubHkgbm90ZTogVEZpbGU7XHJcblx0cHJpdmF0ZSByZWFkb25seSBzZWxlY3Rvck1vZGFsOiBIVE1MRWxlbWVudCB8IHVuZGVmaW5lZDtcclxuXHRwcml2YXRlIHJlYWRvbmx5IGNvbXBvbmVudDogQ29tcG9uZW50O1xyXG5cclxuXHRjb25zdHJ1Y3RvcihhcHA6IEFwcCwgbm90ZTogVEZpbGUsIHNlbGVjdG9yTW9kYWw/OiBIVE1MRWxlbWVudCkge1xyXG5cdFx0c3VwZXIoYXBwKTtcclxuXHRcdHRoaXMubm90ZSA9IG5vdGU7XHJcblx0XHR0aGlzLnNlbGVjdG9yTW9kYWwgPSBzZWxlY3Rvck1vZGFsO1xyXG5cdFx0dGhpcy5zY29wZSA9IG5ldyBTY29wZSh0aGlzLmFwcC5zY29wZSk7XHJcblx0XHR0aGlzLnNjb3BlLnJlZ2lzdGVyKFtdLCBcIkVzY2FwZVwiLCAoKSA9PiB0aGlzLmNsb3NlKCkpO1xyXG5cdFx0dGhpcy5jb21wb25lbnQgPSBuZXcgQ29tcG9uZW50KCk7XHJcblx0fVxyXG5cclxuXHRwdWJsaWMgYXN5bmMgb25PcGVuKCk6IFByb21pc2U8dm9pZD4ge1xyXG5cdFx0c3VwZXIub25PcGVuKCk7XHJcblx0XHR0aGlzLm1vZGFsRWwuYWRkQ2xhc3MoXCJtb2RhbC1xZ1wiKTtcclxuXHRcdHRoaXMudGl0bGVFbC5hZGRDbGFzcyhcIm1vZGFsLXRpdGxlLXFnXCIpO1xyXG5cdFx0dGhpcy50aXRsZUVsLnNldFRleHQodGhpcy5ub3RlLmJhc2VuYW1lKTtcclxuXHJcblx0XHR0aGlzLmNvbnRhaW5lckVsLmNoaWxkcmVuWzBdLmFkZENsYXNzKFwicmVtb3ZlLW9wYWNpdHktcWdcIik7XHJcblx0XHR0aGlzLm1vZGFsRWwuYWRkQ2xhc3MoXCJtb3ZlLXJpZ2h0LXFnXCIpO1xyXG5cdFx0dGhpcy5zZWxlY3Rvck1vZGFsPy5hZGRDbGFzcyhcIm1vdmUtbGVmdC1xZ1wiKTtcclxuXHJcblx0XHRhd2FpdCBNYXJrZG93blJlbmRlcmVyLnJlbmRlcih0aGlzLmFwcCwgYXdhaXQgdGhpcy5hcHAudmF1bHQuY2FjaGVkUmVhZCh0aGlzLm5vdGUpLCB0aGlzLmNvbnRlbnRFbCwgXCJcIiwgdGhpcy5jb21wb25lbnQpO1xyXG5cdH1cclxuXHJcblx0cHVibGljIG9uQ2xvc2UoKTogdm9pZCB7XHJcblx0XHRzdXBlci5vbkNsb3NlKCk7XHJcblx0XHR0aGlzLnNlbGVjdG9yTW9kYWw/LnJlbW92ZUNsYXNzKFwibW92ZS1sZWZ0LXFnXCIpO1xyXG5cdH1cclxufVxyXG4iXX0=