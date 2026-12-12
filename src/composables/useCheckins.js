import { ref, computed } from 'vue'

const STORAGE_KEY = 'christmas-photo:checkins'

function read() {
  try {
    const value = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]')
    return Array.isArray(value) ? value.filter((id) => typeof id === 'string') : []
  } catch (e) {
    return []
  }
}

// 模块级单例：进度与查看态保持同步
const checkins = ref(read())

export function useCheckins() {
  const checkedCount = computed(() => checkins.value.length)

  function isChecked(id) {
    return checkins.value.includes(id)
  }

  function check(id) {
    if (checkins.value.includes(id)) return false
    checkins.value = [...checkins.value, id]
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(checkins.value))
    } catch (e) {
      // 隐私模式等场景下写入失败时仍保留本次会话内的状态
    }
    return true
  }

  return { checkins, checkedCount, isChecked, check }
}
