"use client";

import { useEffect, useRef } from "react";

import { init } from "flexui-runtime";
import { toast } from "flexui-runtime/toast";

/**
 * Binds the FlexUI runtime to this subtree on mount and disposes it on
 * unmount. Every control below is real: the dialog uses native <dialog>, the
 * menu manages roving focus, and the tabs expose ARIA state.
 */
export function ShowcaseRuntime() {
  const rootRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const dispose = init(rootRef.current ?? document);
    return () => dispose();
  }, []);

  return (
    <div ref={rootRef} className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center gap-3">
        <button type="button" className="fui-btn fui-btn--primary" data-fui-open="#showcase-dialog">
          Open dialog
        </button>

        <button type="button" className="fui-btn fui-btn--outline" data-fui-dropdown="#showcase-menu">
          Account menu
        </button>

        <button type="button" className="fui-btn fui-btn--outline" data-fui-popover="#showcase-popover">
          Shipping details
        </button>

        <button
          type="button"
          className="fui-btn fui-btn--ghost"
          onClick={() =>
            toast({
              variant: "success",
              title: "Workspace created",
              description: "The new workspace is ready to use.",
              duration: 5000,
            })
          }
        >
          Raise a toast
        </button>
      </div>

      <div id="showcase-menu" className="fui-menu" role="menu" hidden>
        <p className="fui-menu-label">Signed in as alex@example.com</p>
        <button type="button" className="fui-menu-item" role="menuitem">
          Profile
        </button>
        <button type="button" className="fui-menu-item" role="menuitem">
          Billing
        </button>
        <hr className="fui-menu-sep" />
        <button type="button" className="fui-menu-item" role="menuitem">
          Sign out
        </button>
      </div>

      <div id="showcase-popover" className="fui-popover" popover="auto">
        <p className="text-sm">Orders over $50 ship free. Delivery takes 2–4 business days.</p>
        <button type="button" className="fui-btn fui-btn--sm" data-fui-popover-close>
          Got it
        </button>
      </div>

      <div className="fui-tabs" data-fui-tabs>
        <div className="fui-tablist" role="tablist" aria-label="Workspace settings">
          <button
            type="button"
            className="fui-tab"
            role="tab"
            id="showcase-tab-general"
            aria-controls="showcase-panel-general"
            aria-selected="true"
          >
            General
          </button>
          <button
            type="button"
            className="fui-tab"
            role="tab"
            id="showcase-tab-members"
            aria-controls="showcase-panel-members"
            aria-selected="false"
          >
            Members
          </button>
          <button
            type="button"
            className="fui-tab"
            role="tab"
            id="showcase-tab-billing"
            aria-controls="showcase-panel-billing"
            aria-selected="false"
          >
            Billing
          </button>
        </div>
        <div
          className="fui-tabpanel"
          role="tabpanel"
          id="showcase-panel-general"
          aria-labelledby="showcase-tab-general"
        >
          <p className="text-sm">Workspace name, region and default time zone.</p>
        </div>
        <div
          className="fui-tabpanel"
          role="tabpanel"
          id="showcase-panel-members"
          aria-labelledby="showcase-tab-members"
          hidden
        >
          <p className="text-sm">Three members have access to this workspace.</p>
        </div>
        <div
          className="fui-tabpanel"
          role="tabpanel"
          id="showcase-panel-billing"
          aria-labelledby="showcase-tab-billing"
          hidden
        >
          <p className="text-sm">The current plan renews on the first of next month.</p>
        </div>
      </div>

      <dialog
        id="showcase-dialog"
        className="fui-dialog"
        data-fui-dialog
        aria-labelledby="showcase-dialog-title"
      >
        <div className="fui-dialog-header">
          <h2 className="fui-dialog-title" id="showcase-dialog-title">
            Invite a teammate
          </h2>
          <button type="button" className="fui-dialog-close" data-fui-close aria-label="Close">
            ×
          </button>
        </div>
        <div className="fui-dialog-body">
          <div className="fui-field">
            <label className="fui-label" htmlFor="showcase-invite-email">
              Email address
            </label>
            <input
              id="showcase-invite-email"
              className="fui-input"
              type="email"
              placeholder="sam@example.com"
            />
            <p className="fui-help">They will receive an invitation to this workspace.</p>
          </div>
        </div>
        <div className="fui-dialog-footer">
          <button type="button" className="fui-btn fui-btn--ghost" data-fui-close>
            Cancel
          </button>
          <button type="button" className="fui-btn fui-btn--primary" data-fui-close>
            Send invite
          </button>
        </div>
      </dialog>
    </div>
  );
}
