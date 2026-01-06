// 移动端/PC 可靠触发文件选择器
// 说明：部分 iOS/Safari 不允许在 setTimeout / drawer 关闭动画后再调用 input.click()
// 必须尽可能保持在用户点击的同步调用栈内触发。

/**
 * @param {HTMLInputElement | null | undefined} input
 */
export function triggerFilePick(input) {
  if (!input) return;
  // 重置 value，避免重复选择同一文件不触发 change
  try { input.value = ''; } catch (_) {}
  // 同步触发
  input.click();
}

