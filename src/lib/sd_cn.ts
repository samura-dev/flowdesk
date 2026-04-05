import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function sd_cn(...sd_inputs: ClassValue[]) {
  return twMerge(clsx(sd_inputs));
}
