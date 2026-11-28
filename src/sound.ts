// One site-wide player: starting a sound cuts off whatever was still playing,
// so rapid page switching never stacks clips. `file` lives in public/.
let current: HTMLAudioElement | undefined

export function playSound(file: string) {
  current?.pause()
  current = new Audio(import.meta.env.BASE_URL + file)
  current.play().catch(() => {}) // e.g. file blocked or missing; never break navigation over it
}
