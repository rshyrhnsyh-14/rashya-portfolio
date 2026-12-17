import clsx, { type ClassValue } from 'clsx'

/** Gabungkan className dengan aman. */
export function cn(...classes: ClassValue[]): string {
  return clsx(...classes)
}
