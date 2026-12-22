import { ProfileEditor, type ProfileRecord } from './src'

customElements.define('demo-profile', ProfileEditor)
const editor = new ProfileEditor()
document.body.append(editor)
const row: ProfileRecord = {
  handle: 'laura', entity: 'example', metadata: JSON.stringify({ name: 'Laura' }),
  root: 'Preview', service: location.origin, signer: 'Preview', canEdit: true, admin: false,
  selected: { id: 'preview', alias: 'laura-chain', display: '', published: false },
}
const reset = editor.connect({
  avatarSource(value) {
    if (!value || /^data:image\/jpeg;base64,[A-Za-z0-9+/]+=*$/.test(value) || URL.parse(value)?.protocol === 'https:') return value
    throw Error('Choose an HTTPS image.')
  },
  async open(request) {
    if (request === null) return row
    if (typeof request === 'string') {
      if (request !== row.handle) throw Error('Use laura in this preview.')
      return { ...row, selected: undefined, canEdit: false }
    }
    const change = request.change
    if (change.kind !== 'publish') throw Error('Use the connected host to update the directory.')
    row.selected!.display = JSON.stringify({ name: change.name, avatar: change.avatar })
    row.selected!.published = change.publishDisplay
    return row
  },
})
reset('laura')
