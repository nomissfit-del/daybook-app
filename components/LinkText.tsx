import { Fragment } from 'react'

// [label](https://…) or a bare https://… address. Only http(s) ever becomes a link.
const LINK = /\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)|(https?:\/\/[^\s<>)]+[^\s<>).,;:])/g

/** Plain text with its links made clickable */
export default function LinkText({ text }: { text: string }) {
  const parts: React.ReactNode[] = []
  let last = 0
  for (const m of Array.from(text.matchAll(LINK))) {
    const at = m.index ?? 0
    parts.push(<Fragment key={`t${at}`}>{text.slice(last, at)}</Fragment>)
    parts.push(
      <a
        key={`l${at}`}
        href={m[2] ?? m[3]}
        target="_blank"
        rel="noopener noreferrer"
        className="underline text-blue-700 hover:text-blue-900 break-words"
      >
        {m[1] ?? m[3]}
      </a>
    )
    last = at + m[0].length
  }
  parts.push(<Fragment key="end">{text.slice(last)}</Fragment>)
  return <>{parts}</>
}

export function hasLink(text: string): boolean {
  return text.search(LINK) !== -1
}
