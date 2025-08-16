import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Component, MarkdownRenderer, Notice } from "obsidian";
import { useEffect, useRef, useState } from "react";
import AnswerInput from "../components/AnswerInput";
const FillInTheBlankQuestion = ({ app, question }) => {
    const [filledBlanks, setFilledBlanks] = useState(Array(question.answer.length).fill(""));
    const questionRef = useRef(null);
    useEffect(() => {
        const generateQuestion = () => {
            let blankIndex = 0;
            return question.question.replace(/`_+`/g, match => {
                if (blankIndex < filledBlanks.length && filledBlanks[blankIndex] === question.answer[blankIndex]) {
                    return filledBlanks[blankIndex++];
                }
                blankIndex++;
                return match;
            });
        };
        if (questionRef.current) {
            questionRef.current.empty();
            const component = new Component();
            generateQuestion().split("\\n").forEach(questionFragment => {
                if (questionRef.current) {
                    MarkdownRenderer.render(app, questionFragment, questionRef.current, "", component);
                }
            });
        }
    }, [app, question, filledBlanks]);
    const handleSubmit = (input) => {
        const normalizedInput = input.toLowerCase().trim();
        const blankIndex = question.answer.findIndex((blank, index) => blank.toLowerCase() === normalizedInput && !filledBlanks[index]);
        if (blankIndex !== -1) {
            setFilledBlanks(prevFilledBlanks => {
                const newFilledBlanks = [...prevFilledBlanks];
                newFilledBlanks[blankIndex] = question.answer[blankIndex];
                return newFilledBlanks;
            });
        }
        else if (normalizedInput === "skip") {
            setFilledBlanks(question.answer);
        }
        else {
            new Notice("Incorrect");
        }
    };
    return (_jsxs("div", { className: "question-container-qg", children: [_jsx("div", { className: "question-qg", ref: questionRef }), _jsxs("div", { className: "input-container-qg", children: [_jsx(AnswerInput, { onSubmit: handleSubmit, disabled: filledBlanks.every(blank => blank.length > 0) }), _jsx("div", { className: "instruction-footnote-qg", children: "Press enter to submit your answer to a blank. Enter \"skip\" to reveal all answers." })] })] }));
};
export default FillInTheBlankQuestion;
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiRmlsbEluVGhlQmxhbmtRdWVzdGlvbi5qcyIsInNvdXJjZVJvb3QiOiIiLCJzb3VyY2VzIjpbIkZpbGxJblRoZUJsYW5rUXVlc3Rpb24udHN4Il0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7QUFBQSxPQUFPLEVBQU8sU0FBUyxFQUFFLGdCQUFnQixFQUFFLE1BQU0sRUFBRSxNQUFNLFVBQVUsQ0FBQztBQUNwRSxPQUFPLEVBQUUsU0FBUyxFQUFFLE1BQU0sRUFBRSxRQUFRLEVBQUUsTUFBTSxPQUFPLENBQUM7QUFFcEQsT0FBTyxXQUFXLE1BQU0sMkJBQTJCLENBQUM7QUFPcEQsTUFBTSxzQkFBc0IsR0FBRyxDQUFDLEVBQUUsR0FBRyxFQUFFLFFBQVEsRUFBK0IsRUFBRSxFQUFFO0lBQ2pGLE1BQU0sQ0FBQyxZQUFZLEVBQUUsZUFBZSxDQUFDLEdBQUcsUUFBUSxDQUFXLEtBQUssQ0FBQyxRQUFRLENBQUMsTUFBTSxDQUFDLE1BQU0sQ0FBQyxDQUFDLElBQUksQ0FBQyxFQUFFLENBQUMsQ0FBQyxDQUFDO0lBQ25HLE1BQU0sV0FBVyxHQUFHLE1BQU0sQ0FBaUIsSUFBSSxDQUFDLENBQUM7SUFFakQsU0FBUyxDQUFDLEdBQUcsRUFBRTtRQUNkLE1BQU0sZ0JBQWdCLEdBQUcsR0FBRyxFQUFFO1lBQzdCLElBQUksVUFBVSxHQUFHLENBQUMsQ0FBQztZQUNuQixPQUFPLFFBQVEsQ0FBQyxRQUFRLENBQUMsT0FBTyxDQUFDLE9BQU8sRUFBRSxLQUFLLENBQUMsRUFBRTtnQkFDakQsSUFBSSxVQUFVLEdBQUcsWUFBWSxDQUFDLE1BQU0sSUFBSSxZQUFZLENBQUMsVUFBVSxDQUFDLEtBQUssUUFBUSxDQUFDLE1BQU0sQ0FBQyxVQUFVLENBQUMsRUFBRSxDQUFDO29CQUNsRyxPQUFPLFlBQVksQ0FBQyxVQUFVLEVBQUUsQ0FBQyxDQUFDO2dCQUNuQyxDQUFDO2dCQUNELFVBQVUsRUFBRSxDQUFDO2dCQUNiLE9BQU8sS0FBSyxDQUFDO1lBQ2QsQ0FBQyxDQUFDLENBQUM7UUFDSixDQUFDLENBQUM7UUFFRixJQUFJLFdBQVcsQ0FBQyxPQUFPLEVBQUUsQ0FBQztZQUN6QixXQUFXLENBQUMsT0FBTyxDQUFDLEtBQUssRUFBRSxDQUFDO1lBQzVCLE1BQU0sU0FBUyxHQUFHLElBQUksU0FBUyxFQUFFLENBQUM7WUFFbEMsZ0JBQWdCLEVBQUUsQ0FBQyxLQUFLLENBQUMsS0FBSyxDQUFDLENBQUMsT0FBTyxDQUFDLGdCQUFnQixDQUFDLEVBQUU7Z0JBQzFELElBQUksV0FBVyxDQUFDLE9BQU8sRUFBRSxDQUFDO29CQUN6QixnQkFBZ0IsQ0FBQyxNQUFNLENBQUMsR0FBRyxFQUFFLGdCQUFnQixFQUFFLFdBQVcsQ0FBQyxPQUFPLEVBQUUsRUFBRSxFQUFFLFNBQVMsQ0FBQyxDQUFDO2dCQUNwRixDQUFDO1lBQ0YsQ0FBQyxDQUFDLENBQUM7UUFDSixDQUFDO0lBQ0YsQ0FBQyxFQUFFLENBQUMsR0FBRyxFQUFFLFFBQVEsRUFBRSxZQUFZLENBQUMsQ0FBQyxDQUFDO0lBRWxDLE1BQU0sWUFBWSxHQUFHLENBQUMsS0FBYSxFQUFFLEVBQUU7UUFDdEMsTUFBTSxlQUFlLEdBQUcsS0FBSyxDQUFDLFdBQVcsRUFBRSxDQUFDLElBQUksRUFBRSxDQUFDO1FBQ25ELE1BQU0sVUFBVSxHQUFHLFFBQVEsQ0FBQyxNQUFNLENBQUMsU0FBUyxDQUMzQyxDQUFDLEtBQUssRUFBRSxLQUFLLEVBQUUsRUFBRSxDQUFDLEtBQUssQ0FBQyxXQUFXLEVBQUUsS0FBSyxlQUFlLElBQUksQ0FBQyxZQUFZLENBQUMsS0FBSyxDQUFDLENBQ2pGLENBQUM7UUFFRixJQUFJLFVBQVUsS0FBSyxDQUFDLENBQUMsRUFBRSxDQUFDO1lBQ3ZCLGVBQWUsQ0FBQyxnQkFBZ0IsQ0FBQyxFQUFFO2dCQUNsQyxNQUFNLGVBQWUsR0FBRyxDQUFDLEdBQUcsZ0JBQWdCLENBQUMsQ0FBQztnQkFDOUMsZUFBZSxDQUFDLFVBQVUsQ0FBQyxHQUFHLFFBQVEsQ0FBQyxNQUFNLENBQUMsVUFBVSxDQUFDLENBQUM7Z0JBQzFELE9BQU8sZUFBZSxDQUFDO1lBQ3hCLENBQUMsQ0FBQyxDQUFDO1FBQ0osQ0FBQzthQUFNLElBQUksZUFBZSxLQUFLLE1BQU0sRUFBRSxDQUFDO1lBQ3ZDLGVBQWUsQ0FBQyxRQUFRLENBQUMsTUFBTSxDQUFDLENBQUM7UUFDbEMsQ0FBQzthQUFNLENBQUM7WUFDUCxJQUFJLE1BQU0sQ0FBQyxXQUFXLENBQUMsQ0FBQztRQUN6QixDQUFDO0lBQ0YsQ0FBQyxDQUFDO0lBRUYsT0FBTyxDQUNOLGVBQUssU0FBUyxFQUFDLHVCQUF1QixhQUNyQyxjQUFLLFNBQVMsRUFBQyxhQUFhLEVBQUMsR0FBRyxFQUFFLFdBQVcsR0FBSSxFQUNqRCxlQUFLLFNBQVMsRUFBQyxvQkFBb0IsYUFDbEMsS0FBQyxXQUFXLElBQUMsUUFBUSxFQUFFLFlBQVksRUFBRSxRQUFRLEVBQUUsWUFBWSxDQUFDLEtBQUssQ0FBQyxLQUFLLENBQUMsRUFBRSxDQUFDLEtBQUssQ0FBQyxNQUFNLEdBQUcsQ0FBQyxDQUFDLEdBQUksRUFDaEcsY0FBSyxTQUFTLEVBQUMseUJBQXlCLG9HQUVsQyxJQUNELElBQ0QsQ0FDTixDQUFDO0FBQ0gsQ0FBQyxDQUFDO0FBRUYsZUFBZSxzQkFBc0IsQ0FBQyIsInNvdXJjZXNDb250ZW50IjpbImltcG9ydCB7IEFwcCwgQ29tcG9uZW50LCBNYXJrZG93blJlbmRlcmVyLCBOb3RpY2UgfSBmcm9tIFwib2JzaWRpYW5cIjtcclxuaW1wb3J0IHsgdXNlRWZmZWN0LCB1c2VSZWYsIHVzZVN0YXRlIH0gZnJvbSBcInJlYWN0XCI7XHJcbmltcG9ydCB7IEZpbGxJblRoZUJsYW5rIH0gZnJvbSBcIi4uLy4uL3V0aWxzL3R5cGVzXCI7XHJcbmltcG9ydCBBbnN3ZXJJbnB1dCBmcm9tIFwiLi4vY29tcG9uZW50cy9BbnN3ZXJJbnB1dFwiO1xyXG5cclxuaW50ZXJmYWNlIEZpbGxJblRoZUJsYW5rUXVlc3Rpb25Qcm9wcyB7XHJcblx0YXBwOiBBcHA7XHJcblx0cXVlc3Rpb246IEZpbGxJblRoZUJsYW5rO1xyXG59XHJcblxyXG5jb25zdCBGaWxsSW5UaGVCbGFua1F1ZXN0aW9uID0gKHsgYXBwLCBxdWVzdGlvbiB9OiBGaWxsSW5UaGVCbGFua1F1ZXN0aW9uUHJvcHMpID0+IHtcclxuXHRjb25zdCBbZmlsbGVkQmxhbmtzLCBzZXRGaWxsZWRCbGFua3NdID0gdXNlU3RhdGU8c3RyaW5nW10+KEFycmF5KHF1ZXN0aW9uLmFuc3dlci5sZW5ndGgpLmZpbGwoXCJcIikpO1xyXG5cdGNvbnN0IHF1ZXN0aW9uUmVmID0gdXNlUmVmPEhUTUxEaXZFbGVtZW50PihudWxsKTtcclxuXHJcblx0dXNlRWZmZWN0KCgpID0+IHtcclxuXHRcdGNvbnN0IGdlbmVyYXRlUXVlc3Rpb24gPSAoKSA9PiB7XHJcblx0XHRcdGxldCBibGFua0luZGV4ID0gMDtcclxuXHRcdFx0cmV0dXJuIHF1ZXN0aW9uLnF1ZXN0aW9uLnJlcGxhY2UoL2BfK2AvZywgbWF0Y2ggPT4ge1xyXG5cdFx0XHRcdGlmIChibGFua0luZGV4IDwgZmlsbGVkQmxhbmtzLmxlbmd0aCAmJiBmaWxsZWRCbGFua3NbYmxhbmtJbmRleF0gPT09IHF1ZXN0aW9uLmFuc3dlcltibGFua0luZGV4XSkge1xyXG5cdFx0XHRcdFx0cmV0dXJuIGZpbGxlZEJsYW5rc1tibGFua0luZGV4KytdO1xyXG5cdFx0XHRcdH1cclxuXHRcdFx0XHRibGFua0luZGV4Kys7XHJcblx0XHRcdFx0cmV0dXJuIG1hdGNoO1xyXG5cdFx0XHR9KTtcclxuXHRcdH07XHJcblxyXG5cdFx0aWYgKHF1ZXN0aW9uUmVmLmN1cnJlbnQpIHtcclxuXHRcdFx0cXVlc3Rpb25SZWYuY3VycmVudC5lbXB0eSgpO1xyXG5cdFx0XHRjb25zdCBjb21wb25lbnQgPSBuZXcgQ29tcG9uZW50KCk7XHJcblxyXG5cdFx0XHRnZW5lcmF0ZVF1ZXN0aW9uKCkuc3BsaXQoXCJcXFxcblwiKS5mb3JFYWNoKHF1ZXN0aW9uRnJhZ21lbnQgPT4ge1xyXG5cdFx0XHRcdGlmIChxdWVzdGlvblJlZi5jdXJyZW50KSB7XHJcblx0XHRcdFx0XHRNYXJrZG93blJlbmRlcmVyLnJlbmRlcihhcHAsIHF1ZXN0aW9uRnJhZ21lbnQsIHF1ZXN0aW9uUmVmLmN1cnJlbnQsIFwiXCIsIGNvbXBvbmVudCk7XHJcblx0XHRcdFx0fVxyXG5cdFx0XHR9KTtcclxuXHRcdH1cclxuXHR9LCBbYXBwLCBxdWVzdGlvbiwgZmlsbGVkQmxhbmtzXSk7XHJcblxyXG5cdGNvbnN0IGhhbmRsZVN1Ym1pdCA9IChpbnB1dDogc3RyaW5nKSA9PiB7XHJcblx0XHRjb25zdCBub3JtYWxpemVkSW5wdXQgPSBpbnB1dC50b0xvd2VyQ2FzZSgpLnRyaW0oKTtcclxuXHRcdGNvbnN0IGJsYW5rSW5kZXggPSBxdWVzdGlvbi5hbnN3ZXIuZmluZEluZGV4KFxyXG5cdFx0XHQoYmxhbmssIGluZGV4KSA9PiBibGFuay50b0xvd2VyQ2FzZSgpID09PSBub3JtYWxpemVkSW5wdXQgJiYgIWZpbGxlZEJsYW5rc1tpbmRleF1cclxuXHRcdCk7XHJcblxyXG5cdFx0aWYgKGJsYW5rSW5kZXggIT09IC0xKSB7XHJcblx0XHRcdHNldEZpbGxlZEJsYW5rcyhwcmV2RmlsbGVkQmxhbmtzID0+IHtcclxuXHRcdFx0XHRjb25zdCBuZXdGaWxsZWRCbGFua3MgPSBbLi4ucHJldkZpbGxlZEJsYW5rc107XHJcblx0XHRcdFx0bmV3RmlsbGVkQmxhbmtzW2JsYW5rSW5kZXhdID0gcXVlc3Rpb24uYW5zd2VyW2JsYW5rSW5kZXhdO1xyXG5cdFx0XHRcdHJldHVybiBuZXdGaWxsZWRCbGFua3M7XHJcblx0XHRcdH0pO1xyXG5cdFx0fSBlbHNlIGlmIChub3JtYWxpemVkSW5wdXQgPT09IFwic2tpcFwiKSB7XHJcblx0XHRcdHNldEZpbGxlZEJsYW5rcyhxdWVzdGlvbi5hbnN3ZXIpO1xyXG5cdFx0fSBlbHNlIHtcclxuXHRcdFx0bmV3IE5vdGljZShcIkluY29ycmVjdFwiKTtcclxuXHRcdH1cclxuXHR9O1xyXG5cclxuXHRyZXR1cm4gKFxyXG5cdFx0PGRpdiBjbGFzc05hbWU9XCJxdWVzdGlvbi1jb250YWluZXItcWdcIj5cclxuXHRcdFx0PGRpdiBjbGFzc05hbWU9XCJxdWVzdGlvbi1xZ1wiIHJlZj17cXVlc3Rpb25SZWZ9IC8+XHJcblx0XHRcdDxkaXYgY2xhc3NOYW1lPVwiaW5wdXQtY29udGFpbmVyLXFnXCI+XHJcblx0XHRcdFx0PEFuc3dlcklucHV0IG9uU3VibWl0PXtoYW5kbGVTdWJtaXR9IGRpc2FibGVkPXtmaWxsZWRCbGFua3MuZXZlcnkoYmxhbmsgPT4gYmxhbmsubGVuZ3RoID4gMCl9IC8+XHJcblx0XHRcdFx0PGRpdiBjbGFzc05hbWU9XCJpbnN0cnVjdGlvbi1mb290bm90ZS1xZ1wiPlxyXG5cdFx0XHRcdFx0UHJlc3MgZW50ZXIgdG8gc3VibWl0IHlvdXIgYW5zd2VyIHRvIGEgYmxhbmsuIEVudGVyIFwic2tpcFwiIHRvIHJldmVhbCBhbGwgYW5zd2Vycy5cclxuXHRcdFx0XHQ8L2Rpdj5cclxuXHRcdFx0PC9kaXY+XHJcblx0XHQ8L2Rpdj5cclxuXHQpO1xyXG59O1xyXG5cclxuZXhwb3J0IGRlZmF1bHQgRmlsbEluVGhlQmxhbmtRdWVzdGlvbjtcclxuIl19