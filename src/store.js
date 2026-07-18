import { create } from "zustand";
import { createJSONStorage, devtools, persist } from "zustand/middleware";

const useMyStore = create(
  devtools (
    persist(
      (set, get) => ({
        count: 1,
        name: "huraira",

        increment: () =>
          set((state) => ({
            count: state.count + 1,
          })),

        capitalizeName: () => {
          const { name } = get();

          set({
            name: name.charAt(0).toUpperCase() + name.slice(1),
          });
        },
      }),
      {
        name: "mystore",
        storage: createJSONStorage(() => sessionStorage),
      },
    ),
  ),
);

export default useMyStore;
