import React, { memo, useCallback, useState } from 'react';
import { type API } from 'storybook/manager-api';
import { CommandBlock } from './CommandBlock';

export const Tool = memo(function CopyCommandTool({ api }: { api: API }) {
  const [selectedProvider, setSelectedProvider] = useState(() => {
    return localStorage.getItem('shadcn-preferred-provider') || 'npx';
  });

  const handleProviderChange = (provider: string) => {
    console.log('Tool: handleProviderChange called with provider:', provider);
    setSelectedProvider(provider);
  };

  const generateCommand = useCallback((provider: string = selectedProvider) => {
    try {
      console.log('CopyCommandTool: API methods available =', Object.keys(api));

      // Try different methods to get story data
      let storyData = null;

      // Method 1: getCurrentStoryData
      storyData = api.getCurrentStoryData?.();
      console.log('CopyCommandTool: getCurrentStoryData() =', storyData);

      // Method 2: try getUrlState if available
      if (!storyData) {
        const urlState = api.getUrlState?.();
        console.log('CopyCommandTool: getUrlState() =', urlState);
        if (urlState?.storyId) {
          // Extract story name from URL
          const storyId = urlState.storyId;
          console.log('CopyCommandTool: storyId =', storyId);

          // Parse storyId like "ui-accordion--default" to get component name
          const match = storyId.match(/^([a-zA-Z0-9-]+)--/);
          console.log('CopyCommandTool: Regex match =', match);
          if (match && match[1]) {
            const componentBase = match[1]; // Keep the dashes as they are
            console.log('CopyCommandTool: componentBase =', componentBase);
            const componentName = `${componentBase}-story`;
            console.log('CopyCommandTool: Extracted componentName =', componentName);

            const baseUrl = window.location.origin;
            const command = `${provider} shadcn@latest add ${baseUrl}/registry/${componentName}`;
            console.log('CopyCommandTool: Generated command =', command);
            return command;
          }
        }
      }

      // Method 3: try to get story data from global Storybook API
      if (!storyData) {
        console.log('CopyCommandTool: Trying global Storybook API');
        const globalStoryData = (window as any).__STORYBOOK_CLIENT_API__?.getData?.();
        console.log('CopyCommandTool: global storyData =', globalStoryData);
      }

      // Original method fallback
      if (storyData?.title) {
        // Extract component name from story title
        // Example: "ui/Button" -> "button-story", "ui/Alert Dialog" -> "alert-dialog-story"
        const parts = storyData.title.split('/');
        const lastPart = parts[parts.length - 1];
        console.log('CopyCommandTool: parts =', parts, 'lastPart =', lastPart);

        if (!lastPart) {
          console.log('CopyCommandTool: No last part found');
          return null;
        }

        // Convert CamelCase to kebab-case and preserve spaces as dashes
        const componentBase = lastPart
          .replace(/([a-z])([A-Z])/g, '$1-$2')  // Add dash before uppercase letters
          .replace(/\s+/g, '-')                 // Replace spaces with dashes
          .toLowerCase();

        const componentName = `${componentBase}-story`;
        console.log('CopyCommandTool: componentName =', componentName);

        // Get base URL
        const baseUrl = window.location.origin;
        const command = `${provider} shadcn@latest add ${baseUrl}/registry/${componentName}`;
        console.log('CopyCommandTool: Generated command =', command);

        return command;
      }

      console.log('CopyCommandTool: Could not generate command from any method');
      return null;
    } catch (err) {
      console.error('CopyCommandTool: Failed to generate command: ', err);
      return null;
    }
  }, [api, selectedProvider]);

  const currentCommand = generateCommand();

  if (!currentCommand) {
    return null; // Don't render anything if we can't generate a command
  }

  // Extract component name from command for the name prop
  const componentName = currentCommand.split('/').pop()?.replace('.json', '') || 'component';

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        marginLeft: 'auto', // Push to the right side
        padding: '0 8px',
      }}
    >
      <CommandBlock
        command={currentCommand}
        name={componentName}
        selectedProvider={selectedProvider}
        onProviderChange={handleProviderChange}
      />
    </div>
  );
});