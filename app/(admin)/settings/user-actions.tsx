"use client";

import { useActionState, useState } from "react";
import { AlertCircle, CheckCircle2, KeyRound } from "lucide-react";

import { resetUserPassword } from "@/lib/actions/user-management";
import { DeleteUserButton } from "./delete-user-button";
import { PasswordField } from "./password-field";
import { UserRoleSelect } from "./user-role-select";

type UserActionsProps = {
  userId: string;
  userName: string;
  currentRole: string;
};

/** Admin-only actions for another user. The key icon opens a full-row form to set a new password for someone who forgot theirs. */
export function UserActions({ userId, userName, currentRole }: UserActionsProps) {
  const [open, setOpen] = useState(false);
  const [state, action, pending] = useActionState(resetUserPassword, { ok: false, message: "" });

  return (
    <>
      <div className="ml-auto flex items-center gap-1">
        <UserRoleSelect userId={userId} currentRole={currentRole} />
        <button
          aria-expanded={open}
          aria-label={`Reset password for ${userName}`}
          className="grid size-10 place-items-center rounded-full text-[var(--ink-2)] transition hover:bg-black/5 hover:text-[var(--ink)]"
          onClick={() => setOpen(!open)}
          title="Reset password"
          type="button"
        >
          <KeyRound size={16} />
        </button>
        <DeleteUserButton userId={userId} userName={userName} />
      </div>

      {open && (
        <form action={action} className="grid basis-full gap-3 border-t border-black/5 pt-3">
          <input type="hidden" name="userId" value={userId} />
          <p className="ui-hint">
            Set a temporary password for {userName}, then tell them privately. They can change it under Settings after signing in.
          </p>
          <PasswordField label="New password" name="newPassword" placeholder="At least 8 characters" autoComplete="new-password" strength />

          {state.message && (
            <div className={`flex items-start gap-3 ${state.ok ? "ui-alert-success" : "ui-alert-error"}`}>
              {state.ok ? <CheckCircle2 className="shrink-0" size={18} /> : <AlertCircle className="shrink-0" size={18} />}
              <p>{state.message}</p>
            </div>
          )}

          <div className="flex justify-end gap-2">
            <button className="min-h-10 rounded-full px-4 text-sm font-semibold text-[var(--ink-2)] hover:bg-black/5" onClick={() => setOpen(false)} type="button">
              Close
            </button>
            <button className="ui-button-primary min-w-40" disabled={pending} type="submit">
              {pending ? "Resetting…" : "Reset password"}
            </button>
          </div>
        </form>
      )}
    </>
  );
}
