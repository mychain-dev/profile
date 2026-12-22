import { AvatarInput } from './avatar'
import { profileFields, type ProfileClient, type ProfileRecord } from './model'
export { profileFields } from './model'
export type { Edit, ProfileClient, ProfileRecord } from './model'

/** Render inside either a standalone element or the host panel's shadow root. */
export function mountProfile(root: ShadowRoot, client: ProfileClient) {
  const el = <T extends HTMLElement = HTMLElement>(selector: string) => root.querySelector<T>(selector)!
  root.innerHTML = `<style>
:host{font:14px/1.4 var(--mychain-font,system-ui);color:CanvasText;display:block;overflow-wrap:anywhere}
*{box-sizing:border-box}[hidden]{display:none!important}
main{padding:16px;container-type:inline-size}
h1,h2,p{margin:0 0 12px}h1{font-size:34px;letter-spacing:-.045em}h2{font-size:18px;letter-spacing:-.02em}
p,small{opacity:.8}small{font-size:13px}section{padding:22px;border:1px solid #8995aa55;border-radius:16px}
input[type=radio]{accent-color:var(--accent,#3346cc)}button:focus-visible{outline:2px solid currentColor;outline-offset:2px}
code{white-space:pre-wrap} [role=alert]:empty{display:none}
.row{display:flex;gap:10px;flex-wrap:wrap;align-items:center;margin-top:16px}
button,input,select{padding:10px 14px;border-radius:10px;border:1px solid #8995aa88;font:inherit;max-width:100%}
button{background:var(--accent,#3346cc);color:white;cursor:pointer;font-weight:600;border:0}
.secondary{background:#8995aa22;color:inherit}button:disabled{opacity:.6;cursor:wait}
label,code,output{display:block}label{margin:10px 0}label input{accent-color:var(--accent,#3346cc)}
input[type=text]{width:100%;margin-top:6px}output{font-weight:650;font-size:16px}output:empty{display:none}

summary{cursor:pointer}details{margin-top:16px}pre{white-space:pre-wrap;font-size:13px}
[role=alert]{color:#c34b20}progress{width:100%;accent-color:var(--accent,#3346cc);margin:6px 0;height:6px}

    main{max-width:43rem;margin:auto;padding:clamp(14px,4%,36px);--line:#8995aa40;--ink:light-dark(#263eb9,#a9bbff)}
    h1{margin:0;font-size:30px}h2{margin:0;font-size:24px}p{margin:5px 0 16px;line-height:1.55}
    .card{overflow:hidden;border-radius:22px;border:1px solid var(--line);box-shadow:0 10px 36px #17255909;margin-top:20px}
    aside{margin:-62px 0 16px}
    .cover{height:88px;background:repeating-radial-gradient(circle at 82% 135%,transparent 0 15px,#ffffff52 16px 17px),
      linear-gradient(108deg,#3546ce,#8188ed 60%,#86ded3)}
    section{padding:22px;border:0;border-radius:0}header{display:flex;justify-content:space-between;align-items:center;gap:8px}
    #intro{text-align:center;padding:0 24px 28px}#intro p{max-width:22rem;margin:10px auto 20px}
    svg{box-sizing:content-box;margin:-38px auto 12px;display:block;padding:16px;background:Canvas;color:var(--ink);border-radius:50%;box-shadow:0 4px 15px #22357515}
    form{display:flex;gap:8px;flex-wrap:wrap}form input{flex:1;min-width:9em}
    fieldset{border:0;padding:0;min-width:0;margin:0}label,summary{font-weight:600}
    input{color:inherit;background:Canvas;font-weight:400}input:focus-visible,button:focus-visible{outline:3px solid #7586ff88;outline-offset:2px}
    .row{margin:0;justify-content:space-between}small{display:block;margin-top:5px;font-weight:400}
    #visibility{border-block:1px solid var(--line);padding:18px 0;margin:20px 0}
    #visibility label{display:flex;align-items:center;gap:10px;margin:0}#visibility small{line-height:1.55}
    #publish{appearance:none;border:0;background:#8995aa88;width:38px;height:23px;padding:3px;margin:0;flex:none;cursor:pointer;border-radius:20px}
    #publish:checked{background:var(--accent,#3346cc)}#publish:before{content:'';display:block;background:white;border-radius:50%;width:17px;height:17px}
    #publish:checked:before{margin-left:auto}
    #badge{padding:5px 10px;border-radius:20px;background:#8995aa22;font-weight:600;font-size:12px}
    #badge.live,output{color:light-dark(#096456,#7ce4cb);background:#22ba901a}
    #save{min-width:9em}#save:disabled{cursor:default}
    #share{margin-top:14px}a,summary,.text{color:var(--ink)}.text{background:none;padding:6px}
    details{margin-top:18px}summary{padding:6px 0}details p{font-size:13px}
    #lookup{padding:16px 0 0}#lookup p{font-size:13px;margin-bottom:10px}
    [role=alert]:not(:empty),output:not(:empty){margin:14px 0 0;padding:12px;border-radius:10px;font-size:14px}
    [role=alert]{background:#ee75541a;color:light-dark(#a63718,#ffb79c)}
    #who{font-size:21px;font-weight:700;letter-spacing:-.025em}
    @container(max-width:380px){section{padding:16px}form>*{width:100%}#save{width:100%}}
  </style><main>
  <header><h1>Profile</h1><button class="text" id="switch" hidden>Switch profile</button></header>
  <fieldset id="actions">
  <div id="start">
    <div class="card"><div class="cover"></div><section id="intro">
      <svg width="38" height="38" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.6" fill="none" aria-hidden="true">
      <circle cx="12" cy="8" r="4"/><path d="M4 21v-2a7 6 0 0 1 7-6h2a7 6 0 0 1 7 6v2" stroke-linecap="round"/></svg>
      <h2>How people see you</h2>
      <p>Choose your photo and display name, then share a link to your profile.</p>
      <button id="mine">Open my profile</button><small>Uses your current wallet and personal chain</small>
    </section></div>
    <section id="lookup"><strong>Look up a username</strong><p>View or manage a directory entry with your current wallet.</p>
      <form><input aria-label="Username" placeholder="Username" required pattern="[a-z0-9\\-]{1,32}" autocapitalize="none">
      <button class="secondary">Open profile</button></form></section>
  </div>
  <div id="body" hidden>
    <div class="card"><div class="cover"></div><section>
      <aside></aside>
      <div class="row"><div><div id="who" dir="auto"></div><small id="source"></small></div><span id="badge"></span></div>
      <p id="notice" hidden></p>
      <label>Display name<input id="name" type="text" maxlength="64" required autocomplete="name"></label>
      <div id="visibility">
        <label><input id="publish" type="checkbox"> Publish my display name and avatar</label>
        <small id="hint"></small>
        <div id="share" class="row" hidden><a id="public" target="_blank" rel="noopener noreferrer">Open public profile ↗</a>
        <button class="secondary" id="copy">Copy link</button></div>
      </div>
      <div id="buttons" class="row"><button class="secondary" id="reset">Discard changes</button><button id="save">Save profile</button></div>
    </section></div>
    <details id="advanced"><summary>Directory settings</summary>
      <label>Identity chain ID (optional)<input type="text" id="identity-chain" placeholder="Owned chain UUID"></label>
      <p>Link an existing public profile here. Its name and photo take precedence over the directory fields above.</p>
      <h2>Chain alias</h2><p id="rules"></p>
      <label>Hosted chain ID<input type="text" id="hosted" placeholder="Chain UUID"></label>
      <label>New chain alias<input type="text" id="new-alias" maxlength="32" autocapitalize="none"></label>
      <button class="secondary" id="alias">Change chain alias</button></details>
    <details><summary>Connection details</summary><small id="connection"></small></details>
  </div></fieldset><p role="alert"></p><output></output></main>`
  const avatar = new AvatarInput(client.avatarSource)
  el('aside').append(avatar)
  const input = (selector: string) => el<HTMLInputElement>(selector)
  const handle = input('form input'), name = input('#name'), publish = input('#publish')
  const identity = input('#identity-chain'), chain = input('#hosted'), alias = input('#new-alias')
  const link = el<HTMLAnchorElement>('#public')
  const body = el('#body'), start = el('#start'), status = el('output')
  const actions = el<HTMLFieldSetElement>('#actions'), save = el<HTMLButtonElement>('#save')
  const advanced = el<HTMLDetailsElement>('#advanced')
  const error = el('[role=alert]')
  type Record = ProfileRecord
  let current: Record | undefined
  let contractOnly = false
  let revision = 0
  const reset = () => {
    revision++
    current = undefined
    avatar.value = ''
    el<HTMLButtonElement>('#switch').disabled = false
    body.hidden = true
    actions.disabled = start.hidden = false
    el('#switch').hidden = true
    error.textContent = status.textContent = ''
    chain.value = alias.value = ''
  }
  const run = async (work: () => Promise<Record>, message = '') => {
    if (actions.disabled) return
    const token = ++revision
    actions.disabled = avatar.inert = true
    el<HTMLButtonElement>('#switch').disabled = true
    error.textContent = ''
    status.textContent = message ? 'Waiting for your wallet…' : 'Opening profile…'
    try {
      const row = await work()
      if (token !== revision) return
      show(row)
      status.textContent = message
    } catch (e) {
      if (token !== revision) return
      status.textContent = ''
      error.textContent = String(e).replace(/^(?:Error: |threw: )+/, '')
    } finally {
      if (token === revision) {
        actions.disabled = false
        el<HTMLButtonElement>('#switch').disabled = false
        if (current) update()
      }
    }
  }
  const update = () => {
    if (!current) return
    const selected = current.selected
    avatar.initials = name.value.trim() || current.handle
    el('#who').textContent = name.value.trim() || (contractOnly ? 'Wallet profile' : '@' + current.handle)
    el('#hint').textContent = selected
      ? publish.checked ? 'Anyone with the link can see your name and photo. Previous versions stay in chain history.'
        : selected.published ? 'Withdrawing hides your public profile. Your saved name and photo stay on your chain.'
        : 'Turn this on when you’re ready to publish. Nothing is shared until you confirm.'
      : identity.value ? 'This controls the directory link only. The linked chain manages its own public access.'
      : 'Anyone can read published fields. Turning this off hides them from the directory.'
    if (contractOnly) el('#badge').textContent = 'On chain'
    else if (selected && selected.published !== publish.checked)
      el('#badge').textContent = publish.checked ? 'Ready to publish' : 'Still public'
    else el('#badge').textContent = !el('#share').hidden ? 'Published' : selected?.published ? 'Public on chain' : 'Unlisted'
    save.textContent = !selected ? 'Save profile' : !publish.checked && selected.published ? 'Withdraw profile'
      : selected.published ? 'Update profile' : 'Publish profile'
    name.readOnly = avatar.inert = !current.canEdit || !!(selected?.published && !publish.checked)
    save.disabled = !!selected && !publish.checked && !selected.published
  }
  const show = (row: Record) => {
    const root = profileFields(row.metadata), selected = row.selected
    const fields = selected?.display ? profileFields(selected.display) : root
    current = row
    start.hidden = true
    body.hidden = false
    el('#switch').hidden = contractOnly
    handle.value = row.handle
    identity.value = typeof root.identityChainId === 'string' ? root.identityChainId : ''
    identity.readOnly = !row.canEdit
    publish.checked = selected ? selected.published : root.publishDisplay === true
    avatar.toggleAttribute('readonly', !row.canEdit)
    publish.disabled = name.readOnly = avatar.inert = !row.canEdit
    const listed = !contractOnly && root.publishDisplay === true && (!selected || (selected.id === identity.value && selected.published))
    el('#share').hidden = !listed
    link.href = row.service === 'https://cloud.mychain.dev'
      ? 'https://mychain.dev/u/' + row.handle : row.service + '/u/' + row.handle + '/profile.json'
    const badge = el('#badge')
    badge.classList.toggle('live', listed)
    name.value = typeof fields.name === 'string' ? fields.name : ''
    avatar.value = typeof fields.avatar === 'string' ? fields.avatar : ''
    el('#source').textContent = contractOnly ? 'Profile · ' + row.entity : '@' + row.handle + ' · ' + (selected ? selected.alias || selected.id : 'Directory')
    el('#connection').textContent = row.service + ' · ' + (selected?.id ?? row.root) + ' · Signed as ' + row.signer
    const notice = el('#notice')
    notice.hidden = row.canEdit && (contractOnly || !!selected || !identity.value)
    notice.textContent = contractOnly ? 'Read only. Editing needs wallet approval and a key in the controlling group.'
      : !row.canEdit ? 'Only the identity owner can edit this profile.'
      : 'Your public profile comes from a linked chain. Open My profile on that chain to edit it.'
    el('#buttons').hidden = !row.canEdit
    el('#rules').textContent = (row.admin ? 'Root admin · 1–32' : 'Owner · 3–32') + ' lowercase letters, digits or hyphens. Dots may separate words.'
    advanced.hidden = contractOnly || !!selected
    advanced.open = row.admin && !row.canEdit
    update()
  }
  el('#switch').onclick = () => { reset(); handle.value = ''; handle.focus() }
  el('#mine').onclick = () => run(() => client.open(null))
  el<HTMLFormElement>('form').onsubmit = e => {
    e.preventDefault()
    void run(() => client.open(handle.value.trim()))
  }
  el('#reset').onclick = () => {
    if (current) show(current)
    error.textContent = status.textContent = ''
  }
  name.oninput = identity.oninput = publish.onchange = update
  el('#copy').onclick = async () => {
    try { await navigator.clipboard.writeText(link.href); status.textContent = 'Link copied' }
    catch { status.textContent = 'Copy this link — ' + link.href }
  }
  for (const id of ['save', 'alias']) {
    el('#' + id).onclick = () => {
      const row = current
      if (!row) return
      const withdraw = row.selected && !publish.checked
      void run(async () => {
        if (id === 'alias' && !chain.value.trim()) throw Error('Enter the hosted chain ID.')
        const change = id === 'alias'
          ? { kind: 'rename' as const, name: alias.value, chainId: chain.value.trim() }
          : contractOnly
            ? { kind: 'metadata' as const, name: name.value, avatar: avatar.value }
          : row.selected
            ? { kind: 'publish' as const, name: name.value, avatar: withdraw ? '' : avatar.value, chainId: row.selected.id,
              previousDisplay: row.selected.display, previousPublished: row.selected.published, publishDisplay: publish.checked }
            : { kind: 'metadata' as const, name: name.value, avatar: avatar.value, identityChainId: identity.value.trim(), publishDisplay: publish.checked }
        return client.open({ handle: row.handle, entity: row.entity, previous: row.metadata, change })
      }, id === 'alias' ? 'Directory updated' : withdraw ? 'Profile withdrawn' : row.selected ? 'Profile published' : 'Profile saved')
    }
  }
  const intro = el('#intro p').textContent
  return (username = '', mode: 'directory' | 'contract' = 'directory') => {
    reset()
    contractOnly = mode === 'contract'
    handle.value = contractOnly ? '' : username
    el('#lookup').hidden = el('#visibility').hidden = contractOnly
    el('#intro p').textContent = contractOnly ? 'Open the profile approved by your wallet.' : intro
    if (contractOnly) void run(() => client.open(null))
  }
}

export class ProfileEditor extends HTMLElement {
  private root = this.attachShadow({ mode: 'open' })
  connect(client: ProfileClient) { return mountProfile(this.root, client) }
}
