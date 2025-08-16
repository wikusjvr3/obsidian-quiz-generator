import { __awaiter } from "tslib";
import { Notice, TFile } from "obsidian";
import QuizModalLogic from "../ui/quiz/quizModalLogic";
export default class QuizReviewer {
    constructor(app, settings) {
        this.quiz = [];
        this.app = app;
        this.settings = settings;
    }
    openQuiz(file) {
        return __awaiter(this, void 0, void 0, function* () {
            if (!(file instanceof TFile)) {
                new Notice("No active file");
                return;
            }
            const fileContents = yield this.app.vault.cachedRead(file);
            this.calloutParser(fileContents);
            this.spacedRepetitionParser(fileContents);
            if (this.quiz.length > 0) {
                yield new QuizModalLogic(this.app, this.settings, this.quiz, []).renderQuiz();
            }
            else {
                new Notice("No questions in this note");
            }
        });
    }
    calloutParser(fileContents) {
        const questionCallout = />\s*\[!question][+-]?\s*(.+)\s*/;
        const answerCallout = />\s*>\s*\[!success].*\s*/;
        const choices = this.generateCalloutChoicesRegex();
        const choicesAnswer = this.generateCalloutChoicesAnswerRegex();
        const multipleChoiceSelectAllThatApplyRegex = new RegExp(questionCallout.source +
            choices.source +
            answerCallout.source +
            choicesAnswer.source, "gi");
        this.matchMultipleChoiceSelectAllThatApply(fileContents, multipleChoiceSelectAllThatApplyRegex);
        const groupCallout = />\s*>\s*\[!example].*\s*/;
        const groupAChoices = choices.source.substring(0, choices.source.length / 2).replace(/>/g, ">\\s*>");
        const groupBChoices = choices.source.substring(choices.source.length / 2).replace(/>/g, ">\\s*>");
        const nestedCalloutSeparator = />\s*/;
        const matchingAnswer = this.generateCalloutMatchingAnswerRegex();
        const matchingRegex = new RegExp(questionCallout.source +
            groupCallout.source +
            groupAChoices +
            nestedCalloutSeparator.source +
            groupCallout.source +
            groupBChoices +
            nestedCalloutSeparator.source +
            answerCallout.source +
            matchingAnswer.source, "gi");
        this.matchMatching(fileContents, matchingRegex);
        const trueFalseFillInTheBlankShortOrLongAnswer = />\s*>\s*(.+)/;
        const trueFalseFillInTheBlankShortOrLongAnswerRegex = new RegExp(questionCallout.source +
            answerCallout.source +
            trueFalseFillInTheBlankShortOrLongAnswer.source, "gi");
        this.matchTrueFalseFillInTheBlankShortOrLongAnswer(fileContents, trueFalseFillInTheBlankShortOrLongAnswerRegex);
    }
    spacedRepetitionParser(fileContents) {
        const inlineSeparator = this.escapeSpecialCharacters(this.settings.inlineSeparator);
        const multilineSeparator = this.escapeSpecialCharacters(this.settings.multilineSeparator);
        const choices = this.generateSpacedRepetitionChoicesRegex();
        const choicesAnswer = this.generateSpacedRepetitionChoicesAnswerRegex();
        const multipleChoiceSelectAllThatApply = /[*_]{0,3}(?:multiple\s*choice|select\s*all\s*that\s*apply):[*_]{0,3}\s*(.+)\s*/;
        const multipleChoiceRegex = new RegExp(multipleChoiceSelectAllThatApply.source +
            choices.source +
            multilineSeparator.source +
            "\\s*" +
            choicesAnswer.source, "gi");
        this.matchMultipleChoiceSelectAllThatApply(fileContents, multipleChoiceRegex);
        const matching = /[*_]{0,3}matching:[*_]{0,3}\s*(.+)\s*/;
        const groupHeader = /.+\s*/;
        const groupAChoices = choices.source.substring(0, choices.source.length / 2);
        const groupBChoices = choices.source.substring(choices.source.length / 2);
        const matchingAnswer = this.generateSpacedRepetitionMatchingAnswerRegex();
        const matchingRegex = new RegExp(matching.source +
            groupHeader.source +
            groupAChoices +
            groupHeader.source +
            groupBChoices +
            multilineSeparator.source +
            "\\s*" +
            matchingAnswer.source, "gi");
        this.matchMatching(fileContents, matchingRegex);
        const trueFalseFillInTheBlankShortOrLong = /[*_]{0,3}(?:true\s*or\s*false|fill\s*in\s*the\s*blank|(?:short|long)\s*answer):[*_]{0,3}\s*(.+)\s*/;
        const trueFalseFillInTheBlankShortOrLongAnswer = /\s*(.+)/;
        const trueFalseFillInTheBlankShortOrLongRegex = new RegExp(trueFalseFillInTheBlankShortOrLong.source +
            inlineSeparator.source +
            trueFalseFillInTheBlankShortOrLongAnswer.source, "gi");
        this.matchTrueFalseFillInTheBlankShortOrLongAnswer(fileContents, trueFalseFillInTheBlankShortOrLongRegex);
    }
    generateCalloutChoicesRegex() {
        const choices = [];
        for (let i = 0; i < 26; i++) {
            const letter = String.fromCharCode(97 + i);
            choices.push(`(?:>\\s*${letter}\\)\\s*(.+)\\s*)?`);
        }
        return new RegExp(choices.join(""));
    }
    generateCalloutChoicesAnswerRegex() {
        const choices = [];
        for (let i = 0; i < 26; i++) {
            const letter = String.fromCharCode(97 + i);
            choices.push(`(?:>\\s*>\\s*(${letter})\\).*\\s*)?`);
        }
        return new RegExp(choices.join(""));
    }
    generateCalloutMatchingAnswerRegex() {
        const pairs = [];
        for (let i = 0; i < 13; i++) {
            pairs.push(`(?:>\\s*>\\s*([a-m]\\)\\s*-+>\\s*[n-z]\\))\\s*)?`);
        }
        return new RegExp(pairs.join(""));
    }
    generateSpacedRepetitionChoicesRegex() {
        const choices = [];
        for (let i = 0; i < 26; i++) {
            const letter = String.fromCharCode(97 + i);
            choices.push(`(?:${letter}\\)\\s*(.+)\\s*)?`);
        }
        return new RegExp(choices.join(""));
    }
    generateSpacedRepetitionChoicesAnswerRegex() {
        const choices = [];
        for (let i = 0; i < 26; i++) {
            const letter = String.fromCharCode(97 + i);
            choices.push(`(?:(${letter})\\).*\\s*)?`);
        }
        return new RegExp(choices.join(""));
    }
    generateSpacedRepetitionMatchingAnswerRegex() {
        const pairs = [];
        for (let i = 0; i < 13; i++) {
            pairs.push(`(?:([a-m]\\)\\s*-+>\\s*[n-z]\\))\\s*)?`);
        }
        return new RegExp(pairs.join(""));
    }
    matchMultipleChoiceSelectAllThatApply(fileContents, pattern) {
        const matches = fileContents.matchAll(pattern);
        for (const match of matches) {
            const options = match.slice(2, 28).filter(option => typeof option !== "undefined");
            const answer = match.slice(28).filter(letter => typeof letter !== "undefined");
            if (options.length === 0 || answer.length === 0 || answer.length > options.length)
                continue;
            if (answer.length === 1) {
                this.quiz.push({
                    question: match[1],
                    options: options,
                    answer: answer[0].toLowerCase().charCodeAt(0) - "a".charCodeAt(0)
                });
            }
            else {
                this.quiz.push({
                    question: match[1],
                    options: options,
                    answer: answer.map(letter => letter.toLowerCase().charCodeAt(0) - "a".charCodeAt(0))
                });
            }
        }
    }
    matchMatching(fileContents, pattern) {
        const matches = fileContents.matchAll(pattern);
        for (const match of matches) {
            const leftOptions = match.slice(2, 15).filter(option => typeof option !== "undefined");
            const rightOptions = match.slice(15, 28).filter(option => typeof option !== "undefined");
            const answer = [];
            match.slice(28).filter(option => typeof option !== "undefined").forEach(pair => {
                const [left, right] = pair.split(/\s*-+>\s*/);
                const leftIndex = left.toLowerCase().charCodeAt(0) - "a".charCodeAt(0);
                const rightIndex = right.toLowerCase().charCodeAt(0) - "n".charCodeAt(0);
                answer.push({ leftOption: leftOptions[leftIndex], rightOption: rightOptions[rightIndex] });
            });
            const leftLength = leftOptions.length;
            const rightLength = rightOptions.length;
            if (leftLength === 0 || rightLength === 0 || answer.length === 0)
                continue;
            if (leftLength !== rightLength || leftLength !== answer.length || rightLength !== answer.length)
                continue;
            this.quiz.push({
                question: match[1],
                answer: answer
            });
        }
    }
    matchTrueFalseFillInTheBlankShortOrLongAnswer(fileContents, pattern) {
        const matches = fileContents.matchAll(pattern);
        for (const match of matches) {
            if (match[2].toLowerCase() === "true" || match[2].toLowerCase() === "false") {
                this.quiz.push({
                    question: match[1],
                    answer: match[2].toLowerCase() === "true"
                });
            }
            else if (/`_+`/.test(match[1])) {
                this.quiz.push({
                    question: match[1],
                    answer: match[2].split(/\s*,\s+/)
                });
            }
            else {
                this.quiz.push({
                    question: match[1],
                    answer: match[2]
                });
            }
        }
    }
    escapeSpecialCharacters(pattern) {
        const escapedPattern = pattern.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
        return new RegExp(escapedPattern);
    }
}
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoicXVpelJldmlld2VyLmpzIiwic291cmNlUm9vdCI6IiIsInNvdXJjZXMiOlsicXVpelJldmlld2VyLnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7QUFBQSxPQUFPLEVBQU8sTUFBTSxFQUFFLEtBQUssRUFBRSxNQUFNLFVBQVUsQ0FBQztBQVc5QyxPQUFPLGNBQWMsTUFBTSwyQkFBMkIsQ0FBQztBQUV2RCxNQUFNLENBQUMsT0FBTyxPQUFPLFlBQVk7SUFLaEMsWUFBWSxHQUFRLEVBQUUsUUFBc0I7UUFGM0IsU0FBSSxHQUFlLEVBQUUsQ0FBQztRQUd0QyxJQUFJLENBQUMsR0FBRyxHQUFHLEdBQUcsQ0FBQztRQUNmLElBQUksQ0FBQyxRQUFRLEdBQUcsUUFBUSxDQUFDO0lBQzFCLENBQUM7SUFFWSxRQUFRLENBQUMsSUFBa0I7O1lBQ3ZDLElBQUksQ0FBQyxDQUFDLElBQUksWUFBWSxLQUFLLENBQUMsRUFBRSxDQUFDO2dCQUM5QixJQUFJLE1BQU0sQ0FBQyxnQkFBZ0IsQ0FBQyxDQUFDO2dCQUM3QixPQUFPO1lBQ1IsQ0FBQztZQUVELE1BQU0sWUFBWSxHQUFHLE1BQU0sSUFBSSxDQUFDLEdBQUcsQ0FBQyxLQUFLLENBQUMsVUFBVSxDQUFDLElBQUksQ0FBQyxDQUFDO1lBQzNELElBQUksQ0FBQyxhQUFhLENBQUMsWUFBWSxDQUFDLENBQUM7WUFDakMsSUFBSSxDQUFDLHNCQUFzQixDQUFDLFlBQVksQ0FBQyxDQUFDO1lBRTFDLElBQUksSUFBSSxDQUFDLElBQUksQ0FBQyxNQUFNLEdBQUcsQ0FBQyxFQUFFLENBQUM7Z0JBQzFCLE1BQU0sSUFBSSxjQUFjLENBQUMsSUFBSSxDQUFDLEdBQUcsRUFBRSxJQUFJLENBQUMsUUFBUSxFQUFFLElBQUksQ0FBQyxJQUFJLEVBQUUsRUFBRSxDQUFDLENBQUMsVUFBVSxFQUFFLENBQUM7WUFDL0UsQ0FBQztpQkFBTSxDQUFDO2dCQUNQLElBQUksTUFBTSxDQUFDLDJCQUEyQixDQUFDLENBQUM7WUFDekMsQ0FBQztRQUNGLENBQUM7S0FBQTtJQUVPLGFBQWEsQ0FBQyxZQUFvQjtRQUN6QyxNQUFNLGVBQWUsR0FBRyxpQ0FBaUMsQ0FBQztRQUMxRCxNQUFNLGFBQWEsR0FBRywwQkFBMEIsQ0FBQztRQUVqRCxNQUFNLE9BQU8sR0FBRyxJQUFJLENBQUMsMkJBQTJCLEVBQUUsQ0FBQztRQUNuRCxNQUFNLGFBQWEsR0FBRyxJQUFJLENBQUMsaUNBQWlDLEVBQUUsQ0FBQztRQUMvRCxNQUFNLHFDQUFxQyxHQUFHLElBQUksTUFBTSxDQUN2RCxlQUFlLENBQUMsTUFBTTtZQUN0QixPQUFPLENBQUMsTUFBTTtZQUNkLGFBQWEsQ0FBQyxNQUFNO1lBQ3BCLGFBQWEsQ0FBQyxNQUFNLEVBQ3BCLElBQUksQ0FDSixDQUFDO1FBQ0YsSUFBSSxDQUFDLHFDQUFxQyxDQUFDLFlBQVksRUFBRSxxQ0FBcUMsQ0FBQyxDQUFDO1FBRWhHLE1BQU0sWUFBWSxHQUFHLDBCQUEwQixDQUFDO1FBQ2hELE1BQU0sYUFBYSxHQUFHLE9BQU8sQ0FBQyxNQUFNLENBQUMsU0FBUyxDQUFDLENBQUMsRUFBRSxPQUFPLENBQUMsTUFBTSxDQUFDLE1BQU0sR0FBRyxDQUFDLENBQUMsQ0FBQyxPQUFPLENBQUMsSUFBSSxFQUFFLFFBQVEsQ0FBQyxDQUFDO1FBQ3JHLE1BQU0sYUFBYSxHQUFHLE9BQU8sQ0FBQyxNQUFNLENBQUMsU0FBUyxDQUFDLE9BQU8sQ0FBQyxNQUFNLENBQUMsTUFBTSxHQUFHLENBQUMsQ0FBQyxDQUFDLE9BQU8sQ0FBQyxJQUFJLEVBQUUsUUFBUSxDQUFDLENBQUM7UUFDbEcsTUFBTSxzQkFBc0IsR0FBRyxNQUFNLENBQUM7UUFDdEMsTUFBTSxjQUFjLEdBQUcsSUFBSSxDQUFDLGtDQUFrQyxFQUFFLENBQUM7UUFDakUsTUFBTSxhQUFhLEdBQUcsSUFBSSxNQUFNLENBQy9CLGVBQWUsQ0FBQyxNQUFNO1lBQ3RCLFlBQVksQ0FBQyxNQUFNO1lBQ25CLGFBQWE7WUFDYixzQkFBc0IsQ0FBQyxNQUFNO1lBQzdCLFlBQVksQ0FBQyxNQUFNO1lBQ25CLGFBQWE7WUFDYixzQkFBc0IsQ0FBQyxNQUFNO1lBQzdCLGFBQWEsQ0FBQyxNQUFNO1lBQ3BCLGNBQWMsQ0FBQyxNQUFNLEVBQ3JCLElBQUksQ0FDSixDQUFDO1FBQ0YsSUFBSSxDQUFDLGFBQWEsQ0FBQyxZQUFZLEVBQUUsYUFBYSxDQUFDLENBQUM7UUFFaEQsTUFBTSx3Q0FBd0MsR0FBRyxjQUFjLENBQUM7UUFDaEUsTUFBTSw2Q0FBNkMsR0FBRyxJQUFJLE1BQU0sQ0FDL0QsZUFBZSxDQUFDLE1BQU07WUFDdEIsYUFBYSxDQUFDLE1BQU07WUFDcEIsd0NBQXdDLENBQUMsTUFBTSxFQUMvQyxJQUFJLENBQ0osQ0FBQztRQUNGLElBQUksQ0FBQyw2Q0FBNkMsQ0FBQyxZQUFZLEVBQUUsNkNBQTZDLENBQUMsQ0FBQztJQUNqSCxDQUFDO0lBRU8sc0JBQXNCLENBQUMsWUFBb0I7UUFDbEQsTUFBTSxlQUFlLEdBQUcsSUFBSSxDQUFDLHVCQUF1QixDQUFDLElBQUksQ0FBQyxRQUFRLENBQUMsZUFBZSxDQUFDLENBQUM7UUFDcEYsTUFBTSxrQkFBa0IsR0FBRyxJQUFJLENBQUMsdUJBQXVCLENBQUMsSUFBSSxDQUFDLFFBQVEsQ0FBQyxrQkFBa0IsQ0FBQyxDQUFDO1FBRTFGLE1BQU0sT0FBTyxHQUFHLElBQUksQ0FBQyxvQ0FBb0MsRUFBRSxDQUFDO1FBQzVELE1BQU0sYUFBYSxHQUFHLElBQUksQ0FBQywwQ0FBMEMsRUFBRSxDQUFDO1FBQ3hFLE1BQU0sZ0NBQWdDLEdBQUcsZ0ZBQWdGLENBQUM7UUFDMUgsTUFBTSxtQkFBbUIsR0FBRyxJQUFJLE1BQU0sQ0FDckMsZ0NBQWdDLENBQUMsTUFBTTtZQUN2QyxPQUFPLENBQUMsTUFBTTtZQUNkLGtCQUFrQixDQUFDLE1BQU07WUFDekIsTUFBTTtZQUNOLGFBQWEsQ0FBQyxNQUFNLEVBQ3BCLElBQUksQ0FDSixDQUFDO1FBQ0YsSUFBSSxDQUFDLHFDQUFxQyxDQUFDLFlBQVksRUFBRSxtQkFBbUIsQ0FBQyxDQUFDO1FBRTlFLE1BQU0sUUFBUSxHQUFHLHVDQUF1QyxDQUFDO1FBQ3pELE1BQU0sV0FBVyxHQUFHLE9BQU8sQ0FBQztRQUM1QixNQUFNLGFBQWEsR0FBRyxPQUFPLENBQUMsTUFBTSxDQUFDLFNBQVMsQ0FBQyxDQUFDLEVBQUUsT0FBTyxDQUFDLE1BQU0sQ0FBQyxNQUFNLEdBQUcsQ0FBQyxDQUFDLENBQUM7UUFDN0UsTUFBTSxhQUFhLEdBQUcsT0FBTyxDQUFDLE1BQU0sQ0FBQyxTQUFTLENBQUMsT0FBTyxDQUFDLE1BQU0sQ0FBQyxNQUFNLEdBQUcsQ0FBQyxDQUFDLENBQUM7UUFDMUUsTUFBTSxjQUFjLEdBQUcsSUFBSSxDQUFDLDJDQUEyQyxFQUFFLENBQUM7UUFDMUUsTUFBTSxhQUFhLEdBQUcsSUFBSSxNQUFNLENBQy9CLFFBQVEsQ0FBQyxNQUFNO1lBQ2YsV0FBVyxDQUFDLE1BQU07WUFDbEIsYUFBYTtZQUNiLFdBQVcsQ0FBQyxNQUFNO1lBQ2xCLGFBQWE7WUFDYixrQkFBa0IsQ0FBQyxNQUFNO1lBQ3pCLE1BQU07WUFDTixjQUFjLENBQUMsTUFBTSxFQUNyQixJQUFJLENBQ0osQ0FBQztRQUNGLElBQUksQ0FBQyxhQUFhLENBQUMsWUFBWSxFQUFFLGFBQWEsQ0FBQyxDQUFDO1FBRWhELE1BQU0sa0NBQWtDLEdBQUcsb0dBQW9HLENBQUM7UUFDaEosTUFBTSx3Q0FBd0MsR0FBRyxTQUFTLENBQUM7UUFDM0QsTUFBTSx1Q0FBdUMsR0FBRyxJQUFJLE1BQU0sQ0FDekQsa0NBQWtDLENBQUMsTUFBTTtZQUN6QyxlQUFlLENBQUMsTUFBTTtZQUN0Qix3Q0FBd0MsQ0FBQyxNQUFNLEVBQy9DLElBQUksQ0FDSixDQUFDO1FBQ0YsSUFBSSxDQUFDLDZDQUE2QyxDQUFDLFlBQVksRUFBRSx1Q0FBdUMsQ0FBQyxDQUFDO0lBQzNHLENBQUM7SUFFTywyQkFBMkI7UUFDbEMsTUFBTSxPQUFPLEdBQWEsRUFBRSxDQUFDO1FBQzdCLEtBQUssSUFBSSxDQUFDLEdBQUcsQ0FBQyxFQUFFLENBQUMsR0FBRyxFQUFFLEVBQUUsQ0FBQyxFQUFFLEVBQUUsQ0FBQztZQUM3QixNQUFNLE1BQU0sR0FBRyxNQUFNLENBQUMsWUFBWSxDQUFDLEVBQUUsR0FBRyxDQUFDLENBQUMsQ0FBQztZQUMzQyxPQUFPLENBQUMsSUFBSSxDQUFDLFdBQVcsTUFBTSxtQkFBbUIsQ0FBQyxDQUFDO1FBQ3BELENBQUM7UUFDRCxPQUFPLElBQUksTUFBTSxDQUFDLE9BQU8sQ0FBQyxJQUFJLENBQUMsRUFBRSxDQUFDLENBQUMsQ0FBQztJQUNyQyxDQUFDO0lBRU8saUNBQWlDO1FBQ3hDLE1BQU0sT0FBTyxHQUFhLEVBQUUsQ0FBQztRQUM3QixLQUFLLElBQUksQ0FBQyxHQUFHLENBQUMsRUFBRSxDQUFDLEdBQUcsRUFBRSxFQUFFLENBQUMsRUFBRSxFQUFFLENBQUM7WUFDN0IsTUFBTSxNQUFNLEdBQUcsTUFBTSxDQUFDLFlBQVksQ0FBQyxFQUFFLEdBQUcsQ0FBQyxDQUFDLENBQUM7WUFDM0MsT0FBTyxDQUFDLElBQUksQ0FBQyxpQkFBaUIsTUFBTSxjQUFjLENBQUMsQ0FBQztRQUNyRCxDQUFDO1FBQ0QsT0FBTyxJQUFJLE1BQU0sQ0FBQyxPQUFPLENBQUMsSUFBSSxDQUFDLEVBQUUsQ0FBQyxDQUFDLENBQUM7SUFDckMsQ0FBQztJQUVPLGtDQUFrQztRQUN6QyxNQUFNLEtBQUssR0FBYSxFQUFFLENBQUM7UUFDM0IsS0FBSyxJQUFJLENBQUMsR0FBRyxDQUFDLEVBQUUsQ0FBQyxHQUFHLEVBQUUsRUFBRSxDQUFDLEVBQUUsRUFBRSxDQUFDO1lBQzdCLEtBQUssQ0FBQyxJQUFJLENBQUMsa0RBQWtELENBQUMsQ0FBQztRQUNoRSxDQUFDO1FBQ0QsT0FBTyxJQUFJLE1BQU0sQ0FBQyxLQUFLLENBQUMsSUFBSSxDQUFDLEVBQUUsQ0FBQyxDQUFDLENBQUM7SUFDbkMsQ0FBQztJQUVPLG9DQUFvQztRQUMzQyxNQUFNLE9BQU8sR0FBYSxFQUFFLENBQUM7UUFDN0IsS0FBSyxJQUFJLENBQUMsR0FBRyxDQUFDLEVBQUUsQ0FBQyxHQUFHLEVBQUUsRUFBRSxDQUFDLEVBQUUsRUFBRSxDQUFDO1lBQzdCLE1BQU0sTUFBTSxHQUFHLE1BQU0sQ0FBQyxZQUFZLENBQUMsRUFBRSxHQUFHLENBQUMsQ0FBQyxDQUFDO1lBQzNDLE9BQU8sQ0FBQyxJQUFJLENBQUMsTUFBTSxNQUFNLG1CQUFtQixDQUFDLENBQUM7UUFDL0MsQ0FBQztRQUNELE9BQU8sSUFBSSxNQUFNLENBQUMsT0FBTyxDQUFDLElBQUksQ0FBQyxFQUFFLENBQUMsQ0FBQyxDQUFDO0lBQ3JDLENBQUM7SUFFTywwQ0FBMEM7UUFDakQsTUFBTSxPQUFPLEdBQWEsRUFBRSxDQUFDO1FBQzdCLEtBQUssSUFBSSxDQUFDLEdBQUcsQ0FBQyxFQUFFLENBQUMsR0FBRyxFQUFFLEVBQUUsQ0FBQyxFQUFFLEVBQUUsQ0FBQztZQUM3QixNQUFNLE1BQU0sR0FBRyxNQUFNLENBQUMsWUFBWSxDQUFDLEVBQUUsR0FBRyxDQUFDLENBQUMsQ0FBQztZQUMzQyxPQUFPLENBQUMsSUFBSSxDQUFDLE9BQU8sTUFBTSxjQUFjLENBQUMsQ0FBQztRQUMzQyxDQUFDO1FBQ0QsT0FBTyxJQUFJLE1BQU0sQ0FBQyxPQUFPLENBQUMsSUFBSSxDQUFDLEVBQUUsQ0FBQyxDQUFDLENBQUM7SUFDckMsQ0FBQztJQUVPLDJDQUEyQztRQUNsRCxNQUFNLEtBQUssR0FBYSxFQUFFLENBQUM7UUFDM0IsS0FBSyxJQUFJLENBQUMsR0FBRyxDQUFDLEVBQUUsQ0FBQyxHQUFHLEVBQUUsRUFBRSxDQUFDLEVBQUUsRUFBRSxDQUFDO1lBQzdCLEtBQUssQ0FBQyxJQUFJLENBQUMsd0NBQXdDLENBQUMsQ0FBQztRQUN0RCxDQUFDO1FBQ0QsT0FBTyxJQUFJLE1BQU0sQ0FBQyxLQUFLLENBQUMsSUFBSSxDQUFDLEVBQUUsQ0FBQyxDQUFDLENBQUM7SUFDbkMsQ0FBQztJQUVPLHFDQUFxQyxDQUFDLFlBQW9CLEVBQUUsT0FBZTtRQUNsRixNQUFNLE9BQU8sR0FBRyxZQUFZLENBQUMsUUFBUSxDQUFDLE9BQU8sQ0FBQyxDQUFDO1FBQy9DLEtBQUssTUFBTSxLQUFLLElBQUksT0FBTyxFQUFFLENBQUM7WUFDN0IsTUFBTSxPQUFPLEdBQUcsS0FBSyxDQUFDLEtBQUssQ0FBQyxDQUFDLEVBQUUsRUFBRSxDQUFDLENBQUMsTUFBTSxDQUFDLE1BQU0sQ0FBQyxFQUFFLENBQUMsT0FBTyxNQUFNLEtBQUssV0FBVyxDQUFDLENBQUM7WUFDbkYsTUFBTSxNQUFNLEdBQUcsS0FBSyxDQUFDLEtBQUssQ0FBQyxFQUFFLENBQUMsQ0FBQyxNQUFNLENBQUMsTUFBTSxDQUFDLEVBQUUsQ0FBQyxPQUFPLE1BQU0sS0FBSyxXQUFXLENBQUMsQ0FBQztZQUMvRSxJQUFJLE9BQU8sQ0FBQyxNQUFNLEtBQUssQ0FBQyxJQUFJLE1BQU0sQ0FBQyxNQUFNLEtBQUssQ0FBQyxJQUFJLE1BQU0sQ0FBQyxNQUFNLEdBQUcsT0FBTyxDQUFDLE1BQU07Z0JBQUUsU0FBUztZQUM1RixJQUFJLE1BQU0sQ0FBQyxNQUFNLEtBQUssQ0FBQyxFQUFFLENBQUM7Z0JBQ3pCLElBQUksQ0FBQyxJQUFJLENBQUMsSUFBSSxDQUFDO29CQUNkLFFBQVEsRUFBRSxLQUFLLENBQUMsQ0FBQyxDQUFDO29CQUNsQixPQUFPLEVBQUUsT0FBTztvQkFDaEIsTUFBTSxFQUFFLE1BQU0sQ0FBQyxDQUFDLENBQUMsQ0FBQyxXQUFXLEVBQUUsQ0FBQyxVQUFVLENBQUMsQ0FBQyxDQUFDLEdBQUcsR0FBRyxDQUFDLFVBQVUsQ0FBQyxDQUFDLENBQUM7aUJBQy9DLENBQUMsQ0FBQTtZQUNyQixDQUFDO2lCQUFNLENBQUM7Z0JBQ1AsSUFBSSxDQUFDLElBQUksQ0FBQyxJQUFJLENBQUM7b0JBQ2QsUUFBUSxFQUFFLEtBQUssQ0FBQyxDQUFDLENBQUM7b0JBQ2xCLE9BQU8sRUFBRSxPQUFPO29CQUNoQixNQUFNLEVBQUUsTUFBTSxDQUFDLEdBQUcsQ0FBQyxNQUFNLENBQUMsRUFBRSxDQUFDLE1BQU0sQ0FBQyxXQUFXLEVBQUUsQ0FBQyxVQUFVLENBQUMsQ0FBQyxDQUFDLEdBQUcsR0FBRyxDQUFDLFVBQVUsQ0FBQyxDQUFDLENBQUMsQ0FBQztpQkFDOUQsQ0FBQyxDQUFBO1lBQ3pCLENBQUM7UUFDRixDQUFDO0lBQ0YsQ0FBQztJQUVPLGFBQWEsQ0FBQyxZQUFvQixFQUFFLE9BQWU7UUFDMUQsTUFBTSxPQUFPLEdBQUcsWUFBWSxDQUFDLFFBQVEsQ0FBQyxPQUFPLENBQUMsQ0FBQztRQUMvQyxLQUFLLE1BQU0sS0FBSyxJQUFJLE9BQU8sRUFBRSxDQUFDO1lBQzdCLE1BQU0sV0FBVyxHQUFHLEtBQUssQ0FBQyxLQUFLLENBQUMsQ0FBQyxFQUFFLEVBQUUsQ0FBQyxDQUFDLE1BQU0sQ0FBQyxNQUFNLENBQUMsRUFBRSxDQUFDLE9BQU8sTUFBTSxLQUFLLFdBQVcsQ0FBQyxDQUFDO1lBQ3ZGLE1BQU0sWUFBWSxHQUFHLEtBQUssQ0FBQyxLQUFLLENBQUMsRUFBRSxFQUFFLEVBQUUsQ0FBQyxDQUFDLE1BQU0sQ0FBQyxNQUFNLENBQUMsRUFBRSxDQUFDLE9BQU8sTUFBTSxLQUFLLFdBQVcsQ0FBQyxDQUFDO1lBQ3pGLE1BQU0sTUFBTSxHQUFrRCxFQUFFLENBQUM7WUFDakUsS0FBSyxDQUFDLEtBQUssQ0FBQyxFQUFFLENBQUMsQ0FBQyxNQUFNLENBQUMsTUFBTSxDQUFDLEVBQUUsQ0FBQyxPQUFPLE1BQU0sS0FBSyxXQUFXLENBQUMsQ0FBQyxPQUFPLENBQUMsSUFBSSxDQUFDLEVBQUU7Z0JBQzlFLE1BQU0sQ0FBQyxJQUFJLEVBQUUsS0FBSyxDQUFDLEdBQUcsSUFBSSxDQUFDLEtBQUssQ0FBQyxXQUFXLENBQUMsQ0FBQztnQkFDOUMsTUFBTSxTQUFTLEdBQUcsSUFBSSxDQUFDLFdBQVcsRUFBRSxDQUFDLFVBQVUsQ0FBQyxDQUFDLENBQUMsR0FBRyxHQUFHLENBQUMsVUFBVSxDQUFDLENBQUMsQ0FBQyxDQUFDO2dCQUN2RSxNQUFNLFVBQVUsR0FBRyxLQUFLLENBQUMsV0FBVyxFQUFFLENBQUMsVUFBVSxDQUFDLENBQUMsQ0FBQyxHQUFHLEdBQUcsQ0FBQyxVQUFVLENBQUMsQ0FBQyxDQUFDLENBQUM7Z0JBQ3pFLE1BQU0sQ0FBQyxJQUFJLENBQUMsRUFBRSxVQUFVLEVBQUUsV0FBVyxDQUFDLFNBQVMsQ0FBQyxFQUFFLFdBQVcsRUFBRSxZQUFZLENBQUMsVUFBVSxDQUFDLEVBQUUsQ0FBQyxDQUFDO1lBQzVGLENBQUMsQ0FBQyxDQUFDO1lBRUgsTUFBTSxVQUFVLEdBQUcsV0FBVyxDQUFDLE1BQU0sQ0FBQztZQUN0QyxNQUFNLFdBQVcsR0FBRyxZQUFZLENBQUMsTUFBTSxDQUFDO1lBQ3hDLElBQUksVUFBVSxLQUFLLENBQUMsSUFBSSxXQUFXLEtBQUssQ0FBQyxJQUFJLE1BQU0sQ0FBQyxNQUFNLEtBQUssQ0FBQztnQkFBRSxTQUFTO1lBQzNFLElBQUksVUFBVSxLQUFLLFdBQVcsSUFBSSxVQUFVLEtBQUssTUFBTSxDQUFDLE1BQU0sSUFBSSxXQUFXLEtBQUssTUFBTSxDQUFDLE1BQU07Z0JBQUUsU0FBUztZQUUxRyxJQUFJLENBQUMsSUFBSSxDQUFDLElBQUksQ0FBQztnQkFDZCxRQUFRLEVBQUUsS0FBSyxDQUFDLENBQUMsQ0FBQztnQkFDbEIsTUFBTSxFQUFFLE1BQU07YUFDRixDQUFDLENBQUM7UUFDaEIsQ0FBQztJQUNGLENBQUM7SUFFTyw2Q0FBNkMsQ0FBQyxZQUFvQixFQUFFLE9BQWU7UUFDMUYsTUFBTSxPQUFPLEdBQUcsWUFBWSxDQUFDLFFBQVEsQ0FBQyxPQUFPLENBQUMsQ0FBQztRQUMvQyxLQUFLLE1BQU0sS0FBSyxJQUFJLE9BQU8sRUFBRSxDQUFDO1lBQzdCLElBQUksS0FBSyxDQUFDLENBQUMsQ0FBQyxDQUFDLFdBQVcsRUFBRSxLQUFLLE1BQU0sSUFBSSxLQUFLLENBQUMsQ0FBQyxDQUFDLENBQUMsV0FBVyxFQUFFLEtBQUssT0FBTyxFQUFFLENBQUM7Z0JBQzdFLElBQUksQ0FBQyxJQUFJLENBQUMsSUFBSSxDQUFDO29CQUNkLFFBQVEsRUFBRSxLQUFLLENBQUMsQ0FBQyxDQUFDO29CQUNsQixNQUFNLEVBQUUsS0FBSyxDQUFDLENBQUMsQ0FBQyxDQUFDLFdBQVcsRUFBRSxLQUFLLE1BQU07aUJBQzVCLENBQUMsQ0FBQztZQUNqQixDQUFDO2lCQUFNLElBQUksTUFBTSxDQUFDLElBQUksQ0FBQyxLQUFLLENBQUMsQ0FBQyxDQUFDLENBQUMsRUFBRSxDQUFDO2dCQUNsQyxJQUFJLENBQUMsSUFBSSxDQUFDLElBQUksQ0FBQztvQkFDZCxRQUFRLEVBQUUsS0FBSyxDQUFDLENBQUMsQ0FBQztvQkFDbEIsTUFBTSxFQUFFLEtBQUssQ0FBQyxDQUFDLENBQUMsQ0FBQyxLQUFLLENBQUMsU0FBUyxDQUFDO2lCQUNmLENBQUMsQ0FBQztZQUN0QixDQUFDO2lCQUFNLENBQUM7Z0JBQ1AsSUFBSSxDQUFDLElBQUksQ0FBQyxJQUFJLENBQUM7b0JBQ2QsUUFBUSxFQUFFLEtBQUssQ0FBQyxDQUFDLENBQUM7b0JBQ2xCLE1BQU0sRUFBRSxLQUFLLENBQUMsQ0FBQyxDQUFDO2lCQUNLLENBQUMsQ0FBQztZQUN6QixDQUFDO1FBQ0YsQ0FBQztJQUNGLENBQUM7SUFFTyx1QkFBdUIsQ0FBQyxPQUFlO1FBQzlDLE1BQU0sY0FBYyxHQUFHLE9BQU8sQ0FBQyxPQUFPLENBQUMscUJBQXFCLEVBQUUsTUFBTSxDQUFDLENBQUM7UUFDdEUsT0FBTyxJQUFJLE1BQU0sQ0FBQyxjQUFjLENBQUMsQ0FBQztJQUNuQyxDQUFDO0NBQ0QiLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgeyBBcHAsIE5vdGljZSwgVEZpbGUgfSBmcm9tIFwib2JzaWRpYW5cIjtcclxuaW1wb3J0IHsgUXVpelNldHRpbmdzIH0gZnJvbSBcIi4uL3NldHRpbmdzL2NvbmZpZ1wiO1xyXG5pbXBvcnQge1xyXG5cdEZpbGxJblRoZUJsYW5rLFxyXG5cdE1hdGNoaW5nLFxyXG5cdE11bHRpcGxlQ2hvaWNlLFxyXG5cdFF1ZXN0aW9uLFxyXG5cdFNlbGVjdEFsbFRoYXRBcHBseSxcclxuXHRTaG9ydE9yTG9uZ0Fuc3dlcixcclxuXHRUcnVlRmFsc2VcclxufSBmcm9tIFwiLi4vdXRpbHMvdHlwZXNcIjtcclxuaW1wb3J0IFF1aXpNb2RhbExvZ2ljIGZyb20gXCIuLi91aS9xdWl6L3F1aXpNb2RhbExvZ2ljXCI7XHJcblxyXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBRdWl6UmV2aWV3ZXIge1xyXG5cdHByaXZhdGUgcmVhZG9ubHkgYXBwOiBBcHA7XHJcblx0cHJpdmF0ZSByZWFkb25seSBzZXR0aW5nczogUXVpelNldHRpbmdzO1xyXG5cdHByaXZhdGUgcmVhZG9ubHkgcXVpejogUXVlc3Rpb25bXSA9IFtdO1xyXG5cclxuXHRjb25zdHJ1Y3RvcihhcHA6IEFwcCwgc2V0dGluZ3M6IFF1aXpTZXR0aW5ncykge1xyXG5cdFx0dGhpcy5hcHAgPSBhcHA7XHJcblx0XHR0aGlzLnNldHRpbmdzID0gc2V0dGluZ3M7XHJcblx0fVxyXG5cclxuXHRwdWJsaWMgYXN5bmMgb3BlblF1aXooZmlsZTogVEZpbGUgfCBudWxsKTogUHJvbWlzZTx2b2lkPiB7XHJcblx0XHRpZiAoIShmaWxlIGluc3RhbmNlb2YgVEZpbGUpKSB7XHJcblx0XHRcdG5ldyBOb3RpY2UoXCJObyBhY3RpdmUgZmlsZVwiKTtcclxuXHRcdFx0cmV0dXJuO1xyXG5cdFx0fVxyXG5cclxuXHRcdGNvbnN0IGZpbGVDb250ZW50cyA9IGF3YWl0IHRoaXMuYXBwLnZhdWx0LmNhY2hlZFJlYWQoZmlsZSk7XHJcblx0XHR0aGlzLmNhbGxvdXRQYXJzZXIoZmlsZUNvbnRlbnRzKTtcclxuXHRcdHRoaXMuc3BhY2VkUmVwZXRpdGlvblBhcnNlcihmaWxlQ29udGVudHMpO1xyXG5cclxuXHRcdGlmICh0aGlzLnF1aXoubGVuZ3RoID4gMCkge1xyXG5cdFx0XHRhd2FpdCBuZXcgUXVpek1vZGFsTG9naWModGhpcy5hcHAsIHRoaXMuc2V0dGluZ3MsIHRoaXMucXVpeiwgW10pLnJlbmRlclF1aXooKTtcclxuXHRcdH0gZWxzZSB7XHJcblx0XHRcdG5ldyBOb3RpY2UoXCJObyBxdWVzdGlvbnMgaW4gdGhpcyBub3RlXCIpO1xyXG5cdFx0fVxyXG5cdH1cclxuXHJcblx0cHJpdmF0ZSBjYWxsb3V0UGFyc2VyKGZpbGVDb250ZW50czogc3RyaW5nKTogdm9pZCB7XHJcblx0XHRjb25zdCBxdWVzdGlvbkNhbGxvdXQgPSAvPlxccypcXFshcXVlc3Rpb25dWystXT9cXHMqKC4rKVxccyovO1xyXG5cdFx0Y29uc3QgYW5zd2VyQ2FsbG91dCA9IC8+XFxzKj5cXHMqXFxbIXN1Y2Nlc3NdLipcXHMqLztcclxuXHJcblx0XHRjb25zdCBjaG9pY2VzID0gdGhpcy5nZW5lcmF0ZUNhbGxvdXRDaG9pY2VzUmVnZXgoKTtcclxuXHRcdGNvbnN0IGNob2ljZXNBbnN3ZXIgPSB0aGlzLmdlbmVyYXRlQ2FsbG91dENob2ljZXNBbnN3ZXJSZWdleCgpO1xyXG5cdFx0Y29uc3QgbXVsdGlwbGVDaG9pY2VTZWxlY3RBbGxUaGF0QXBwbHlSZWdleCA9IG5ldyBSZWdFeHAoXHJcblx0XHRcdHF1ZXN0aW9uQ2FsbG91dC5zb3VyY2UgK1xyXG5cdFx0XHRjaG9pY2VzLnNvdXJjZSArXHJcblx0XHRcdGFuc3dlckNhbGxvdXQuc291cmNlICtcclxuXHRcdFx0Y2hvaWNlc0Fuc3dlci5zb3VyY2UsXHJcblx0XHRcdFwiZ2lcIlxyXG5cdFx0KTtcclxuXHRcdHRoaXMubWF0Y2hNdWx0aXBsZUNob2ljZVNlbGVjdEFsbFRoYXRBcHBseShmaWxlQ29udGVudHMsIG11bHRpcGxlQ2hvaWNlU2VsZWN0QWxsVGhhdEFwcGx5UmVnZXgpO1xyXG5cclxuXHRcdGNvbnN0IGdyb3VwQ2FsbG91dCA9IC8+XFxzKj5cXHMqXFxbIWV4YW1wbGVdLipcXHMqLztcclxuXHRcdGNvbnN0IGdyb3VwQUNob2ljZXMgPSBjaG9pY2VzLnNvdXJjZS5zdWJzdHJpbmcoMCwgY2hvaWNlcy5zb3VyY2UubGVuZ3RoIC8gMikucmVwbGFjZSgvPi9nLCBcIj5cXFxccyo+XCIpO1xyXG5cdFx0Y29uc3QgZ3JvdXBCQ2hvaWNlcyA9IGNob2ljZXMuc291cmNlLnN1YnN0cmluZyhjaG9pY2VzLnNvdXJjZS5sZW5ndGggLyAyKS5yZXBsYWNlKC8+L2csIFwiPlxcXFxzKj5cIik7XHJcblx0XHRjb25zdCBuZXN0ZWRDYWxsb3V0U2VwYXJhdG9yID0gLz5cXHMqLztcclxuXHRcdGNvbnN0IG1hdGNoaW5nQW5zd2VyID0gdGhpcy5nZW5lcmF0ZUNhbGxvdXRNYXRjaGluZ0Fuc3dlclJlZ2V4KCk7XHJcblx0XHRjb25zdCBtYXRjaGluZ1JlZ2V4ID0gbmV3IFJlZ0V4cChcclxuXHRcdFx0cXVlc3Rpb25DYWxsb3V0LnNvdXJjZSArXHJcblx0XHRcdGdyb3VwQ2FsbG91dC5zb3VyY2UgK1xyXG5cdFx0XHRncm91cEFDaG9pY2VzICtcclxuXHRcdFx0bmVzdGVkQ2FsbG91dFNlcGFyYXRvci5zb3VyY2UgK1xyXG5cdFx0XHRncm91cENhbGxvdXQuc291cmNlICtcclxuXHRcdFx0Z3JvdXBCQ2hvaWNlcyArXHJcblx0XHRcdG5lc3RlZENhbGxvdXRTZXBhcmF0b3Iuc291cmNlICtcclxuXHRcdFx0YW5zd2VyQ2FsbG91dC5zb3VyY2UgK1xyXG5cdFx0XHRtYXRjaGluZ0Fuc3dlci5zb3VyY2UsXHJcblx0XHRcdFwiZ2lcIlxyXG5cdFx0KTtcclxuXHRcdHRoaXMubWF0Y2hNYXRjaGluZyhmaWxlQ29udGVudHMsIG1hdGNoaW5nUmVnZXgpO1xyXG5cclxuXHRcdGNvbnN0IHRydWVGYWxzZUZpbGxJblRoZUJsYW5rU2hvcnRPckxvbmdBbnN3ZXIgPSAvPlxccyo+XFxzKiguKykvO1xyXG5cdFx0Y29uc3QgdHJ1ZUZhbHNlRmlsbEluVGhlQmxhbmtTaG9ydE9yTG9uZ0Fuc3dlclJlZ2V4ID0gbmV3IFJlZ0V4cChcclxuXHRcdFx0cXVlc3Rpb25DYWxsb3V0LnNvdXJjZSArXHJcblx0XHRcdGFuc3dlckNhbGxvdXQuc291cmNlICtcclxuXHRcdFx0dHJ1ZUZhbHNlRmlsbEluVGhlQmxhbmtTaG9ydE9yTG9uZ0Fuc3dlci5zb3VyY2UsXHJcblx0XHRcdFwiZ2lcIlxyXG5cdFx0KTtcclxuXHRcdHRoaXMubWF0Y2hUcnVlRmFsc2VGaWxsSW5UaGVCbGFua1Nob3J0T3JMb25nQW5zd2VyKGZpbGVDb250ZW50cywgdHJ1ZUZhbHNlRmlsbEluVGhlQmxhbmtTaG9ydE9yTG9uZ0Fuc3dlclJlZ2V4KTtcclxuXHR9XHJcblxyXG5cdHByaXZhdGUgc3BhY2VkUmVwZXRpdGlvblBhcnNlcihmaWxlQ29udGVudHM6IHN0cmluZyk6IHZvaWQge1xyXG5cdFx0Y29uc3QgaW5saW5lU2VwYXJhdG9yID0gdGhpcy5lc2NhcGVTcGVjaWFsQ2hhcmFjdGVycyh0aGlzLnNldHRpbmdzLmlubGluZVNlcGFyYXRvcik7XHJcblx0XHRjb25zdCBtdWx0aWxpbmVTZXBhcmF0b3IgPSB0aGlzLmVzY2FwZVNwZWNpYWxDaGFyYWN0ZXJzKHRoaXMuc2V0dGluZ3MubXVsdGlsaW5lU2VwYXJhdG9yKTtcclxuXHJcblx0XHRjb25zdCBjaG9pY2VzID0gdGhpcy5nZW5lcmF0ZVNwYWNlZFJlcGV0aXRpb25DaG9pY2VzUmVnZXgoKTtcclxuXHRcdGNvbnN0IGNob2ljZXNBbnN3ZXIgPSB0aGlzLmdlbmVyYXRlU3BhY2VkUmVwZXRpdGlvbkNob2ljZXNBbnN3ZXJSZWdleCgpO1xyXG5cdFx0Y29uc3QgbXVsdGlwbGVDaG9pY2VTZWxlY3RBbGxUaGF0QXBwbHkgPSAvWypfXXswLDN9KD86bXVsdGlwbGVcXHMqY2hvaWNlfHNlbGVjdFxccyphbGxcXHMqdGhhdFxccyphcHBseSk6WypfXXswLDN9XFxzKiguKylcXHMqLztcclxuXHRcdGNvbnN0IG11bHRpcGxlQ2hvaWNlUmVnZXggPSBuZXcgUmVnRXhwKFxyXG5cdFx0XHRtdWx0aXBsZUNob2ljZVNlbGVjdEFsbFRoYXRBcHBseS5zb3VyY2UgK1xyXG5cdFx0XHRjaG9pY2VzLnNvdXJjZSArXHJcblx0XHRcdG11bHRpbGluZVNlcGFyYXRvci5zb3VyY2UgK1xyXG5cdFx0XHRcIlxcXFxzKlwiICtcclxuXHRcdFx0Y2hvaWNlc0Fuc3dlci5zb3VyY2UsXHJcblx0XHRcdFwiZ2lcIlxyXG5cdFx0KTtcclxuXHRcdHRoaXMubWF0Y2hNdWx0aXBsZUNob2ljZVNlbGVjdEFsbFRoYXRBcHBseShmaWxlQ29udGVudHMsIG11bHRpcGxlQ2hvaWNlUmVnZXgpO1xyXG5cclxuXHRcdGNvbnN0IG1hdGNoaW5nID0gL1sqX117MCwzfW1hdGNoaW5nOlsqX117MCwzfVxccyooLispXFxzKi87XHJcblx0XHRjb25zdCBncm91cEhlYWRlciA9IC8uK1xccyovO1xyXG5cdFx0Y29uc3QgZ3JvdXBBQ2hvaWNlcyA9IGNob2ljZXMuc291cmNlLnN1YnN0cmluZygwLCBjaG9pY2VzLnNvdXJjZS5sZW5ndGggLyAyKTtcclxuXHRcdGNvbnN0IGdyb3VwQkNob2ljZXMgPSBjaG9pY2VzLnNvdXJjZS5zdWJzdHJpbmcoY2hvaWNlcy5zb3VyY2UubGVuZ3RoIC8gMik7XHJcblx0XHRjb25zdCBtYXRjaGluZ0Fuc3dlciA9IHRoaXMuZ2VuZXJhdGVTcGFjZWRSZXBldGl0aW9uTWF0Y2hpbmdBbnN3ZXJSZWdleCgpO1xyXG5cdFx0Y29uc3QgbWF0Y2hpbmdSZWdleCA9IG5ldyBSZWdFeHAoXHJcblx0XHRcdG1hdGNoaW5nLnNvdXJjZSArXHJcblx0XHRcdGdyb3VwSGVhZGVyLnNvdXJjZSArXHJcblx0XHRcdGdyb3VwQUNob2ljZXMgK1xyXG5cdFx0XHRncm91cEhlYWRlci5zb3VyY2UgK1xyXG5cdFx0XHRncm91cEJDaG9pY2VzICtcclxuXHRcdFx0bXVsdGlsaW5lU2VwYXJhdG9yLnNvdXJjZSArXHJcblx0XHRcdFwiXFxcXHMqXCIgK1xyXG5cdFx0XHRtYXRjaGluZ0Fuc3dlci5zb3VyY2UsXHJcblx0XHRcdFwiZ2lcIlxyXG5cdFx0KTtcclxuXHRcdHRoaXMubWF0Y2hNYXRjaGluZyhmaWxlQ29udGVudHMsIG1hdGNoaW5nUmVnZXgpO1xyXG5cclxuXHRcdGNvbnN0IHRydWVGYWxzZUZpbGxJblRoZUJsYW5rU2hvcnRPckxvbmcgPSAvWypfXXswLDN9KD86dHJ1ZVxccypvclxccypmYWxzZXxmaWxsXFxzKmluXFxzKnRoZVxccypibGFua3woPzpzaG9ydHxsb25nKVxccyphbnN3ZXIpOlsqX117MCwzfVxccyooLispXFxzKi87XHJcblx0XHRjb25zdCB0cnVlRmFsc2VGaWxsSW5UaGVCbGFua1Nob3J0T3JMb25nQW5zd2VyID0gL1xccyooLispLztcclxuXHRcdGNvbnN0IHRydWVGYWxzZUZpbGxJblRoZUJsYW5rU2hvcnRPckxvbmdSZWdleCA9IG5ldyBSZWdFeHAoXHJcblx0XHRcdHRydWVGYWxzZUZpbGxJblRoZUJsYW5rU2hvcnRPckxvbmcuc291cmNlICtcclxuXHRcdFx0aW5saW5lU2VwYXJhdG9yLnNvdXJjZSArXHJcblx0XHRcdHRydWVGYWxzZUZpbGxJblRoZUJsYW5rU2hvcnRPckxvbmdBbnN3ZXIuc291cmNlLFxyXG5cdFx0XHRcImdpXCJcclxuXHRcdCk7XHJcblx0XHR0aGlzLm1hdGNoVHJ1ZUZhbHNlRmlsbEluVGhlQmxhbmtTaG9ydE9yTG9uZ0Fuc3dlcihmaWxlQ29udGVudHMsIHRydWVGYWxzZUZpbGxJblRoZUJsYW5rU2hvcnRPckxvbmdSZWdleCk7XHJcblx0fVxyXG5cclxuXHRwcml2YXRlIGdlbmVyYXRlQ2FsbG91dENob2ljZXNSZWdleCgpOiBSZWdFeHAge1xyXG5cdFx0Y29uc3QgY2hvaWNlczogc3RyaW5nW10gPSBbXTtcclxuXHRcdGZvciAobGV0IGkgPSAwOyBpIDwgMjY7IGkrKykge1xyXG5cdFx0XHRjb25zdCBsZXR0ZXIgPSBTdHJpbmcuZnJvbUNoYXJDb2RlKDk3ICsgaSk7XHJcblx0XHRcdGNob2ljZXMucHVzaChgKD86PlxcXFxzKiR7bGV0dGVyfVxcXFwpXFxcXHMqKC4rKVxcXFxzKik/YCk7XHJcblx0XHR9XHJcblx0XHRyZXR1cm4gbmV3IFJlZ0V4cChjaG9pY2VzLmpvaW4oXCJcIikpO1xyXG5cdH1cclxuXHJcblx0cHJpdmF0ZSBnZW5lcmF0ZUNhbGxvdXRDaG9pY2VzQW5zd2VyUmVnZXgoKTogUmVnRXhwIHtcclxuXHRcdGNvbnN0IGNob2ljZXM6IHN0cmluZ1tdID0gW107XHJcblx0XHRmb3IgKGxldCBpID0gMDsgaSA8IDI2OyBpKyspIHtcclxuXHRcdFx0Y29uc3QgbGV0dGVyID0gU3RyaW5nLmZyb21DaGFyQ29kZSg5NyArIGkpO1xyXG5cdFx0XHRjaG9pY2VzLnB1c2goYCg/Oj5cXFxccyo+XFxcXHMqKCR7bGV0dGVyfSlcXFxcKS4qXFxcXHMqKT9gKTtcclxuXHRcdH1cclxuXHRcdHJldHVybiBuZXcgUmVnRXhwKGNob2ljZXMuam9pbihcIlwiKSk7XHJcblx0fVxyXG5cclxuXHRwcml2YXRlIGdlbmVyYXRlQ2FsbG91dE1hdGNoaW5nQW5zd2VyUmVnZXgoKTogUmVnRXhwIHtcclxuXHRcdGNvbnN0IHBhaXJzOiBzdHJpbmdbXSA9IFtdO1xyXG5cdFx0Zm9yIChsZXQgaSA9IDA7IGkgPCAxMzsgaSsrKSB7XHJcblx0XHRcdHBhaXJzLnB1c2goYCg/Oj5cXFxccyo+XFxcXHMqKFthLW1dXFxcXClcXFxccyotKz5cXFxccypbbi16XVxcXFwpKVxcXFxzKik/YCk7XHJcblx0XHR9XHJcblx0XHRyZXR1cm4gbmV3IFJlZ0V4cChwYWlycy5qb2luKFwiXCIpKTtcclxuXHR9XHJcblxyXG5cdHByaXZhdGUgZ2VuZXJhdGVTcGFjZWRSZXBldGl0aW9uQ2hvaWNlc1JlZ2V4KCk6IFJlZ0V4cCB7XHJcblx0XHRjb25zdCBjaG9pY2VzOiBzdHJpbmdbXSA9IFtdO1xyXG5cdFx0Zm9yIChsZXQgaSA9IDA7IGkgPCAyNjsgaSsrKSB7XHJcblx0XHRcdGNvbnN0IGxldHRlciA9IFN0cmluZy5mcm9tQ2hhckNvZGUoOTcgKyBpKTtcclxuXHRcdFx0Y2hvaWNlcy5wdXNoKGAoPzoke2xldHRlcn1cXFxcKVxcXFxzKiguKylcXFxccyopP2ApO1xyXG5cdFx0fVxyXG5cdFx0cmV0dXJuIG5ldyBSZWdFeHAoY2hvaWNlcy5qb2luKFwiXCIpKTtcclxuXHR9XHJcblxyXG5cdHByaXZhdGUgZ2VuZXJhdGVTcGFjZWRSZXBldGl0aW9uQ2hvaWNlc0Fuc3dlclJlZ2V4KCk6IFJlZ0V4cCB7XHJcblx0XHRjb25zdCBjaG9pY2VzOiBzdHJpbmdbXSA9IFtdO1xyXG5cdFx0Zm9yIChsZXQgaSA9IDA7IGkgPCAyNjsgaSsrKSB7XHJcblx0XHRcdGNvbnN0IGxldHRlciA9IFN0cmluZy5mcm9tQ2hhckNvZGUoOTcgKyBpKTtcclxuXHRcdFx0Y2hvaWNlcy5wdXNoKGAoPzooJHtsZXR0ZXJ9KVxcXFwpLipcXFxccyopP2ApO1xyXG5cdFx0fVxyXG5cdFx0cmV0dXJuIG5ldyBSZWdFeHAoY2hvaWNlcy5qb2luKFwiXCIpKTtcclxuXHR9XHJcblxyXG5cdHByaXZhdGUgZ2VuZXJhdGVTcGFjZWRSZXBldGl0aW9uTWF0Y2hpbmdBbnN3ZXJSZWdleCgpOiBSZWdFeHAge1xyXG5cdFx0Y29uc3QgcGFpcnM6IHN0cmluZ1tdID0gW107XHJcblx0XHRmb3IgKGxldCBpID0gMDsgaSA8IDEzOyBpKyspIHtcclxuXHRcdFx0cGFpcnMucHVzaChgKD86KFthLW1dXFxcXClcXFxccyotKz5cXFxccypbbi16XVxcXFwpKVxcXFxzKik/YCk7XHJcblx0XHR9XHJcblx0XHRyZXR1cm4gbmV3IFJlZ0V4cChwYWlycy5qb2luKFwiXCIpKTtcclxuXHR9XHJcblxyXG5cdHByaXZhdGUgbWF0Y2hNdWx0aXBsZUNob2ljZVNlbGVjdEFsbFRoYXRBcHBseShmaWxlQ29udGVudHM6IHN0cmluZywgcGF0dGVybjogUmVnRXhwKTogdm9pZCB7XHJcblx0XHRjb25zdCBtYXRjaGVzID0gZmlsZUNvbnRlbnRzLm1hdGNoQWxsKHBhdHRlcm4pO1xyXG5cdFx0Zm9yIChjb25zdCBtYXRjaCBvZiBtYXRjaGVzKSB7XHJcblx0XHRcdGNvbnN0IG9wdGlvbnMgPSBtYXRjaC5zbGljZSgyLCAyOCkuZmlsdGVyKG9wdGlvbiA9PiB0eXBlb2Ygb3B0aW9uICE9PSBcInVuZGVmaW5lZFwiKTtcclxuXHRcdFx0Y29uc3QgYW5zd2VyID0gbWF0Y2guc2xpY2UoMjgpLmZpbHRlcihsZXR0ZXIgPT4gdHlwZW9mIGxldHRlciAhPT0gXCJ1bmRlZmluZWRcIik7XHJcblx0XHRcdGlmIChvcHRpb25zLmxlbmd0aCA9PT0gMCB8fCBhbnN3ZXIubGVuZ3RoID09PSAwIHx8IGFuc3dlci5sZW5ndGggPiBvcHRpb25zLmxlbmd0aCkgY29udGludWU7XHJcblx0XHRcdGlmIChhbnN3ZXIubGVuZ3RoID09PSAxKSB7XHJcblx0XHRcdFx0dGhpcy5xdWl6LnB1c2goe1xyXG5cdFx0XHRcdFx0cXVlc3Rpb246IG1hdGNoWzFdLFxyXG5cdFx0XHRcdFx0b3B0aW9uczogb3B0aW9ucyxcclxuXHRcdFx0XHRcdGFuc3dlcjogYW5zd2VyWzBdLnRvTG93ZXJDYXNlKCkuY2hhckNvZGVBdCgwKSAtIFwiYVwiLmNoYXJDb2RlQXQoMClcclxuXHRcdFx0XHR9IGFzIE11bHRpcGxlQ2hvaWNlKVxyXG5cdFx0XHR9IGVsc2Uge1xyXG5cdFx0XHRcdHRoaXMucXVpei5wdXNoKHtcclxuXHRcdFx0XHRcdHF1ZXN0aW9uOiBtYXRjaFsxXSxcclxuXHRcdFx0XHRcdG9wdGlvbnM6IG9wdGlvbnMsXHJcblx0XHRcdFx0XHRhbnN3ZXI6IGFuc3dlci5tYXAobGV0dGVyID0+IGxldHRlci50b0xvd2VyQ2FzZSgpLmNoYXJDb2RlQXQoMCkgLSBcImFcIi5jaGFyQ29kZUF0KDApKVxyXG5cdFx0XHRcdH0gYXMgU2VsZWN0QWxsVGhhdEFwcGx5KVxyXG5cdFx0XHR9XHJcblx0XHR9XHJcblx0fVxyXG5cclxuXHRwcml2YXRlIG1hdGNoTWF0Y2hpbmcoZmlsZUNvbnRlbnRzOiBzdHJpbmcsIHBhdHRlcm46IFJlZ0V4cCk6IHZvaWQge1xyXG5cdFx0Y29uc3QgbWF0Y2hlcyA9IGZpbGVDb250ZW50cy5tYXRjaEFsbChwYXR0ZXJuKTtcclxuXHRcdGZvciAoY29uc3QgbWF0Y2ggb2YgbWF0Y2hlcykge1xyXG5cdFx0XHRjb25zdCBsZWZ0T3B0aW9ucyA9IG1hdGNoLnNsaWNlKDIsIDE1KS5maWx0ZXIob3B0aW9uID0+IHR5cGVvZiBvcHRpb24gIT09IFwidW5kZWZpbmVkXCIpO1xyXG5cdFx0XHRjb25zdCByaWdodE9wdGlvbnMgPSBtYXRjaC5zbGljZSgxNSwgMjgpLmZpbHRlcihvcHRpb24gPT4gdHlwZW9mIG9wdGlvbiAhPT0gXCJ1bmRlZmluZWRcIik7XHJcblx0XHRcdGNvbnN0IGFuc3dlcjogeyBsZWZ0T3B0aW9uOiBzdHJpbmcsIHJpZ2h0T3B0aW9uOiBzdHJpbmcgfVtdID0gW107XHJcblx0XHRcdG1hdGNoLnNsaWNlKDI4KS5maWx0ZXIob3B0aW9uID0+IHR5cGVvZiBvcHRpb24gIT09IFwidW5kZWZpbmVkXCIpLmZvckVhY2gocGFpciA9PiB7XHJcblx0XHRcdFx0Y29uc3QgW2xlZnQsIHJpZ2h0XSA9IHBhaXIuc3BsaXQoL1xccyotKz5cXHMqLyk7XHJcblx0XHRcdFx0Y29uc3QgbGVmdEluZGV4ID0gbGVmdC50b0xvd2VyQ2FzZSgpLmNoYXJDb2RlQXQoMCkgLSBcImFcIi5jaGFyQ29kZUF0KDApO1xyXG5cdFx0XHRcdGNvbnN0IHJpZ2h0SW5kZXggPSByaWdodC50b0xvd2VyQ2FzZSgpLmNoYXJDb2RlQXQoMCkgLSBcIm5cIi5jaGFyQ29kZUF0KDApO1xyXG5cdFx0XHRcdGFuc3dlci5wdXNoKHsgbGVmdE9wdGlvbjogbGVmdE9wdGlvbnNbbGVmdEluZGV4XSwgcmlnaHRPcHRpb246IHJpZ2h0T3B0aW9uc1tyaWdodEluZGV4XSB9KTtcclxuXHRcdFx0fSk7XHJcblxyXG5cdFx0XHRjb25zdCBsZWZ0TGVuZ3RoID0gbGVmdE9wdGlvbnMubGVuZ3RoO1xyXG5cdFx0XHRjb25zdCByaWdodExlbmd0aCA9IHJpZ2h0T3B0aW9ucy5sZW5ndGg7XHJcblx0XHRcdGlmIChsZWZ0TGVuZ3RoID09PSAwIHx8IHJpZ2h0TGVuZ3RoID09PSAwIHx8IGFuc3dlci5sZW5ndGggPT09IDApIGNvbnRpbnVlO1xyXG5cdFx0XHRpZiAobGVmdExlbmd0aCAhPT0gcmlnaHRMZW5ndGggfHwgbGVmdExlbmd0aCAhPT0gYW5zd2VyLmxlbmd0aCB8fCByaWdodExlbmd0aCAhPT0gYW5zd2VyLmxlbmd0aCkgY29udGludWU7XHJcblxyXG5cdFx0XHR0aGlzLnF1aXoucHVzaCh7XHJcblx0XHRcdFx0cXVlc3Rpb246IG1hdGNoWzFdLFxyXG5cdFx0XHRcdGFuc3dlcjogYW5zd2VyXHJcblx0XHRcdH0gYXMgTWF0Y2hpbmcpO1xyXG5cdFx0fVxyXG5cdH1cclxuXHJcblx0cHJpdmF0ZSBtYXRjaFRydWVGYWxzZUZpbGxJblRoZUJsYW5rU2hvcnRPckxvbmdBbnN3ZXIoZmlsZUNvbnRlbnRzOiBzdHJpbmcsIHBhdHRlcm46IFJlZ0V4cCk6IHZvaWQge1xyXG5cdFx0Y29uc3QgbWF0Y2hlcyA9IGZpbGVDb250ZW50cy5tYXRjaEFsbChwYXR0ZXJuKTtcclxuXHRcdGZvciAoY29uc3QgbWF0Y2ggb2YgbWF0Y2hlcykge1xyXG5cdFx0XHRpZiAobWF0Y2hbMl0udG9Mb3dlckNhc2UoKSA9PT0gXCJ0cnVlXCIgfHwgbWF0Y2hbMl0udG9Mb3dlckNhc2UoKSA9PT0gXCJmYWxzZVwiKSB7XHJcblx0XHRcdFx0dGhpcy5xdWl6LnB1c2goe1xyXG5cdFx0XHRcdFx0cXVlc3Rpb246IG1hdGNoWzFdLFxyXG5cdFx0XHRcdFx0YW5zd2VyOiBtYXRjaFsyXS50b0xvd2VyQ2FzZSgpID09PSBcInRydWVcIlxyXG5cdFx0XHRcdH0gYXMgVHJ1ZUZhbHNlKTtcclxuXHRcdFx0fSBlbHNlIGlmICgvYF8rYC8udGVzdChtYXRjaFsxXSkpIHtcclxuXHRcdFx0XHR0aGlzLnF1aXoucHVzaCh7XHJcblx0XHRcdFx0XHRxdWVzdGlvbjogbWF0Y2hbMV0sXHJcblx0XHRcdFx0XHRhbnN3ZXI6IG1hdGNoWzJdLnNwbGl0KC9cXHMqLFxccysvKVxyXG5cdFx0XHRcdH0gYXMgRmlsbEluVGhlQmxhbmspO1xyXG5cdFx0XHR9IGVsc2Uge1xyXG5cdFx0XHRcdHRoaXMucXVpei5wdXNoKHtcclxuXHRcdFx0XHRcdHF1ZXN0aW9uOiBtYXRjaFsxXSxcclxuXHRcdFx0XHRcdGFuc3dlcjogbWF0Y2hbMl1cclxuXHRcdFx0XHR9IGFzIFNob3J0T3JMb25nQW5zd2VyKTtcclxuXHRcdFx0fVxyXG5cdFx0fVxyXG5cdH1cclxuXHJcblx0cHJpdmF0ZSBlc2NhcGVTcGVjaWFsQ2hhcmFjdGVycyhwYXR0ZXJuOiBzdHJpbmcpOiBSZWdFeHAge1xyXG5cdFx0Y29uc3QgZXNjYXBlZFBhdHRlcm4gPSBwYXR0ZXJuLnJlcGxhY2UoL1suKis/XiR7fSgpfFtcXF1cXFxcXS9nLCBcIlxcXFwkJlwiKTtcclxuXHRcdHJldHVybiBuZXcgUmVnRXhwKGVzY2FwZWRQYXR0ZXJuKTtcclxuXHR9XHJcbn1cclxuIl19