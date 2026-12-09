export interface CanvasSettings {
    backgroundColor: string;
    outerBackgroundColor?: string;
    width: string;
    maxWidth: string;
    fontFamily: string;
    padding?: string;
    spacing?: number;
    mobileScaling?: number; // min 50, max 100
    branding: {
        primary: string;
        secondary: string;
        accent: string;
    };
}

export interface AuthData {
    access_token: string;
    expires_in: number;
    refresh_token: string;
    account: {
        id: string;
        plan: string;
    }
}

export interface SaveDesign {
    body: { blocks: any[] };
    canvasSettings: CanvasSettings;
    name: string;
    category?: string;
    thumbnail?: string;
    description?: string;
    templateId?: string | null;
    version?: string | number | null;
}

export interface SaveContext {
    design: SaveDesign;
    html: string;
    source: 'manual' | 'autosave';
    templateId: string | null;
    version: string | number | null;
    user_id: string | null;
}


export interface SaveResult {
    success: boolean;
    templateId?: string | null;
    version?: string | number | null;
    message?: string;
    error?: string;
    code?: 'VALIDATION' | 'NO_CALLBACK' | 'BACKEND' | 'UNKNOWN';
    /** Kept as a draft (e.g. an autosave): the editor still counts the changes as unsaved. */
    draft?: boolean;
}

export type SaveCallback = (
    design: SaveDesign,
    user_id: string | null,
    context: SaveContext
) => SaveResult | boolean | void | Promise<SaveResult | boolean | void>;

export interface SDKConfig {
    onTokenRefresh: () => Promise<string>;
    accessToken: string;
    user_id: string;
    container: string | HTMLElement;
    mode: 'FULL_EDITOR' | 'DESIGN_ONLY' | 'READ_ONLY';
    theme?: 'light' | 'dark';
    locale?: 'en' | 'es' | 'fr';
    height?: string;
    branding?: {
        logoUrl?: string;
        primaryColor?: string;
        secondaryColor?: string;
        accentColor?: string;
        customCSS?: string;
    };
    mergeTags?: {
        label: string;
        value: string;
    }[];
    portalTarget?: 'container' | 'window';
    autosave?: number;
    warnings?: {
        placeholderImages?: boolean;
    };
    callbacks?: {
        onLoad?: () => void;
        onSave?: SaveCallback;
        onAutoSave?: SaveCallback;
        onExport?: (html: string, user_id?: string | null) => void;
        onImageUpload?: (file: File, user_id?: string | null) => Promise<string>;
        onError?: (error: any, user_id?: string | null) => void;
        onTemplateChange?: (templateId: string, user_id?: string | null) => void;
    };
}

export interface EmailEditorSDK {
    init(config: SDKConfig): Promise<void>;
    save(): Promise<SaveResult>;
    setTemplateId(templateId: string | null, version?: string | number | null): void;
    getTemplateId(): string | null;
    getTemplateVersion(): string | number | null;
    setLocked(locked: boolean, message?: string | null): void;
    isLocked(): boolean;
    isDesignDirty(): boolean;
    exportHtml(callback?: (html: string, user_id?: string | null) => void): any;
    exportMjml(callback?: (mjml: string, user_id?: string | null) => void): any;
    exportJson(callback?: (json: any, user_id?: string | null) => void): any;
    export(options: { format: 'html' | 'json' | 'mjml', minify?: boolean }, callback?: (data: any, user_id?: string | null) => void): any;
    setTheme(theme: 'light' | 'dark'): void;
    setLocale(locale: 'en' | 'es' | 'fr'): void;
    loadDesign(design: {
        blocks?: any[];
        body?: { blocks?: any[] };
        canvasSettings?: CanvasSettings;
        templateSettings?: { name: string, category: string, thumbnail: string, description: string };
        name?: string;
        category?: string;
        thumbnail?: string;
        description?: string;
        templateId?: string | null;
        version?: string | number | null;
    }, options?: {
        /** The design isn't the saved one (e.g. a restored draft): it still counts as unsaved */
        unsaved?: boolean;
    }): void;
    showLoader(): void;
    hideLoader(): void;
    destroy(): void;
}

declare global {
    interface Window {
        hivewrite: EmailEditorSDK;
    }
}
