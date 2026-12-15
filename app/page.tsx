import { nanoid } from '@/lib/utils'
import { Chat } from '@/components/chat'

import reference from '../examples/zomi-identity-en-001.json'

export const runtime = 'edge'

export default function IndexPage() {
  const id = nanoid()

  return (
    <>
      <aside className="mx-auto max-w-2xl px-4 py-3 text-sm" aria-label="Zomi translation example">
        <details>
          <summary className="cursor-pointer font-medium">Zomi translation example</summary>
          <p lang="en">{reference.source}</p>
          <p lang="ctd">{reference.reference}</p>
          <p className="text-xs">Reference example — approved by Sianpu (20/20); not live model output.</p>
        </details>
      </aside>
      <Chat id={id} />
    </>
  )
}
