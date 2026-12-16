import type { Preview } from '@storybook/react-vite'
import '../src/styles.css'

const preview: Preview = {
  parameters: {
    backgrounds: { options: { bg: { name: 'Bitlime', value: '#0C1020' } } },
    layout: 'centered',
  },
  initialGlobals: { backgrounds: { value: 'bg' } },
  decorators: [(Story) => <div style={{ width: 358, color: '#EEF2FF', fontFamily: 'Manrope, sans-serif' }}><Story /></div>],
}
export default preview
