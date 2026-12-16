import { addons } from 'storybook/manager-api'
import { themes } from 'storybook/theming'

addons.setConfig({ theme: { ...themes.dark, brandTitle: 'Bitlime design system', appBg: '#0C1020', appContentBg: '#0C1020', barBg: '#19203B', colorSecondary: '#D5F24D' } })
