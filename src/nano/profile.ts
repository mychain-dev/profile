import type { Application } from '@pritzlaff/nano-core'
import { ProfileEditor } from '../index'
import { app, profile } from './app'

export default app.provider
export const views = { 'mychain/profile': 'mychain-profile-preview' }

class Preview extends ProfileEditor {
  set target(target: { app: Application; runtime: string; pod: string } | undefined) {
    if (!target) return
    const client = target.app.runtime(target.runtime).get(profile.interface, { pod: target.pod })
    const reset = this.connect({
      open: request => client.open(request),
      avatarSource(value) {
        if (!value || /^data:image\/jpeg;base64,[A-Za-z0-9+/]+=*$/.test(value) || URL.parse(value)?.protocol === 'https:') return value
        throw Error('Choose an HTTPS image.')
      },
    })
    const notice = document.createElement('header')
    notice.style.cssText = 'text-align:center;padding:12px;background:#7387df20'
    notice.textContent = 'Local preview · Changes last until reload. No data is published.'
    this.shadowRoot!.prepend(notice)
    reset('laura')
  }
}

if (!customElements.get(views['mychain/profile'])) customElements.define(views['mychain/profile'], Preview)
