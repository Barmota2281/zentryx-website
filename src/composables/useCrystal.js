import { reactive } from 'vue'

// Общее состояние кристалла-проводника: форма заявки «достраивает» его по шагам (1–4).
export const crystal = reactive({ build: 1 })
