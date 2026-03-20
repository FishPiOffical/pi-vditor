import {launchBrowser} from "./browser";

declare let vditorTest: any;

describe("use puppeteer to test getTextareaPosition", () => {
    let browser: any;
    let page: any;
    beforeAll(async () => {
        browser = await launchBrowser();
        page = await browser.newPage();
        await Promise.all([
            page.coverage.startJSCoverage(),
            page.coverage.startCSSCoverage(),
        ]);
        await page.goto("http://127.0.0.1:9000/jest-puppeteer.html");
        await page.waitForFunction(() => Boolean((window as any).vditorTest));
    });

    it("initializes hint element", async () => {
        await page.evaluate(() => {
            vditorTest.setValue("vditorvditorvditorvditorvditorvditorvditorvditorvditorvditorvditorvditor for jest puppeteer :");
        });

        await new Promise((resolve) => setTimeout(resolve, 1000));

        const result = await page.evaluate(() => {
            return {
                className: vditorTest.vditor.hint.element.className,
                exists: Boolean(vditorTest.vditor.hint.element),
            };
        });
        expect(result.exists).toBeTruthy();
        expect(result.className).toContain("vditor-hint");
    });

    afterAll(async () => {
        if (browser) {
            await browser.close();
        }
    });
});
