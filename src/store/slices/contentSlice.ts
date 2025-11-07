import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { UploadedFile, ContentState } from '../../types/content.types';
import type { RootState } from '../store';

const STORAGE_KEY = 'cms_uploaded_files';

// Load files from localStorage
const loadFilesFromStorage = (): UploadedFile[] => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch (error) {
    console.error('Error loading files from storage:', error);
    return [];
  }
};

// Save files to localStorage
const saveFilesToStorage = (files: UploadedFile[]): void => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(files));
  } catch (error) {
    console.error('Error saving files to storage:', error);
  }
};

// Initial state
const initialState: ContentState = {
  files: loadFilesFromStorage(),
  loading: false,
  error: null
};

// Slice
const contentSlice = createSlice({
  name: 'content',
  initialState,
  reducers: {
    uploadFile: (state, action: PayloadAction<UploadedFile>) => {
      state.files.push(action.payload);
      saveFilesToStorage(state.files);
      state.error = null;
    },

    deleteFile: (state, action: PayloadAction<string>) => {
      state.files = state.files.filter((file) => file.id !== action.payload);
      saveFilesToStorage(state.files);
      state.error = null;
    },

    clearAllFiles: (state) => {
      state.files = [];
      localStorage.removeItem(STORAGE_KEY);
      state.error = null;
    },

    setError: (state, action: PayloadAction<string>) => {
      state.error = action.payload;
    },

    clearError: (state) => {
      state.error = null;
    }
  }
});

export const { uploadFile, deleteFile, clearAllFiles, setError, clearError } = contentSlice.actions;

// Selectors
export const selectAllFiles = (state: RootState): UploadedFile[] => state.content.files;
export const selectFileById = (state: RootState, id: string): UploadedFile | undefined =>
  state.content.files.find((file) => file.id === id);
export const selectContentError = (state: RootState): string | null => state.content.error;

export default contentSlice.reducer;
