# AGENTS.md

## 目标

本仓库当前以 `pi-vditor` 名称进行维护，底层基于 Vditor 进行二次定制开发。AI 在执行任务时，优先保证以下目标：

- 保持现有编辑器能力可用，不随意破坏 `demo`、`dist` 产物流程和公开 API。
- 除非任务明确要求，否则不要把运行时代码中的 `Vditor` 导出名、`vditor-*` 样式类名或类型名整体改成 `pi-vditor`，避免引入兼容性破坏。
- 先理解现有实现，再做定制；避免仅凭猜测修改编辑器核心行为。
- 每次修改后尽量完成最小可行验证，并把结果写清楚。

## 仓库概况

- 这是一个基于 TypeScript、Webpack、Jest 的前端库项目。
- 主要源码目录是 `src/`，示例代码在 `demo/`，测试在 `__test__/`，类型定义相关内容在 `types/`。
- 常用脚本定义于 `package.json`：
  - `npm run start`
  - `npm run build`
  - `npm run lint`
  - `npm test`

## 环境约定

- 推荐优先使用 Node LTS。
- 当前仓库已补充 `legacy-peer-deps=true`，因为现有依赖树在较新的 npm 下会触发旧版 peer dependency 冲突。
- 当前已补充显式 `ajv` 开发依赖，用于稳定 Webpack 构建链路。
- 若重新安装依赖，默认执行 `npm install` 即可；如需跳过 Puppeteer 浏览器下载，可临时设置 `PUPPETEER_SKIP_DOWNLOAD=1`。
- 若涉及 `npm test`，需注意部分测试依赖 Puppeteer，可受本地浏览器环境影响。

## 当前验证状态

截至 2026-03-20，已实际验证：

- `npm install` 可用，但仓库依赖需要 `legacy-peer-deps` 兼容策略。
- `npm run lint` 可通过。
- `npm test` 可通过，当前 Jest + ts-jest 配置已补齐，测试链路可直接使用。
- `npm run build` 可通过。
- `npm run release:check` 可通过，当前会串行执行 `lint -> test -> build -> pack:dry-run`。
- `npm run publish:dry-run` 可通过，可用于发布前模拟校验，不会真正发布。
- 包名已切换为 `pi-vditor`，`npm pack --dry-run` 与 `npm publish --dry-run` 产物名均为 `pi-vditor-3.11.2.tgz`。
- `npm run build` 期间仍会出现 Webpack performance warning，但属于包体积提示，不影响构建成功。
- `npm publish --dry-run` 会提示 `repository` 字段将被 npm 自动纠正为对象结构；这不是阻塞问题，但后续可顺手规范 `package.json` 元数据。

## AI 工作方式

- 修改前先定位相关入口、依赖链路和影响范围。
- 优先做小步修改，避免把“环境修复”“功能开发”“样式调整”混成一次大改。
- 不要随意升级大版本依赖，除非任务明确要求，或为解决已确认的兼容问题且已说明影响。
- 涉及公开配置、导出接口、主题变量、构建产物时，必须说明是否存在兼容性风险。
- 若发现仓库现状与 README、脚本或依赖声明不一致，应优先修正文档或补充说明。

## 定期更新与维护要求

AI 需要把“定期更新和维护”视为默认职责，而不是额外任务。每次进入仓库工作时，至少检查以下内容是否需要更新：

- `README.md`、`AGENTS.md`、脚本说明是否仍与当前仓库一致。
- 依赖安装、`build`、`lint`、关键测试链路是否仍可运行。
- 新增的定制逻辑是否需要补测试、补示例或补文档。
- 若修复了环境问题、版本兼容问题或构建问题，必须同步记录到文档中。

建议维护节奏：

- 在每次完成一批功能定制后，回头检查文档和脚本说明。
- 在调整依赖、构建配置、测试配置后，立即重新验证相关命令。
- 在准备发布、打包或交付前，至少执行一次完整的构建检查。

## 执行与验证

在没有额外限制时，优先按以下顺序验证：

1. `npm run lint`
2. `npm test`
3. `npm run build`
4. `npm run release:check`
5. 需要确认发布产物时执行 `npm run publish:dry-run`

如果某一步无法执行，必须明确说明原因，例如：

- 缺少依赖
- 缺少浏览器或系统能力
- 当前修改不涉及该链路
- 现有仓库本身存在未解决问题

若验证结果发生变化，必须同步更新本文件，不允许让文档状态长期落后于仓库真实状态。

## 输出要求

- 回复统一使用中文。
- 汇报结果时优先说明实际结论：改了什么、验证了什么、还有什么风险。
- 如发现“当前环境并非开箱即用”，要直接说明，不要模糊表达。
