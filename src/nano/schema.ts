import { Type } from 'typebox'

export const edit = Type.Object({
  handle: Type.String(), entity: Type.String(), previous: Type.String(),
  change: Type.Union([
    Type.Object({ kind: Type.Literal('metadata'), name: Type.String(), avatar: Type.String(), identityChainId: Type.Optional(Type.String()), publishDisplay: Type.Optional(Type.Boolean()) }),
    Type.Object({ kind: Type.Literal('publish'), name: Type.String(), avatar: Type.String(), chainId: Type.String(), previousDisplay: Type.String(), previousPublished: Type.Boolean(), publishDisplay: Type.Boolean() }),
    Type.Object({ kind: Type.Literal('rename'), name: Type.String(), chainId: Type.String() }),
  ]),
})
export const record = Type.Object({
  handle: Type.String(), entity: Type.String(), metadata: Type.String(), admin: Type.Boolean(), canEdit: Type.Boolean(),
  selected: Type.Optional(Type.Object({ id: Type.String(), alias: Type.String(), display: Type.String(), published: Type.Boolean() })),
  root: Type.String(), service: Type.String(), signer: Type.String(),
})
export const request = Type.Union([Type.Null(), Type.String(), edit])
