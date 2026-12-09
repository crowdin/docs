import { pluginCollapsibleSections } from '@expressive-code/plugin-collapsible-sections';

/**
 * Code blocks follow the Raven tokens: the frame, borders and fonts use the same CSS variables as the
 * rest of the theme (see src/style/global.css), the syntax colors come from the GitHub themes.
 * @type {import('@astrojs/starlight/expressive-code').StarlightExpressiveCodeOptions}
 */
export default {
  plugins: [pluginCollapsibleSections()],
  themes: ['github-dark-default', 'github-light-default'],
  useStarlightDarkModeSwitch: true,
  useStarlightUiThemeColors: true,
  styleOverrides: {
    borderRadius: 'var(--crowdin-border-radius-default)',
    borderColor: 'var(--crowdin-border-color)',
    borderWidth: 'var(--crowdin-border-width-default)',
    codeFontFamily: 'var(--crowdin-font-family-monospace)',
    codeFontSize: 'var(--crowdin-font-size-13)',
    codeLineHeight: 'var(--crowdin-line-height-20)',
    codeBackground: 'var(--crowdin-level-1-bg)',
    codeForeground: 'var(--crowdin-title-color)',
    uiFontFamily: 'var(--docs-font-body)',
    uiFontSize: 'var(--crowdin-font-size-13)',
    uiFontWeight: 'var(--crowdin-font-weight-medium)',
    focusBorder: 'var(--crowdin-primary)',
    scrollbarThumbColor: 'var(--crowdin-gray-02)',
    scrollbarThumbHoverColor: 'var(--crowdin-gray-03)',
    frames: {
      shadowColor: 'transparent',
      editorBackground: 'var(--crowdin-level-1-bg)',
      editorTabBarBackground: 'var(--crowdin-level-0-bg)',
      editorTabBarBorderBottomColor: 'var(--crowdin-border-color)',
      editorActiveTabBackground: 'var(--crowdin-level-1-bg)',
      editorActiveTabForeground: 'var(--crowdin-title-color)',
      editorActiveTabIndicatorTopColor: 'transparent',
      editorActiveTabIndicatorBottomColor: 'var(--crowdin-level-1-bg)',
      terminalBackground: 'var(--crowdin-level-1-bg)',
      terminalTitlebarBackground: 'var(--crowdin-level-0-bg)',
      terminalTitlebarBorderBottomColor: 'var(--crowdin-border-color)',
      terminalTitlebarForeground: 'var(--crowdin-text-muted)',
      terminalTitlebarDotsForeground: 'var(--crowdin-gray-03)',
      terminalTitlebarDotsOpacity: '1',
      inlineButtonForeground: 'var(--crowdin-body-color)',
      inlineButtonBackground: 'var(--crowdin-gray-02)',
      inlineButtonBorder: 'var(--crowdin-gray-02)',
      tooltipSuccessBackground: 'var(--crowdin-primary)',
      tooltipSuccessForeground: 'var(--crowdin-primary-foreground)',
    },
  },
};
