import { Notice } from "obsidian";
import { ChangeEvent, KeyboardEvent, useEffect, useRef, useState } from "react";

interface AnswerInputProps {
	onSubmit: (input: string) => void;
	value: string;
	onInputChange: (value: string) => void;
	clearInputOnSubmit?: boolean;
	disabled?: boolean;
	allowMultiline?: boolean;
}

const AnswerInput = ({ onSubmit, value, onInputChange, clearInputOnSubmit = true, disabled = false, allowMultiline = false }: AnswerInputProps) => {
	const inputRef = useRef<HTMLTextAreaElement>(null);

	useEffect(() => {
		// Auto-focus the input when component mounts and when not disabled
		const timer = setTimeout(() => {
			if (inputRef.current && !disabled) {
				inputRef.current.focus();
				inputRef.current.setSelectionRange(inputRef.current.value.length, inputRef.current.value.length);
			}
		}, 100);
		
		return () => clearTimeout(timer);
	}, [disabled]);

	useEffect(() => {
		// Also try to focus when userInput changes (component updates)
		if (inputRef.current && !disabled) {
			adjustInputHeight();
		}
	}, [value, disabled]);

	const adjustInputHeight = () => {
		if (inputRef.current) {
			inputRef.current.style.height = "auto";
			inputRef.current.style.height = `${inputRef.current.scrollHeight}px`;
		}
	};

	const handleInputChange = (event: ChangeEvent<HTMLTextAreaElement>) => {
		onInputChange(event.target.value);
	};

	const handleKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
		// Only handle Enter key for submission logic, let all other keys pass through normally
		if (event.key !== "Enter") {
			return;
		}

		// For multiline mode: Ctrl+Enter submits, Enter adds newline
		if (allowMultiline) {
			if (!event.ctrlKey) {
				return; // Allow newline unless Ctrl is held
			}
		} else {
			// For single line mode: Shift+Enter adds newline, Enter submits
			if (event.shiftKey) {
				return;
			}
		}

		event.preventDefault();
		if (!value.trim()) {
			new Notice("Input cannot be blank");
			return;
		}

		onSubmit(value);
		if (clearInputOnSubmit || value.toLowerCase().trim() === "skip") {
			onInputChange("");
		}
		// Adjust height after potential input clearing
		setTimeout(adjustInputHeight, 0);
	};

	const handleClick = (event: React.MouseEvent<HTMLTextAreaElement>) => {
		if (inputRef.current && !disabled) {
			inputRef.current.focus();
			inputRef.current.setSelectionRange(inputRef.current.value.length, inputRef.current.value.length);
		}
	};

	return (
		<textarea
			className={`text-area-input-qg ${disabled ? 'text-area-disabled-qg' : ''}`}
			value={value}
			ref={inputRef}
			onChange={handleInputChange}
			onKeyDown={handleKeyDown}
			onClick={handleClick}
			onMouseDown={() => {
				if (inputRef.current && !disabled) {
					inputRef.current.focus();
				}
			}}
			disabled={disabled}
			placeholder={allowMultiline ? "Type your answer (Ctrl+Enter to submit)..." : "Type your answer (Enter to submit)..."}
			rows={1}
			tabIndex={disabled ? -1 : 0}
		/>
	);
};

export default AnswerInput;
