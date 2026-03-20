const fs = require("fs");
const http = require("http");
const path = require("path");
const {spawn} = require("child_process");

const ROOT_DIR = path.resolve(__dirname, "..", "..");
const STATE_FILE = path.join(__dirname, "dev-server-state.json");
const TEST_URL = "http://127.0.0.1:9000/jest-puppeteer.html";

const waitForUrl = (url, timeoutMs) => new Promise((resolve, reject) => {
    const startedAt = Date.now();

    const tryRequest = () => {
        const request = http.get(url, (response) => {
            response.resume();
            if (response.statusCode && response.statusCode < 500) {
                resolve(true);
                return;
            }
            response.destroy();
            retry();
        });

        request.on("error", retry);
        request.setTimeout(2000, () => {
            request.destroy();
            retry();
        });
    };

    const retry = () => {
        if (Date.now() - startedAt > timeoutMs) {
            reject(new Error(`Timed out waiting for ${url}`));
            return;
        }
        setTimeout(tryRequest, 1000);
    };

    tryRequest();
});

module.exports = async () => {
    try {
        await waitForUrl(TEST_URL, 1000);
        fs.writeFileSync(STATE_FILE, JSON.stringify({pid: null, reused: true}), "utf8");
        return;
    } catch (error) {
        // No existing dev server, continue to start one for tests.
    }

    const webpackCli = path.join(
        ROOT_DIR,
        "node_modules",
        "webpack-cli",
        "bin",
        "cli.js",
    );
    const child = spawn(process.execPath, [webpackCli, "serve", "--config", "webpack.start.js"], {
        cwd: ROOT_DIR,
        detached: true,
        stdio: "ignore",
        windowsHide: true,
    });

    child.unref();
    fs.writeFileSync(STATE_FILE, JSON.stringify({pid: child.pid, reused: false}), "utf8");
    await waitForUrl(TEST_URL, 120000);
};
