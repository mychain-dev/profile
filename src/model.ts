export type ProfileRecord = {
  handle: string; entity: string; metadata: string; admin: boolean; canEdit: boolean
  selected?: { id: string; alias: string; display: string; published: boolean }
  root: string; service: string; signer: string
}
export type Edit = {
  handle: string; entity: string; previous: string
  change:
    | { kind: 'rename'; name: string; chainId: string }
    | { kind: 'publish'; name: string; avatar: string; chainId: string; previousDisplay: string; previousPublished: boolean; publishDisplay: boolean }
    | { kind: 'metadata'; name: string; avatar: string; identityChainId?: string; publishDisplay?: boolean }
}
export type ProfileClient = {
  open(request: null | string | Edit): Promise<ProfileRecord>
  avatarSource(value: string): string
}

export function profileFields(raw: string): Record<string, unknown> {
  const fields = JSON.parse(raw || '{}')
  if (!fields || typeof fields !== 'object' || Array.isArray(fields)) throw Error('Expected profile metadata to be a JSON object')
  return fields
}
