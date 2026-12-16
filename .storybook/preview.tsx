import type { Preview } from '@storybook/react-vite'
import { themes } from 'storybook/theming'
import '../src/styles.css'

const preview: Preview = {
  tags: ['autodocs'],
  parameters: {
    backgrounds: { options: { bg: { name: 'Bitlime', value: '#0C1020' } } },
    layout: 'centered',
    controls: { expanded: true },
    docs: { theme: themes.dark, canvas: { sourceState: 'hidden' } },
  },
  initialGlobals: { backgrounds: { value: 'bg' } },
  decorators: [(Story, ctx) => (
    <div style={{ width: ctx.parameters.wide ? 760 : 358, color: '#EEF2FF', fontFamily: 'Manrope, sans-serif' }}><Story /></div>
  )],
}
export default preview
