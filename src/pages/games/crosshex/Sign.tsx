import type { CSSProperties } from 'react'

/** A spell's sign, as the game draws it: one round place on the sheet of all eighty-eight. */
export function Sign({ row, column }: { row: number; column: number }) {
  return (
    <span
      className="ch-sign"
      aria-hidden="true"
      style={{ '--row': row, '--col': column } as CSSProperties}
    />
  )
}
