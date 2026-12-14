// 客户端浮层清理守卫。
//
// 不变量：mountUi 里挂到 document.body 的每个顶层节点，disposeMount() 必须回收。
// 理由：切换呈现位置（浮窗⇄侧边栏）和切换语言重建都走同一份 dispose，
// fixed 定位的浮层不会随面板一起消失——漏删就会把旧弹层留在页面上，
// 或留下挂着旧监听的悬挂节点（v2.1.2 的设置弹层即此类回归）。
//
// 边界：只扫 mountUi 自建的 body 级节点，不约束宿主 DOM 和共享 <style>；
// 也不断言「弹窗必须关闭」这类 UX 行为——正常的 Esc / 点外部关闭不走这里。
//
// 零依赖：直接扫源码文本，不需要 DOM 环境。
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

const src = readFileSync(new URL('../src/client/index.js', import.meta.url), 'utf8')

test('disposeMount 回收所有挂到 body 的顶层浮层', () => {
  const appended = [...src.matchAll(/body\.appendChild\(([A-Za-z_$][\w$]*)\)/g)].map((m) => m[1])

  // 目前是 toggle/面板外的 16 个浮层；数量下限防止正则失配后「空测试通过」。
  assert.ok(appended.length >= 10, `预期至少 10 个 body 级浮层，实际识别到 ${appended.length}`)

  const start = src.indexOf('const disposeMount = () => {')
  assert.ok(start >= 0, '未找到 disposeMount')
  const end = src.indexOf('// tab 关闭 / 插件卸载时宿主会 abort', start)
  assert.ok(end > start, '未找到 disposeMount 的结束边界')
  const dispose = src.slice(start, end)

  const missing = appended.filter((name) => !new RegExp(`\\b${name}\\.remove\\(\\)`).test(dispose))
  assert.deepEqual(missing, [], `以下浮层未在 disposeMount 中回收：${missing.join(', ')}`)
})

test('docked 设置弹层用自身标记承接样式（不依赖后代选择器）', () => {
  // 弹层挂在 body、与 [data-dsc-git-docked] 面板是兄弟节点，
  // 后代选择器永远匹配不到；必须靠创建时打在弹层自身的标记。
  assert.match(src, /if \(docked\) gitSettingsBox\.setAttribute\('data-dsc-git-docked-settings', ''\)/)
  assert.match(src, /\[data-dsc-git-settings\]\[data-dsc-git-docked-settings\]\s*\{\s*max-height:/)
  assert.doesNotMatch(src, /\[data-dsc-git\]\[data-dsc-git-docked\]\s\[data-dsc-git-settings\]/)
})

test('CSS 模板字符串没有被注释里的反引号截断', () => {
  // 样式表是 style.textContent = `...` 模板字符串。若在 CSS 注释里写反引号，
  // 字符串会被提前终止：node --check 只做语法解析（可能仍能解析成表达式链），
  // 但 apply() 运行到 style.textContent 赋值时会 ReferenceError，整个面板挂不上。
  const start = src.indexOf('style.textContent = `')
  assert.ok(start >= 0, '未找到 style.textContent 模板字符串起点')
  const end = src.indexOf('document.head.appendChild(style)', start)
  assert.ok(end > start, '未找到样式注入语句，无法确定 CSS 区段')
  const region = src.slice(start, end)
  // 正常形态：开头一个 + 结尾一个，共 2 个。
  const ticks = (region.match(/`/g) ?? []).length
  assert.equal(ticks, 2, `CSS 模板字符串内出现 ${ticks - 2} 个额外反引号，会提前终止字符串`)
})

