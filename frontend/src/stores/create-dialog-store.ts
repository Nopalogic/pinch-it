import { create } from "zustand";

type DialogType = "create" | "update" | "delete" | "share" | null;

type DialogStore<T> = {
  open: DialogType;
  data: T | null;
  setOpen: (type: DialogType, data?: T | null) => void;
  close: () => void;
};

export const createDialogStore = <T>() => {
  return create<DialogStore<T>>((set) => ({
    open: null,
    data: null,
    setOpen: (type, data = null) => set({ open: type, data }),
    close: () => set({ open: null, data: null }),
  }));
};
