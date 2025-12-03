import React, { useState } from 'react';
import { Copy } from 'lucide-react';
import { Button } from 'storybook/internal/components';
import { PortalDropdown } from './PortalDropdown';

interface CommandBlockProps {
  command: string;
  name: string;
  selectedProvider: string;
  onProviderChange: (provider: string) => void;
}

export const CommandBlock: React.FC<CommandBlockProps> = ({
  command,
  name,
  selectedProvider,
  onProviderChange
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(command);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy command: ', err);
    }
  };

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        padding: '6px 8px', // Added padding above and below
      }}
    >
      <PortalDropdown
        selectedProvider={selectedProvider}
        onProviderChange={onProviderChange}
      />
      <div
        onClick={handleCopy}
        style={{
          flex: 1,
          minWidth: '200px',
          maxWidth: '300px',
          height: '30px', // Slightly smaller height
          padding: '0 10px',
          backgroundColor: copied ? '#10b981' : '#f8fafc',
          border: '1px solid #e2e8f0',
          borderLeft: 'none',
          borderRight: 'none',
          fontSize: '12px', // Slightly smaller font
          fontFamily: 'ui-monospace, SFMono-Regular, "SF Mono", Consolas, "Liberation Mono", Menlo, monospace',
          color: copied ? 'white' : '#1e293b',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          overflow: 'hidden',
          whiteSpace: 'nowrap',
          textOverflow: 'ellipsis',
          transition: 'all 0.15s ease',
        }}
        onMouseEnter={(e) => {
          if (!copied) {
            e.currentTarget.style.backgroundColor = '#f1f5f9';
          }
        }}
        onMouseLeave={(e) => {
          if (!copied) {
            e.currentTarget.style.backgroundColor = '#f8fafc';
          }
        }}
      >
        {copied ? 'Copied!' : command}
      </div>
      <Button
        onClick={handleCopy}
        style={{
          height: '30px', // Match input height
          width: '36px', // Slightly smaller button
          borderRadius: '0 5px 5px 0', // Smaller border radius
          backgroundColor: copied ? '#10b981' : '#f8fafc',
          border: '1px solid #e2e8f0',
          borderLeft: 'none',
          padding: '0',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transition: 'all 0.15s ease',
        }}
        onMouseEnter={(e) => {
          if (!copied) {
            e.target.style.backgroundColor = '#f1f5f9';
          }
        }}
        onMouseLeave={(e) => {
          if (!copied) {
            e.target.style.backgroundColor = '#f8fafc';
          }
        }}
        title="Copy command"
      >
        <Copy size={14} color={copied ? 'white' : '#64748b'} />
      </Button>
    </div>
  );
};