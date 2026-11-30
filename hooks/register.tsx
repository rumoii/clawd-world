// clawd-world: a pixel Clawd in the band above the prompt. Work in progress: only /clawd answers so far.
import type { Register } from 'claude-code'

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    await $.command.register({ name: 'clawd', description: 'Talk to Clawd' })
    return next(e)
  })

  on('command.run', { command: 'clawd' }, async () => ({ text: 'Clawd is still moving in. The world is under construction.' }))
}
