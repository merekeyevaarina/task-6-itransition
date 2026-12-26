"use client";

import { Heart, MessageSquare } from "lucide-react";
import { useUiStrings } from "../context/LocalesProvider";
import type { ToolbarProps } from "@/types/components";
import { AverageInput } from "./AverageInput";
import { RegionSelect } from "./RegionSelect";
import { SeedInput } from "./SeedInput";
import { ViewSwitch } from "./ViewSwitch";
import styles from "./Toolbar.module.css";

export function Toolbar({ settings, onChange }: ToolbarProps) {
  const text = useUiStrings(settings.locale);

  return (
    <div className={styles.toolbar} role="toolbar">
      <RegionSelect
        label={text.region}
        value={settings.locale}
        onChange={(value) => onChange("locale", value)}
      />
      <SeedInput
        label={text.seed}
        randomLabel={text.randomSeed}
        value={settings.seed}
        onChange={(value) => onChange("seed", value)}
      />
      <AverageInput
        locale={settings.locale}
        label={text.likes}
        icon={<Heart size={14} />}
        value={settings.likes}
        onChange={(value) => onChange("likes", value)}
      />
      <AverageInput
        locale={settings.locale}
        label={text.reviews}
        icon={<MessageSquare size={14} />}
        value={settings.reviews}
        onChange={(value) => onChange("reviews", value)}
      />
      <ViewSwitch
        text={text}
        value={settings.view}
        onChange={(value) => onChange("view", value)}
      />
    </div>
  );
}
