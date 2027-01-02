"use client";
import { useState } from "react";
import { Provider } from "react-redux";
import { createAppStore } from "@/store";

export default function Providers({ children }: { children: React.ReactNode }) {
  const [store] = useState(createAppStore);
  return <Provider store={store}>{children}</Provider>;
}
