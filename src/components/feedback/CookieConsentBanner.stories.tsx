import type { Meta, StoryObj } from "@storybook/react";

import { CookieConsentBanner } from "@/components/privacy/CookieConsentBanner";
import { COOKIE_CONSENT_STORAGE_KEY } from "@/constants/privacy";

const meta = {
  title: "Feedback/CookieConsentBanner",
  component: CookieConsentBanner,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
  },
  beforeEach: () => {
    window.localStorage.removeItem(COOKIE_CONSENT_STORAGE_KEY);
  },
} satisfies Meta<typeof CookieConsentBanner>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <div className="relative min-h-[12rem] bg-background">
      <CookieConsentBanner />
    </div>
  ),
};
