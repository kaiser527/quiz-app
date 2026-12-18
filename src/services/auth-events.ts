export type AuthEvent = "refresh-failed";

type Listener = (event: AuthEvent) => void;

let listener: Listener | null = null;

export const authEvents = {
  subscribe(callback: Listener) {
    listener = callback;
    return () => {
      listener = null;
    };
  },

  emit(event: AuthEvent) {
    listener?.(event);
  },
};
