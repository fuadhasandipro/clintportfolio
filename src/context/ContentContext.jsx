import React, { createContext, useContext } from 'react';
import * as defaultData from '../data/content';

const ContentContext = createContext(null);


export function ContentProvider({ children }) {
  return (
    <ContentContext.Provider
      value={{
        content: defaultData,
        updateContent: () => { },
        isAdmin: false,
        showAdminTrigger: false,
        setShowAdminTrigger: () => { },
        isEditMode: false,
        setIsEditMode: () => { },
        login: () => ({ success: false, message: 'Static mode enabled.' }),
        logout: () => { },
        saveToCloudflare: async () => { },
        isSaving: false,
        saveStatus: null,
        r2Status: { connected: false, bucket: '', publicUrl: '' },
        resetToDefault: () => { },
      }}
    >
      {children}
    </ContentContext.Provider>
  );
}

export function useContent() {
  const ctx = useContext(ContentContext);
  if (!ctx) {
    throw new Error('useContent must be used within ContentProvider');
  }
  return ctx;
}
