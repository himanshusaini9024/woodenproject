// contexts/UIVariantContext.tsx
import { createContext, useContext, ReactNode } from 'react';

interface UIVariantContextType {
  isopenImageUI: boolean;
  uiVariant: string | null;
}

const UIVariantContext = createContext<UIVariantContextType>({
  isopenImageUI: false,
  uiVariant: null,
});

export const useUIVariant = () => {
  const context = useContext(UIVariantContext);
  if (!context) {
    throw new Error('useUIVariant must be used within UIVariantProvider');
  }
  return context;
};

interface UIVariantProviderProps {
  children: ReactNode;
  uiVariant: string | null;
}

export const UIVariantProvider = ({ children, uiVariant }: UIVariantProviderProps) => {
  const isopenImageUI = uiVariant === 'open-image';

  return (
    <UIVariantContext.Provider value={{ isopenImageUI, uiVariant }}>
      {children}
    </UIVariantContext.Provider>
  );
};