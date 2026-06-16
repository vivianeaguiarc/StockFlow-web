import type { Meta, StoryObj } from "@storybook/react";

import { Header } from "@/components/layout/Header";

const meta = {
  title: "Layout/Header",
  component: Header,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    nextjs: {
      appDirectory: true,
      navigation: {
        pathname: "/dashboard",
      },
    },
  },
} satisfies Meta<typeof Header>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <div className="min-h-[4rem] bg-background">
      <Header />
    </div>
  ),
};

export const WithMobileMenu: Story = {
  render: () => (
    <div className="min-h-[4rem] bg-background">
      <Header onMenuClick={() => undefined} />
    </div>
  ),
};
