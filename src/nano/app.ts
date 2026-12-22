import { Nano } from '@pritzlaff/nano-core'
import { record, request } from './schema'
import type { ProfileRecord } from '../model'

// This fixture is local to each development pod. The MyChain host provides
// the same open action using its current wallet and chain.
export const profile = Nano.create('mychain.Profile')
  .state((): ProfileRecord => ({
    handle: 'laura', entity: 'example', metadata: JSON.stringify({ name: 'Laura' }),
    root: 'Preview', service: 'http://localhost', signer: 'Preview', canEdit: true, admin: false,
    selected: { id: 'preview', alias: 'laura-chain', display: '', published: false },
  }))
  .action('open', request, record, (input, { state }) => {
    if (input === null) return { ...state }
    if (typeof input === 'string') {
      if (input !== state.handle) throw Error('Use laura in this preview.')
      const { selected, ...directory } = state
      return { ...directory, canEdit: false }
    }
    const change = input.change
    if (change.kind !== 'publish') throw Error('Use the connected host to update the directory.')
    state.selected = { ...state.selected!, display: JSON.stringify({ name: change.name, avatar: change.avatar }),
      published: change.publishDisplay }
    return { ...state }
  })

export const app = Nano.app('mychain').use({ profile })
