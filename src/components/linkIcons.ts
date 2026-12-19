import { AtSign, Code2, Globe } from 'lucide-react'
import type { LinkKind } from '../types/profile'

export const LINK_ICON: Record<LinkKind, typeof Globe> = { linkedin: AtSign, github: Code2, web: Globe }
