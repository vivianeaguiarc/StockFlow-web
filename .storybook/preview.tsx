import "../src/app/globals.css";

import { withThemeByClassName } from "@storybook/addon-themes";
import type { Preview, ReactRenderer } from "@storybook/react";

import { ThemeProvider } from "@/providers/theme-provider";
import { ToastProvider } from "@/providers/toast-provider";

import { StorybookProviders } from "./decorators/storybook-providers";

const preview: Preview = {
  parameters: {
    layout: "centered",
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    nextjs: {
      appDirectory: true,
      navigation: {
        pathname: "/dashboard",
      },
    },
  },
  decorators: [
    withThemeByClassName<ReactRenderer>({
      themes: {
        light: "",
        dark: "dark",
      },
      defaultTheme: "light",
      parentSelector: "html",
    }),
    (Story) => (
      <StorybookProviders>
        <ThemeProvider>
          <ToastProvider />
          <div className="min-w-[16rem] bg-background p-4 text-foreground antialiased">
            <Story />
          </div>
        </ThemeProvider>
      </StorybookProviders>
    ),
  ],
};

export default preview;
