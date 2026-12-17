export interface VideoResource { title: string; url: string; mode?: 'link' | 'embed'; }
export interface ManualResource { title: string; url: string; }
export interface DownloadResource { title: string; url: string; }
export interface ResourceBlock { id: string; activities?: number[]; title: string; description?: string; videos?: VideoResource[]; manuals?: ManualResource[]; concepts?: string[]; tutorNote?: string; warning?: string; downloads?: DownloadResource[]; }
export interface DidacticUnit { slug: string; title: string; activities: number; resources: ResourceBlock[]; }
export interface TrainingUnit { slug: string; code: string; title: string; hours: number; accent: string; units: DidacticUnit[]; }
export interface Module { code: string; title: string; certificate: string; trainingUnits: TrainingUnit[]; }
