require("../../src/js/lute/lute.min.js");

const globalAny: any = global;

describe("Lute", () => {
    const renderMarkdown = (markdown: string) => {
        const lute = globalAny.Lute.New();
        lute.SetGFMAutoLink(false);
        lute.SetGFMStrikethrough(false);
        lute.SetGFMTable(false);
        lute.SetGFMTaskListItem(false);
        lute.SetSoftBreak2HardBreak(false);
        lute.SetAutoSpace(false);
        lute.SetFixTermTypo(false);
        lute.SetEmoji(false);
        lute.SetYamlFrontMatter(false);
        return lute.MarkdownStr("", markdown);
    };

    it("renders heading", () => {
        expect(renderMarkdown("# Foo\n")).toBe("<h1>Foo</h1>\n");
    });

    it("renders emphasis", () => {
        expect(renderMarkdown("**foo**\n")).toBe("<p><strong>foo</strong></p>\n");
    });

    it("renders fenced code block", () => {
        expect(renderMarkdown("```js\nconsole.log(1)\n```\n")).toBe("<pre><code class=\"language-js\">console.log(1)\n</code></pre>\n");
    });
});
