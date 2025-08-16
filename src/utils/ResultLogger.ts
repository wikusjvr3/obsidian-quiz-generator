import { App, TFolder, Notice } from "obsidian";

export class ResultLogger {
    private app: App;
    private resultVaultPath = "Test Results";

    constructor(app: App) {
        this.app = app;
    }

    public async save(
        originalNoteName: string,
        score: number,
        total: number,
        percentage: number,
        incorrectAnswers: { question: string; yourAnswer: string; correctAnswer: string; rationale?: string }[],
        duration: string,
        allAnswers: { question: string, userAnswer: string, correctAnswer: string, isCorrect: boolean, rationale?: string }[],
        totalQuizQuestions?: number
    ) {
        const report = this.buildReport(originalNoteName, score, total, percentage, incorrectAnswers, duration, allAnswers, totalQuizQuestions);
        await this.saveReport(originalNoteName, report);
    }

    private buildReport(
        originalNoteName: string,
        score: number,
        total: number,
        percentage: number,
        incorrectAnswers: { question: string; yourAnswer: string; correctAnswer: string; rationale?: string }[],
        duration: string,
        allAnswers: { question: string, userAnswer: string, correctAnswer: string, isCorrect: boolean, rationale?: string }[],
        totalQuizQuestions?: number
    ): string {
        let report = `# Quiz Results for ${originalNoteName}\n\n`;
        report += `**Date:** ${window.moment().format("YYYY-MM-DD HH:mm:ss")}\n`;
        report += `**Score:** ${score}/${total} (${percentage.toFixed(2)}%)\n`;
        report += `**Duration:** ${duration}\n`;
        
        // Add clarification if this is based on completed questions only
        if (totalQuizQuestions && total < totalQuizQuestions) {
            report += `**Note:** Score calculated from ${total} completed questions (out of ${totalQuizQuestions} total questions)\n`;
        }
        report += `\n`;

        if (incorrectAnswers.length > 0) {
            report += "## Incorrect Answers\n";
            for (const incorrect of incorrectAnswers) {
                report += `- **Question:** ${incorrect.question}\n`;
                report += `  - **Your Answer:** ${incorrect.yourAnswer || "Not answered"}\n`;
                report += `  - **Correct Answer:** ${incorrect.correctAnswer}\n`;
                
                // Add rationale if available for learning from mistakes
                if (incorrect.rationale) {
                    report += `  - **Rationale:** ${incorrect.rationale}\n`;
                }
                report += `\n`;
            }
        } else {
            report += "## 🎉 Well done! All answers were correct! 🎉\n\n";
        }

        report += "---\n\n";
        report += "## Correct Answers\n";
        
        // Filter to show only questions that were attempted and answered correctly
        const correctAnswers = allAnswers.filter(answer => answer.isCorrect);
        
        if (correctAnswers.length > 0) {
            correctAnswers.forEach(answer => {
                report += `- **Question:** ${answer.question}\n`;
                report += `  - **Your Answer:** ${answer.userAnswer}\n`;
                report += `  - **Correct Answer:** ${answer.correctAnswer}\n`;
                report += `  - **Result:** Correct ✅\n`;
                
                // Add rationale for reinforcement learning
                if (answer.rationale) {
                    report += `  - **Rationale:** ${answer.rationale}\n`;
                }
                report += `\n`;
            });
        } else {
            report += "No questions were answered correctly.\n\n";
        }

        return report;
    }

    private async saveReport(originalNoteName: string, report: string) {
        await this.ensureResultFolderExists();
        const fileName = `${this.resultVaultPath}/${originalNoteName} - ${window.moment().format("YYYY-MM-DD HH.mm.ss")}.md`;
        try {
            const file = await this.app.vault.create(fileName, report);
			console.log("Quiz results saved successfully:", file.path);
        } catch (error) {
            console.error("Error saving quiz results:", error);
			new Notice("Error saving quiz results. See console for details.");
        }
    }

    private async ensureResultFolderExists() {
        try {
			const folder = this.app.vault.getAbstractFileByPath(this.resultVaultPath);
			if (!folder || !(folder instanceof TFolder)) {
				await this.app.vault.createFolder(this.resultVaultPath);
				console.log("Created 'Test Results' folder.");
			}
		} catch (error) {
			console.error("Error creating 'Test Results' folder:", error);
			new Notice("Error creating 'Test Results' folder. See console for details.");
		}
    }
}
