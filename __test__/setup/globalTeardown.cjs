const fs = require("fs");
const path = require("path");
const {execFileSync} = require("child_process");

const STATE_FILE = path.join(__dirname, "dev-server-state.json");

module.exports = async () => {
    if (!fs.existsSync(STATE_FILE)) {
        return;
    }

    const {pid, reused} = JSON.parse(fs.readFileSync(STATE_FILE, "utf8"));
    fs.unlinkSync(STATE_FILE);

    if (reused || !pid) {
        return;
    }

    try {
        if (process.platform === "win32") {
            execFileSync("taskkill", ["/PID", String(pid), "/T", "/F"], {stdio: "ignore"});
        } else {
            process.kill(-pid, "SIGTERM");
        }
    } catch (error) {
        // Ignore teardown failures to avoid masking test results.
    }
};
