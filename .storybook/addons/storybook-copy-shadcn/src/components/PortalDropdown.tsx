import React, { useState, useEffect, useRef } from 'react';
import { ChevronDown } from 'lucide-react';
import { createPortal } from 'react-dom';

interface PortalDropdownProps {
  selectedProvider: string;
  onProviderChange: (provider: string) => void;
  disabled?: boolean;
}

const PROVIDERS = [
  { value: 'npx', label: 'npm' },
  { value: 'bunx', label: 'bun' },
  { value: 'pnpm dlx', label: 'pnpm' },
  { value: 'yarn dlx', label: 'yarn' },
];

export const PortalDropdown: React.FC<PortalDropdownProps> = ({
  selectedProvider,
  onProviderChange,
  disabled = false,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [position, setPosition] = useState({ top: 0, left: 0, width: 0 });
  const buttonRef = useRef<HTMLDivElement>(null);

  const selectedProviderData = PROVIDERS.find(p => p.value === selectedProvider) ?? PROVIDERS[0];

  const handleSelect = (provider: string) => {
    console.log('PortalDropdown: handleSelect called with provider:', provider);
    onProviderChange(provider);
    setIsOpen(false);
    localStorage.setItem('shadcn-preferred-provider', provider);
  };

  const handleClick = () => {
    if (disabled) return;

    if (buttonRef.current) {
      const rect = buttonRef.current.getBoundingClientRect();
      setPosition({
        top: rect.bottom + 2,
        left: rect.left,
        width: rect.width,
      });
    }
    setIsOpen(!isOpen);
  };

  const handleClickOutside = (event: MouseEvent) => {
    if (buttonRef.current && !buttonRef.current.contains(event.target as Node)) {
      setIsOpen(false);
    }
  };

  useEffect(() => {
    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      return () => {
        document.removeEventListener('mousedown', handleClickOutside);
      };
    }
  }, [isOpen]);

  const dropdownContent = isOpen ? (
    <div
      style={{
        position: 'fixed',
        top: `${position.top}px`,
        left: `${position.left}px`,
        width: `${position.width}px`,
        zIndex: 9999,
        backgroundColor: '#ffffff',
        border: '1px solid #e2e8f0',
        borderRadius: '5px',
        boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
      }}
    >
      {PROVIDERS.map((provider) => (
        <div
          key={provider.value}
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            console.log('Dropdown item clicked:', provider.value);
            handleSelect(provider.value);
          }}
          onMouseDown={(e) => {
            e.preventDefault();
            e.stopPropagation();
          }}
          style={{
            padding: '6px 12px',
            fontSize: '11px',
            color: '#1e293b',
            cursor: 'pointer',
            backgroundColor: provider.value === selectedProvider ? '#f1f5f9' : 'transparent',
            transition: 'background-color 0.15s',
            userSelect: 'none',
          }}
          onMouseEnter={(e) => {
            if (provider.value !== selectedProvider) {
              e.currentTarget.style.backgroundColor = '#f8fafc';
            }
          }}
          onMouseLeave={(e) => {
            if (provider.value !== selectedProvider) {
              e.currentTarget.style.backgroundColor = 'transparent';
            }
          }}
        >
          {provider.label}
        </div>
      ))}
    </div>
  ) : null;

  return (
    <>
      <div
        ref={buttonRef}
        onClick={handleClick}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '4px',
          height: '30px',
          padding: '0 8px',
          fontSize: '11px',
          backgroundColor: disabled ? '#f1f5f9' : '#f8fafc',
          border: '1px solid #e2e8f0',
          borderRight: 'none',
          borderRadius: '5px 0 0 5px',
          color: disabled ? '#94a3b8' : '#1e293b',
          cursor: disabled ? 'not-allowed' : 'pointer',
          minWidth: '50px',
          justifyContent: 'space-between',
          userSelect: 'none',
        }}
        onMouseEnter={(e) => {
          if (!disabled) {
            e.currentTarget.style.backgroundColor = '#f1f5f9';
          }
        }}
        onMouseLeave={(e) => {
          if (!disabled) {
            e.currentTarget.style.backgroundColor = '#f8fafc';
          }
        }}
      >
        {selectedProviderData.label}
        <ChevronDown
          size={12}
          style={{
            transition: 'transform 0.2s',
            transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)'
          }}
        />
      </div>
      {createPortal(dropdownContent, document.body)}
    </>
  );
};