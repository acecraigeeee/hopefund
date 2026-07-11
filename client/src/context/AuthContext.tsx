import { createContext, useContext, useState, type ReactNode } from "react";
import type { Role, User } from "../types";

// Mock auth for the demo. Swap for Firebase Auth / Clerk in production:
// the rest of the app only touches this context's interface.
interface AuthCtx {
  user: User | null;
  signIn: (email: string, name?: string, role?: Role) => void;
  signOut: () => void;
}

const Ctx = createContext<AuthCtx>({ user: null, signIn: () => {}, signOut: () => {} });

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() => {
    try {
      const raw = localStorage.getItem("hopefund:user");
      return raw ? (JSON.parse(raw) as User) : null;
    } catch {
      return null;
    }
  });

  const signIn = (email: string, name?: string, role: Role = "donor") => {
    const u: User = {
      email,
      name: name || email.split("@")[0].replace(/[._]/g, " "),
      role,
    };
    localStorage.setItem("hopefund:user", JSON.stringify(u));
    setUser(u);
  };

  const signOut = () => {
    localStorage.removeItem("hopefund:user");
    setUser(null);
  };

  return <Ctx.Provider value={{ user, signIn, signOut }}>{children}</Ctx.Provider>;
}

export const useAuth = () => useContext(Ctx);
