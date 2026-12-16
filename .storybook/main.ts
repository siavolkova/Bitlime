import type { StorybookConfig } from '@storybook/react-vite'

const config: StorybookConfig = {
  stories: ['../src/**/*.mdx', '../src/**/*.stories.tsx'],
  addons: ['@storybook/addon-docs'],
  framework: { name: '@storybook/react-vite', options: {} },
  core: { disableTelemetry: true },
  storySorts: [{ method: 'alphabetical', order: ['Overview', 'Foundations', 'Buttons', 'Badges', 'Inputs', 'Selection', 'Navigation', 'Cards', 'Charts', 'Overlays'] }],
  staticDirs: ['../public'],
}
export default config
