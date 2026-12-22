/** No wallet, storage or upload service. Only the resized pixels leave this element. */
function thumbnail(source: CanvasImageSource, width: number, height: number) {
  const square = Math.min(width, height)
  if (!square) throw Error('No image available yet.')
  const canvas = document.createElement('canvas')
  const ctx = canvas.getContext('2d')!
  // Keep storage and transaction gas bounded even for noisy camera images.
  for (const size of [192, 144, 96, 64]) {
    canvas.width = canvas.height = Math.min(size, square)
    ctx.fillStyle = 'white'
    ctx.fillRect(0, 0, canvas.width, canvas.height)
    ctx.drawImage(source, (width-square)/2, (height-square)/2, square, square, 0, 0, canvas.width, canvas.height)
    const uri = canvas.toDataURL('image/jpeg', .78)
    if (uri.length <= 8000) return uri
  }
  throw Error('Choose a smaller image.')
}

export class AvatarInput extends HTMLElement {
  private root = this.attachShadow({ mode: 'open' })
  private serial = 0
  private stream?: MediaStream
  private image = ''
  private loading = false
  private el<T extends HTMLElement>(selector: string) { return this.root.querySelector<T>(selector)! }
  constructor(private readonly avatarSource: (value: string) => string) {
    super()
    this.root.innerHTML = `<style>
      :host{display:block}fieldset{margin:0;min-width:0;border:none;padding:0}legend{position:absolute;clip-path:inset(50%)}
      div{display:flex;align-items:flex-end;gap:10px;flex-wrap:wrap}
      img,video,#placeholder{object-fit:cover;width:88px;height:88px;border:4px solid Canvas;border-radius:50%;background:light-dark(#eef0ff,#263465)}
      #placeholder{display:grid;place-items:center;font-size:29px;font-weight:700;color:light-dark(#364ac0,#dfe6ff)}
      [hidden],div:has(img:not([hidden])) #placeholder,div:has(video:not([hidden])) #placeholder{display:none!important}
      :host([readonly]) button,:host([readonly]) details,:host([readonly]) small{display:none}
      video{width:160px;height:160px}button,input{font:inherit;border:1px solid #8995aa77;padding:8px;border-radius:8px}
      button{cursor:pointer;color:inherit;background:#8995aa18}input{width:100%;box-sizing:border-box;margin-top:6px}
      details{margin-top:8px}summary{color:var(--ink,inherit);cursor:pointer;font-size:13px;font-weight:600}
      button:hover{background:#8995aa33}#clear{border:none;background:transparent;color:light-dark(#973d28,#ffa690)}
      fieldset.drag{outline:2px dashed var(--ink,#3346cc);outline-offset:5px}
      small{display:block;margin:10px 0}[role=alert]{color:#bf4825}
    </style><fieldset tabindex="0"><legend>Profile image</legend>
    <div><span id="placeholder" aria-hidden="true"></span><img alt="Preview" referrerpolicy="no-referrer" hidden><video autoplay muted playsinline hidden></video>
    <input type="file" accept="image/*" hidden><button type="button">Upload</button>
    <button type="button" id="camera">Camera</button><button type="button" id="cancel" hidden>Cancel</button>
    <button type="button" id="clear">Remove</button></div>
    <small>Drop or paste a photo here. We crop it to a square and resize it for you.</small>
    <details><summary>Use an image URL</summary><input aria-label="Or link an image" type="url" placeholder="https://www.gravatar.com/avatar/…">
    <small>Only the URL is stored for linked images. The image host receives requests from viewers.</small></details>
    <span role="alert"></span></fieldset>`
    const input = this.el<HTMLInputElement>('input[type=file]')
    const zone = this.el('fieldset')
    this.el('button').onclick = () => input.click()
    input.onchange = () => { void this.load(input.files?.[0]); input.value = '' }
    zone.ondragover = e => { e.preventDefault(); zone.classList.add('drag') }
    zone.ondragleave = () => zone.classList.remove('drag')
    zone.ondrop = e => { e.preventDefault(); zone.classList.remove('drag'); void this.load(e.dataTransfer?.files[0]) }
    zone.onpaste = e => {
      const file = e.clipboardData?.files[0]
      if (file) { e.preventDefault(); void this.load(file) }
    }
    this.el('#camera').onclick = () => this.camera()
    this.el('#cancel').onclick = () => this.stop()
    this.el('#clear').onclick = () => { this.value = '' }
    const url = this.el<HTMLInputElement>('input[type=url]')
    url.oninput = () => { this.stop(); this.image = ''; this.el('img').hidden = true }
    url.onchange = () => {
      try { this.value = this.value } catch (e) { this.error(e) }
    }
  }
  set initials(value: string) {
    this.el('#placeholder').textContent = value.trim().split(/\s+/).slice(0, 2).map(word => Array.from(word)[0]).join('').toUpperCase()
  }
  get value() {
    if (this.loading || this.stream) throw Error('Finish choosing the image first.')
    return this.avatarSource(this.el<HTMLInputElement>('input[type=url]').value.trim() || this.image)
  }
  set value(value: string) {
    this.stop()
    this.image = this.avatarSource(value)
    this.el<HTMLInputElement>('input[type=url]').value = value.startsWith('https:') ? value : ''
    this.el<HTMLDetailsElement>('details').open = value.startsWith('https:')
    const img = this.el<HTMLImageElement>('img')
    this.el('#clear').hidden = img.hidden = !value
    if (value) img.src = this.image
    else img.removeAttribute('src')
    this.el('[role=alert]').textContent = ''
  }
  disconnectedCallback() { this.stop() }
  private stop() {
    this.serial++
    this.loading = false
    this.stream?.getTracks().forEach(track => track.stop())
    this.stream = undefined
    const video = this.el<HTMLVideoElement>('video')
    video.srcObject = null
    video.hidden = this.el('#cancel').hidden = true
    this.el('#camera').textContent = 'Camera'
  }
  private error(e: unknown) { this.stop(); this.el('[role=alert]').textContent = String(e) }
  private async load(file?: File) {
    this.stop()
    const serial = this.serial
    try {
      if (!file?.type.startsWith('image/') || file.size > 16 * 1024 ** 2) throw Error('Choose an image under 16 MB.')
      this.loading = true
      const bitmap = await createImageBitmap(file)
      try { if (serial === this.serial) this.value = thumbnail(bitmap, bitmap.width, bitmap.height) }
      finally { bitmap.close() }
    } catch (e) { if (serial === this.serial) this.error(e) }
  }
  private async camera() {
    const video = this.el<HTMLVideoElement>('video')
    if (this.stream) {
      try { this.value = thumbnail(video, video.videoWidth, video.videoHeight) }
      catch (e) { this.error(e) }
      return
    }
    this.stop()
    const serial = this.serial
    this.loading = true
    this.el('#cancel').hidden = false
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user' } })
      if (serial !== this.serial) { stream.getTracks().forEach(t => t.stop()); return }
      this.stream = stream
      video.srcObject = stream
      video.hidden = false
      this.el('#camera').textContent = 'Take photo'
    } catch (e) { if (serial === this.serial) this.error(e) }
  }
}
customElements.define('mychain-avatar-input', AvatarInput)
