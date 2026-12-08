export interface Row { [key: number]: string }
export interface ExternalLink { title: string; url: string; section?: string; domain?: string }
export interface Leaderboard { id: string; category: string; title: string; count: number; snapshot: string; track: string; metric: string; source: string; sources: ExternalLink[]; headers: string[]; rows: string[][] }
export interface ModelUpdate { slug: string; name: string; date: string; vendor: string; status: string; tags: string[]; summary: string; specs: string; selection: string; sources: ExternalLink[] }
export interface Atlas { generatedAt: string; leaderboards: Leaderboard[]; noTop20: { title: string; category: string; whatToCheck: string; reason: string; sources: ExternalLink[] }[]; guideLinks: ExternalLink[]; selectionSections: { heading: string; text: string }[]; updates: ModelUpdate[] }
