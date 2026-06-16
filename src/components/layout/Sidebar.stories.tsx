import type { Meta, StoryObj } from "@storybook/react";

import { Sidebar } from "@/components/layout/Sidebar";

const meta = {
  title: "Layout/Sidebar",
  component: Sidebar,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    nextjs: {
      appDirectory: true,
      navigation: {
        pathname: "/products",
      },
    },
  },
} satisfies Meta<typeof Sidebar>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <div className="flex min-h-[32rem] bg-background">
      <Sidebar />
    </div>
  ),
};

export const DashboardActive: Story = {
  parameters: {
    nextjs: {
      navigation: {
        pathname: "/dashboard",
      },
    },
  },
  render: () => (
    <div className="flex min-h-[32rem] bg-background">
      <Sidebar />
    </div>
  ),
};
