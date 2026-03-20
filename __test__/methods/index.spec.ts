import {launchBrowser} from "../util/browser";

declare let vditorTest: any;

describe("use puppeteer to test methods", () => {
    let browser: any;
    let page: any;
    const defaultValue = `下一代的 Markdown 编辑器，为未来而构建
[Vditor](https://github.com/Vanessa219/vditor) 是一款浏览器端的 Markdown 编辑器，使用 TypeScript 实现。`;
    const insertValue = "于是，Vditor 就这样诞生了。";
    const updateValue = "* [Vditor 使用指南](https://ld246.com/article/1549638745630?r=Vanessa)";

    beforeAll(async () => {
        browser = await launchBrowser();
        page = await browser.newPage();
        await Promise.all([
            page.coverage.startJSCoverage(),
            page.coverage.startCSSCoverage(),
        ]);
        await page.goto("http://127.0.0.1:9000/jest-puppeteer.html");
        await page.waitForFunction(() => Boolean((window as any).vditorTest));
        await page.evaluate(() => {
            (window as any).getCurrentEditor = () => {
                return vditorTest.vditor[vditorTest.getCurrentMode()].element;
            };
            (window as any).setCursorToEnd = () => {
                const editor = (window as any).getCurrentEditor();
                const selection = window.getSelection();
                const range = document.createRange();
                range.selectNodeContents(editor);
                range.collapse(false);
                selection.removeAllRanges();
                selection.addRange(range);
            };
        });
    });

    it("method: getValue", async () => {
        const result = await page.evaluate(() => {
            vditorTest.setValue(`下一代的 Markdown 编辑器，为未来而构建
[Vditor](https://github.com/Vanessa219/vditor) 是一款浏览器端的 Markdown 编辑器，使用 TypeScript 实现。`);
            return vditorTest.getValue();
        });
        expect(result).toBe(defaultValue + "\n");
    });

    it("method: insertValue", async () => {
        const result = await page.evaluate(() => {
            vditorTest.setValue(`下一代的 Markdown 编辑器，为未来而构建
[Vditor](https://github.com/Vanessa219/vditor) 是一款浏览器端的 Markdown 编辑器，使用 TypeScript 实现。`);
            (window as any).setCursorToEnd();
            vditorTest.insertValue("于是，Vditor 就这样诞生了。");
            return vditorTest.getValue();
        });
        expect(result).toBe(defaultValue + "\n\n" + insertValue + "\n");
    });

    it("method: focus", async () => {
        const result = await page.evaluate(() => {
            vditorTest.focus();
            return document.activeElement === (window as any).getCurrentEditor();
        });
        expect(result).toBeTruthy();
    });

    it("method: blur", async () => {
        const result = await page.evaluate(() => {
            vditorTest.blur();
            return document.activeElement === (window as any).getCurrentEditor();
        });
        expect(result).toBeFalsy();
    });

    it("method: disabled", async () => {
        const result = await page.evaluate(() => {
            vditorTest.disabled();
            return (window as any).getCurrentEditor().getAttribute("contenteditable");
        });
        expect(result).toBe("false");
    });

    it("method: enable", async () => {
        const result = await page.evaluate(() => {
            vditorTest.enable();
            return (window as any).getCurrentEditor().getAttribute("contenteditable");
        });
        expect(result).toBeTruthy();
    });

    it("method: setValue", async () => {
        const result = await page.evaluate(() => {
            vditorTest.setValue("于是，Vditor 就这样诞生了。");
            return vditorTest.getValue();
        });
        expect(result).toBe(insertValue + "\n");
    });

    it("method: html2md", async () => {
        const result = await page.evaluate(() => {
            return vditorTest.html2md('<a href="https://ld246.com/tag/vditor">讨论区</a>');
        });
        expect(result).toBe("[讨论区](https://ld246.com/tag/vditor)\n");
    });

    it("method: isUploading false", async () => {
        const result = await page.evaluate(() => {
            return vditorTest.isUploading();
        });
        expect(result).toBeFalsy();
    });

    afterAll(async () => {
        if (browser) {
            await browser.close();
        }
    });
});
