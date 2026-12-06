import { OrganizationSwitcher, Show, UserButton } from "@clerk/nextjs";
import { auth } from "@clerk/nextjs/server";
import { Suspense } from "react";
import { ThemeControl } from "@/app/components/theme-control";
import { serverEnv } from "@/lib/env";

function OrgPanel({
  orgId,
  orgSlug,
}: {
  orgId: string | null;
  orgSlug: string | null;
}) {
  return (
    <section className="border border-border bg-surface">
      <div className="border-b border-border px-3 py-2">
        <h2 className="font-mono text-[11px] uppercase tracking-wide text-muted">
          Organization
        </h2>
      </div>
      <div className="space-y-3 px-3 py-3">
        <dl className="grid grid-cols-[72px_1fr] gap-x-3 gap-y-1 text-xs">
          <dt className="text-muted">id</dt>
          <dd className="font-mono" data-testid="org-id">
            {orgId ?? "none"}
          </dd>
          <dt className="text-muted">slug</dt>
          <dd className="font-mono" data-testid="org-slug">
            {orgSlug ?? "none"}
          </dd>
        </dl>
        <p className="text-xs text-muted">
          Organization is read during server rendering from the session token.
        </p>
      </div>
    </section>
  );
}

async function Workspace() {
  serverEnv();
  const { orgId, orgSlug, userId } = await auth();

  return (
    <main className="grid min-h-[calc(100vh-49px)] grid-cols-[280px_1fr]">
      <aside className="flex flex-col gap-3 border-r border-border bg-surface-muted p-3">
        <OrgPanel orgId={orgId ?? null} orgSlug={orgSlug ?? null} />
        <section className="border border-border bg-surface">
          <div className="border-b border-border px-3 py-2">
            <h2 className="font-mono text-[11px] uppercase tracking-wide text-muted">
              Session
            </h2>
          </div>
          <dl className="grid grid-cols-[72px_1fr] gap-x-3 gap-y-1 px-3 py-3 text-xs">
            <dt className="text-muted">user</dt>
            <dd className="truncate font-mono" title={userId ?? ""}>
              {userId ?? "none"}
            </dd>
          </dl>
        </section>
      </aside>

      <section className="p-4">
        <div className="flex h-full min-h-64 items-center justify-center border border-dashed border-border bg-surface">
          <div className="max-w-md space-y-2 text-center">
            <p className="font-mono text-sm text-foreground">No repository loaded</p>
            <p className="text-xs text-muted">
              Workspace is scoped to the active organization. Repository analysis will
              appear here in a later phase.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}

function WorkspaceFallback() {
  return (
    <main className="grid min-h-[calc(100vh-49px)] grid-cols-[280px_1fr]">
      <aside className="border-r border-border bg-surface-muted p-3">
        <div className="h-32 border border-border bg-surface" />
      </aside>
      <section className="p-4">
        <div className="h-full min-h-64 border border-dashed border-border bg-surface" />
      </section>
    </main>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="flex items-center justify-between gap-4 border-b border-border bg-surface px-4 py-2">
        <div className="flex items-center gap-4">
          <div>
            <div className="font-mono text-sm font-semibold tracking-tight">
              cartograph
            </div>
            <div className="text-[11px] text-muted">
              dependency map from real imports
            </div>
          </div>
          <div className="h-6 w-px bg-border" />
          <Suspense fallback={<div className="h-7 w-44 border border-border bg-surface-muted" />}>
            <OrganizationSwitcher
              hidePersonal={true}
              afterCreateOrganizationUrl="/"
              afterSelectOrganizationUrl="/"
            />
          </Suspense>
        </div>
        <div className="flex items-center gap-4">
          <ThemeControl />
          <Suspense fallback={<div className="h-7 w-7 rounded-full bg-surface-muted" />}>
            <Show when="signed-in">
              <UserButton />
            </Show>
          </Suspense>
        </div>
      </header>

      <Suspense fallback={<WorkspaceFallback />}>
        <Workspace />
      </Suspense>
    </div>
  );
}
