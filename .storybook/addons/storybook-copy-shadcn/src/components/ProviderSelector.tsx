import React, { useState, useEffect } from 'react';
import { ChevronDown } from 'lucide-react';
import { Button } from 'storybook/internal/components';

interface ProviderSelectorProps {
  selectedProvider: string;
  onProviderChange: (provider: string) => void;
}

const PROVIDERS = [
  { value: 'npx', label: 'npm' },
  { value: 'bunx', label: 'bun' },
  { value: 'pnpm dlx', label: 'pnpm' },
  { value: 'yarn dlx', label: 'yarn' },
];

export const ProviderSelector: React.FC<ProviderSelectorProps> = ({
  selectedProvider,
  onProviderChange,
}) => {
  const [isOpen, setIsOpen] = useState(false);

  const selectedProviderData = PROVIDERS.find(p => p.value === selectedProvider) || PROVIDERS[0];

  const handleSelect = (provider: string) => {
    onProviderChange(provider);
    setIsOpen(false);
    localStorage.setItem('shadcn-preferred-provider', provider);
  };

  useEffect(() => {
    const savedProvider = localStorage.getItem('shadcn-preferred-provider');
    if (savedProvider && PROVIDERS.some(p => p.value === savedProvider)) {
      onProviderChange(savedProvider);
    }
  }, [onProviderChange]);

  return (
    <div style={{ position: 'relative', display: 'inline-block' }}>
      <Button
        onClick={() => setIsOpen(!isOpen)}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '4px',
          height: '30px',
          padding: '0 8px',
          fontSize: '11px',
          backgroundColor: '#f8fafc',
          border: '1px solid #e2e8f0',
          borderRadius: '5px',
          color: '#1e293b',
          cursor: 'pointer',
          minWidth: '50px',
          justifyContent: 'space-between',
        }}
        onMouseEnter={(e) => {
          e.target.style.backgroundColor = '#f1f5f9';
        }}
        onMouseLeave={(e) => {
          e.target.style.backgroundColor = '#f8fafc';
        }}
      >
        {selectedProviderData.label}
        <ChevronDown size={12} style={{ transition: 'transform 0.2s', transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)' }} />
      </Button>

      {isOpen && (
        <div
          style={{
            position: 'absolute',
            top: '100%',
            left: '0',
            zIndex: 1000,
            backgroundColor: '#ffffff',
            border: '1px solid #e2e8f0',
            borderRadius: '5px',
            boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
            minWidth: '100%',
            marginTop: '2px',
          }}
        >
          {PROVIDERS.map((provider) => (
            <div
              key={provider.value}
              onClick={() => handleSelect(provider.value)}
              style={{
                padding: '6px 12px',
                fontSize: '11px',
                color: '#1e293b',
                cursor: 'pointer',
                backgroundColor: provider.value === selectedProvider ? '#f1f5f9' : 'transparent',
                transition: 'background-color 0.15s',
              }}
              onMouseEnter={(e) => {
                if (provider.value !== selectedProvider) {
                  e.target.style.backgroundColor = '#f8fafc';
                }
              }}
              onMouseLeave={(e) => {
                if (provider.value !== selectedProvider) {
                  e.target.style.backgroundColor = 'transparent';
                }
              }}
            >
              {provider.label}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};