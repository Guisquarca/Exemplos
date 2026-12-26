export const STORAGE_KEY = 'forma-bi-v2'
export const DAY = 86400000
export const clamp = (n, min, max) => Math.min(max, Math.max(min, n))
export const uid = () => globalThis.crypto?.randomUUID?.() || `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`
export const normalize = (s = '') => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim()
export const number = (n, digits = 0) => new Intl.NumberFormat('pt-BR', { maximumFractionDigits: digits }).format(Number(n) || 0)
export const dateKey = (date = new Date()) => new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Sao_Paulo', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date(date))
export const daysAgo = (n) => { const d = new Date(); d.setDate(d.getDate() - n); return dateKey(d) }
export const dateLabel = (date, options = { day: '2-digit', month: 'short' }) => new Intl.DateTimeFormat('pt-BR', { timeZone: 'America/Sao_Paulo', ...options }).format(new Date(date))
export const timeLabel = (date) => new Intl.DateTimeFormat('pt-BR', { timeZone: 'America/Sao_Paulo', hour: '2-digit', minute: '2-digit' }).format(new Date(date))
export const hoursAgo = (date) => Math.max(0, (Date.now() - new Date(date).getTime()) / 3600000)
export const relativeTime = (date) => { const h = hoursAgo(date); return h < 1 ? 'agora' : h < 24 ? `${Math.floor(h)}h atrás` : `${Math.floor(h / 24)}d atrás` }

export const MUSCLES = [
  { id: 'chest', name: 'Peitoral', short: 'Peito', group: 'Peito', base: 48, targets: ['chest'], icon: 'chest' },
  { id: 'lats', name: 'Dorsais', short: 'Dorsais', group: 'Costas', base: 48, targets: ['lats'], icon: 'back' },
  { id: 'middle back', name: 'Costas médias', short: 'Costas', group: 'Costas', base: 48, targets: ['upper-back'], icon: 'back' },
  { id: 'shoulders', name: 'Ombros', short: 'Ombros', group: 'Ombros', base: 42, targets: ['anterior-deltoids', 'lateral-deltoids', 'posterior-deltoids'], icon: 'shoulders' },
  { id: 'biceps', name: 'Bíceps', short: 'Bíceps', group: 'Braços', base: 36, targets: ['biceps'], icon: 'arms' },
  { id: 'triceps', name: 'Tríceps', short: 'Tríceps', group: 'Braços', base: 36, targets: ['triceps'], icon: 'arms' },
  { id: 'quadriceps', name: 'Quadríceps', short: 'Quadríceps', group: 'Pernas', base: 60, targets: ['quadriceps'], icon: 'legs' },
  { id: 'hamstrings', name: 'Posterior de coxa', short: 'Posteriores', group: 'Pernas', base: 60, targets: ['hamstrings'], icon: 'legs' },
  { id: 'glutes', name: 'Glúteos', short: 'Glúteos', group: 'Pernas', base: 48, targets: ['glutes'], icon: 'legs' },
  { id: 'calves', name: 'Panturrilhas', short: 'Panturrilhas', group: 'Pernas', base: 30, targets: ['calves'], icon: 'legs' },
  { id: 'abdominals', name: 'Abdômen', short: 'Abdômen', group: 'Core', base: 30, targets: ['abs'], icon: 'core' },
  { id: 'lower back', name: 'Lombar', short: 'Lombar', group: 'Costas', base: 60, targets: ['lower-back'], icon: 'back' },
  { id: 'traps', name: 'Trapézio', short: 'Trapézio', group: 'Costas', base: 42, targets: ['trapezius'], icon: 'back' },
  { id: 'forearms', name: 'Antebraços', short: 'Antebraços', group: 'Braços', base: 24, targets: ['forearms'], icon: 'arms' },
  { id: 'abductors', name: 'Abdutores', short: 'Abdutores', group: 'Pernas', base: 42, targets: ['abductors'], icon: 'legs' },
  { id: 'adductors', name: 'Adutores', short: 'Adutores', group: 'Pernas', base: 48, targets: ['adductors'], icon: 'legs' },
  { id: 'neck', name: 'Pescoço', short: 'Pescoço', group: 'Outros', base: 36, targets: ['neck'], icon: 'shoulders' },
]
export const muscleById = Object.fromEntries(MUSCLES.map(m => [m.id, m]))
export const muscleName = (id) => muscleById[id]?.name || id
export const fatigueStatus = (n) => n >= 65 ? { label: 'Fadigado', color: '#ff6268', tone: 'red' } : n >= 25 ? { label: 'Recuperando', color: '#f5b85a', tone: 'amber' } : { label: 'Recuperado', color: '#a8dc89', tone: 'green' }
export const defaultRecovery = Object.fromEntries(MUSCLES.map(m => [m.id, m.base]))

export const DEFAULT_WORKOUTS = [
  { id: 'push', name: 'Peito, ombros & tríceps', short: 'A · Empurrar', days: [1, 4], exercises: [
    { id: 'Barbell_Bench_Press_-_Medium_Grip', sets: 4, reps: '8–10', weight: 60, rir: 2, rest: 120 },
    { id: 'Incline_Dumbbell_Press', sets: 3, reps: '10–12', weight: 22, rir: 2, rest: 90 },
    { id: 'Side_Lateral_Raise', sets: 3, reps: '12–15', weight: 8, rir: 2, rest: 60 },
    { id: 'Triceps_Pushdown', sets: 3, reps: '12–15', weight: 25, rir: 2, rest: 60 },
    { id: 'Cable_Crossover', sets: 3, reps: '12–15', weight: 15, rir: 2, rest: 60 },
    { id: 'Dumbbell_Shoulder_Press', sets: 3, reps: '8–10', weight: 18, rir: 2, rest: 90 },
  ]},
  { id: 'pull', name: 'Costas e bíceps', short: 'B · Puxar', days: [2, 5], exercises: [
    { id: 'Pullups', sets: 3, reps: '8–10', weight: 0, rir: 2, rest: 120 },
    { id: 'Seated_Cable_Rows', sets: 4, reps: '10–12', weight: 45, rir: 2, rest: 90 },
    { id: 'One-Arm_Dumbbell_Row', sets: 3, reps: '10–12', weight: 24, rir: 2, rest: 90 },
    { id: 'Barbell_Curl', sets: 3, reps: '8–12', weight: 25, rir: 2, rest: 60 },
    { id: 'Hammer_Curls', sets: 3, reps: '12–15', weight: 12, rir: 2, rest: 60 },
  ]},
  { id: 'legs', name: 'Pernas completas', short: 'C · Pernas', days: [3, 6], exercises: [
    { id: 'Barbell_Squat', sets: 4, reps: '8–10', weight: 80, rir: 2, rest: 150 },
    { id: 'Leg_Press', sets: 3, reps: '10–12', weight: 140, rir: 2, rest: 120 },
    { id: 'Lying_Leg_Curls', sets: 3, reps: '12–15', weight: 35, rir: 2, rest: 75 },
    { id: 'Standing_Calf_Raises', sets: 4, reps: '15–20', weight: 40, rir: 2, rest: 60 },
    { id: 'Crunches', sets: 3, reps: '15–20', weight: 0, rir: 2, rest: 60 },
  ]},
]

export function makeSession(workout, hours = 0, demo = false) {
  const date = new Date(Date.now() - hours * 3600000).toISOString()
  return { id: uid(), workoutId: workout.id, name: workout.name, date, duration: 52, demo, exercises: workout.exercises.map(e => ({ exerciseId: e.id, sets: Array.from({ length: e.sets }, (_, i) => ({ weight: e.weight, reps: typeof e.reps === 'string' ? parseInt(e.reps) : e.reps, rir: e.rir ?? 2, done: true, index: i })) })) }
}

export function initialState() {
  return {
    version: 1, demo: false,
    profile: { name: 'Atleta', sex: 'male', weight: 78.4, height: 178, age: 28, activity: 1.55, bodyFat: null, sleep: 7.5, weeklyTarget: 5 },
    workouts: DEFAULT_WORKOUTS, selectedWorkout: 'push', history: [],
    calories: [], weights: [],
    goals: { weight: null, prs: [] },
    records: [],
    recovery: defaultRecovery,
  }
}

export function loadState() {
  try { const raw = localStorage.getItem(STORAGE_KEY); if (raw) { const parsed = JSON.parse(raw); if (parsed.version === 1 && parsed.profile && Array.isArray(parsed.workouts) && Array.isArray(parsed.history)) return { ...initialState(), ...parsed } } } catch {}
  return initialState()
}
export function saveState(state) { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); return true } catch { return false } }

export function bmr(profile) { return Math.max(0, 10 * Number(profile.weight) + 6.25 * Number(profile.height) - 5 * Number(profile.age) + (profile.sex === 'male' ? 5 : -161)) }
export function tdee(profile) { return Math.round(bmr(profile) * Number(profile.activity || 1.55)) }
export function calorieStatus(value, profile) { const target = tdee(profile); const diff = Number(value) - target; return { target, diff, label: Math.abs(diff) <= 100 ? 'Manutenção aproximada' : diff < 0 ? 'Déficit calórico' : 'Superávit calórico', tone: Math.abs(diff) <= 100 ? 'neutral' : diff < 0 ? 'green' : 'amber' } }
export function estimatedFFMI(profile) { const h = Number(profile.height) / 100; if (h <= 0) return profile.sex === 'male' ? 20 : 17; const fat = profile.bodyFat != null ? Number(profile.bodyFat) : profile.sex === 'male' ? 18 : 25; return clamp((Number(profile.weight) * (1 - fat / 100)) / (h * h) + 6.1 * (1.8 - h), profile.sex === 'male' ? 15 : 12, profile.sex === 'male' ? 32 : 26) }
export function estimate1RM(weight, reps) { if (reps < 1 || reps > 10 || weight <= 0) return null; return Math.round(weight * (1 + reps / 30) * 10) / 10 }
export function sessionVolume(session) { return session.exercises.reduce((sum, e) => sum + e.sets.filter(s => s.done).reduce((v, s) => v + Number(s.weight || 0) * Number(s.reps || 0), 0), 0) }
export const TRAINING_MET = 3.5
export function sessionKcal(session, weightKg) {
  const sets = sessionSets(session)
  const minutes = Number(session.duration) >= 5 ? Number(session.duration) : Math.max(10, sets * 3)
  const kg = Number(weightKg) > 0 ? Number(weightKg) : 70
  return Math.round(TRAINING_MET * 3.5 * kg * minutes / 200)
}
export function sessionSets(session) { return session.exercises.reduce((sum, e) => sum + e.sets.filter(s => s.done).length, 0) }
export function weeklySessions(history, days = 7) { return history.filter(s => hoursAgo(s.date) <= days * 24) }
export function workoutMuscles(workout, exercises) { const ids = new Set(); workout.exercises.forEach(e => { const x = exercises.find(x => x.id === (e.exerciseId || e.id)); if (x) [...x.primaryMuscles, ...x.secondaryMuscles].forEach(m => ids.add(m)) }); return [...ids] }

export function calculateFatigue(history, exercises, recovery = defaultRecovery, sleep = 7.5, now = Date.now()) {
  const values = Object.fromEntries(MUSCLES.map(m => [m.id, 0]))
  const products = Object.fromEntries(MUSCLES.map(m => [m.id, 1]))
  for (const session of history) {
    const elapsed = Math.max(0, (now - new Date(session.date).getTime()) / 3600000)
    if (elapsed > 168) continue
    for (const e of session.exercises) {
      const x = exercises.find(x => x.id === e.exerciseId)
      if (!x) continue
      const done = e.sets.filter(s => s.done)
      if (!done.length) continue
      const avgRir = done.reduce((s, set) => s + Number(set.rir ?? 2), 0) / done.length
      const effort = avgRir <= 0 ? 1.25 : avgRir <= 1 ? 1.1 : avgRir <= 2 ? 1 : .85
      const compound = x.mechanic === 'compound' ? 1.1 : 1
      const sleepFactor = sleep < 6 ? 1.15 : sleep < 7 ? 1.08 : 1
      for (const [muscles, factor] of [[x.primaryMuscles, 1], [x.secondaryMuscles, .5]]) {
        for (const m of muscles) {
          if (!(m in products)) continue
          const hours = Number(recovery[m] || muscleById[m]?.base || 48)
          const initial = clamp(done.length * 13 * effort * compound * sleepFactor * factor, 0, 100)
          const decay = Math.exp(-Math.log(5) * elapsed / hours)
          products[m] *= 1 - initial / 100 * decay
        }
      }
    }
  }
  for (const m of MUSCLES) values[m.id] = Math.round((1 - products[m.id]) * 100)
  return values
}

export function fatigueActivations(fatigue, mode = 'fatigue', lastMuscles = []) {
  const list = []
  if (mode === 'last') {
    for (const m of lastMuscles) for (const target of muscleById[m]?.targets || []) list.push({ muscle: target, activation: 100 })
  } else {
    for (const m of MUSCLES) if (fatigue[m.id] >= 6) for (const target of m.targets) list.push({ muscle: target, activation: fatigue[m.id] })
  }
  return list
}

export function weeklyVolume(history, exercises) {
  const days = Array.from({ length: 7 }, (_, i) => ({ date: daysAgo(6 - i), label: dateLabel(daysAgo(6 - i), { weekday: 'short' }).replace('.', ''), value: 0 }))
  for (const s of history) { const day = days.find(d => d.date === dateKey(s.date)); if (day) day.value += sessionVolume(s) }
  return days
}
export function weeklyMuscleSets(history, exercises) {
  const result = Object.fromEntries(MUSCLES.map(m => [m.id, 0]))
  for (const s of weeklySessions(history)) for (const e of s.exercises) { const x = exercises.find(x => x.id === e.exerciseId); if (!x) continue; const n = e.sets.filter(s => s.done).length; for (const m of x.primaryMuscles) if (m in result) result[m] += n; for (const m of x.secondaryMuscles) if (m in result) result[m] += n * .5 }
  return result
}
export function bestPR(records, exerciseId) { return records.filter(r => r.exerciseId === exerciseId).reduce((best, r) => Math.max(best, estimate1RM(Number(r.weight), Number(r.reps)) || Number(r.weight)), 0) }
export function download(filename, content, type = 'application/json') { const blob = new Blob([content], { type }); const url = URL.createObjectURL(blob); const a = document.createElement('a'); a.href = url; a.download = filename; a.click(); setTimeout(() => URL.revokeObjectURL(url), 1000) }
export function csvCell(value) { return `"${String(value ?? '').replaceAll('"', '""')}"` }

export const SOURCES = [
  { id: 'acsm', type: 'Artigo', title: 'Treinamento de força: posição oficial da ACSM', author: 'ACSM · 2026', note: 'Visão geral de revisões sobre volume, esforço e adaptações em adultos.', url: 'https://acsm.org/science-spotlight-acsm-releases-new-position-stand-on-resistance-training/', tag: 'Treino' },
  { id: 'failure', type: 'Artigo', title: 'Recuperação após treino até a falha', author: 'Morán-Navarro et al. · 2017', note: 'Treinar até a falha aumentou o tempo de recuperação neuromuscular em relação a séries sem falha.', url: 'https://pubmed.ncbi.nlm.nih.gov/28965198/', tag: 'Fadiga' },
  { id: 'doms', type: 'Artigo', title: 'Dor muscular tardia: tratamento e desempenho', author: 'Cheung, Hume & Maxwell · 2003', note: 'Dor não é sinônimo de crescimento; exercícios novos e excêntricos aumentam a dor tardia.', url: 'https://pubmed.ncbi.nlm.nih.gov/12617692/', tag: 'Recuperação' },
  { id: 'mifflin', type: 'Artigo', title: 'Equação de Mifflin–St Jeor', author: 'Mifflin et al. · 1990', note: 'Equação para estimar gasto energético em repouso em adultos saudáveis.', url: 'https://pubmed.ncbi.nlm.nih.gov/2305711/', tag: 'Nutrição' },
  { id: 'review', type: 'Artigo', title: 'Precisão de equações de gasto energético', author: 'Frankenfield et al. · 2005', note: 'Revisão sistemática: Mifflin–St Jeor teve boa precisão, mas erros individuais existem.', url: 'https://pubmed.ncbi.nlm.nih.gov/15883556/', tag: 'Nutrição' },
  { id: 'sleep', type: 'Artigo', title: 'Sono e desempenho esportivo', author: 'Watson · 2017', note: 'Sono adequado é parte da recuperação e pode melhorar desempenho e reduzir riscos.', url: 'https://pubmed.ncbi.nlm.nih.gov/29135639/', tag: 'Recuperação' },
  { id: 'pr', type: 'Artigo', title: 'Validação de equações de 1RM', author: 'Roberts et al. · 2025', note: 'Estimativas variam por exercício; não substituem um teste supervisionado.', url: 'https://pubmed.ncbi.nlm.nih.gov/39495260/', tag: 'Força' },
  { id: 'protein', type: 'Artigo', title: 'Proteína e exercício: posição da ISSN', author: 'Jäger et al. · 2017', note: 'Referência educativa sobre proteína e preservação de massa magra. O app não prescreve dieta.', url: 'https://pubmed.ncbi.nlm.nih.gov/28642676/', tag: 'Nutrição' },
  { id: 'video1', type: 'Vídeo', title: 'Quantas séries por músculo por semana?', author: 'Jeff Nippard · YouTube', note: 'Divulgação educativa; não substitui estudos primários.', url: 'https://www.youtube.com/shorts/fuaQC8fdsoU', tag: 'Educação' },
  { id: 'video2', type: 'Vídeo', title: 'Masterclass sobre construção muscular', author: 'Dr. Mike Israetel · YouTube', note: 'Discussão sobre volume, fadiga e recuperação; referência complementar.', url: 'https://www.youtube.com/watch?v=dfYBMPCA5pg', tag: 'Educação' },
  { id: 'hevy', type: 'Aplicativo', title: 'Hevy: registro de treinos e PRs', author: 'Hevy', note: 'Referência de produto para timer de descanso, séries e histórico; não é evidência clínica.', url: 'https://www.hevyapp.com/', tag: 'Produto' },
  { id: 'strong', type: 'Aplicativo', title: 'Strong: registro e progressão', author: 'Strong', note: 'Referência de produto para histórico e progressão de cargas; não é evidência clínica.', url: 'https://www.strong.app/', tag: 'Produto' },
]
