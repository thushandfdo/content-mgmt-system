export interface UploadedFile {
  id: string;
  name: string;
  size: number;
  type: string;
  uploadedAt: string;
  base64Data: string; // Store file as base64
}

export interface ContentState {
  files: UploadedFile[];
  loading: boolean;
  error: string | null;
}
