// src/index.ts
/**
* 宿主半（Node）：纯界面型插件，宿主侧无逻辑。
* 这个空 apply 的作用是让插件进入宿主 Loader 条目；浏览器半通过
* package.json 的 `dsh.client` + `exports["./client"]` 被发现。
*/
function apply() {}
export { apply };
