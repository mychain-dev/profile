import { expect, test } from 'bun:test'
import { app } from '../src/nano/app'
import manifest from '../nano.json'

test('the host opens the Profile pod and each deployment owns its edits', async () => {
  expect(manifest.app).toEqual({ ...app.deployment, modules: { mychain: './profile.js' } })
  expect(manifest.outline.pages.workspace.slots.main.pod).toBe('mychain/profile@main/profile')
  const first = await app.deploy()
  const second = await app.deploy()
  try {
    const row = await first.profile.open(null)
    expect((await first.profile.open('laura')).canEdit).toBe(false)
    await first.profile.open({ handle: row.handle, entity: row.entity, previous: row.metadata, change: {
      kind: 'publish', chainId: row.selected!.id, name: 'Laura Green', avatar: '',
      previousDisplay: '', previousPublished: false, publishDisplay: true,
    } })
    expect((await first.profile.open(null)).selected?.display).toContain('Laura Green')
    expect((await second.profile.open(null)).selected?.published).toBe(false)
  } finally {
    await first.app.close()
    await second.app.close()
  }
})
