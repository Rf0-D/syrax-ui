import { useState } from "react";

import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuGroup,
  DropdownMenuShortcut,
} from "@syrax_cold/syrax-ui";

import Preview from "../components/Preview";

export default function DropdownMenuPage() {
  const [action, setAction] = useState("");
  const [controlledOpen, setControlledOpen] =
    useState(false);

  return (
    <article className="documentation">
      <header className="page-header">
        <span className="breadcrumb">
          Components / DropdownMenu
        </span>

        <h1>DropdownMenu</h1>

        <p>
          Native, accessible and composable action
          menus built with the HTML Popover API.
        </p>
      </header>

      {/* Basic */}

      <Preview
        title="Basic dropdown"
        description="A simple menu with selectable actions."
        code={`<DropdownMenu>
  <DropdownMenuTrigger>
    Options
  </DropdownMenuTrigger>

  <DropdownMenuContent>
    <DropdownMenuItem>Profile</DropdownMenuItem>
    <DropdownMenuItem>Settings</DropdownMenuItem>
    <DropdownMenuItem disabled>
      Notifications
    </DropdownMenuItem>
  </DropdownMenuContent>
</DropdownMenu>`}
      >
        <div className="docs-dropdown-demo">
          <DropdownMenu>
            <DropdownMenuTrigger>
              Options
            </DropdownMenuTrigger>

            <DropdownMenuContent>
              <DropdownMenuItem
                onSelect={() => setAction("Profile")}
              >
                Profile
              </DropdownMenuItem>

              <DropdownMenuItem
                onSelect={() => setAction("Settings")}
              >
                Settings
              </DropdownMenuItem>

              <DropdownMenuItem disabled>
                Notifications
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </Preview>

      {/* Profile menu */}

      <Preview
        title="Profile menu"
        description="Organize actions using labels, groups and separators."
        code={`<DropdownMenu>
  <DropdownMenuTrigger>
    My account
  </DropdownMenuTrigger>

  <DropdownMenuContent align="end">
    <DropdownMenuLabel>
      My account
    </DropdownMenuLabel>

    <DropdownMenuSeparator />

    <DropdownMenuGroup>
      <DropdownMenuItem>
        Profile
      </DropdownMenuItem>

      <DropdownMenuItem>
        Settings
      </DropdownMenuItem>
    </DropdownMenuGroup>

    <DropdownMenuSeparator />

    <DropdownMenuItem variant="destructive">
      Sign out
    </DropdownMenuItem>
  </DropdownMenuContent>
</DropdownMenu>`}
      >
        <div className="docs-dropdown-demo">
          <DropdownMenu>
            <DropdownMenuTrigger>
              My account
            </DropdownMenuTrigger>

            <DropdownMenuContent align="end">
              <DropdownMenuLabel>
                My account
              </DropdownMenuLabel>

              <DropdownMenuSeparator />

              <DropdownMenuGroup
                aria-label="Account actions"
              >
                <DropdownMenuItem
                  onSelect={() => setAction("Profile")}
                >
                  Profile
                </DropdownMenuItem>

                <DropdownMenuItem
                  onSelect={() => setAction("Settings")}
                >
                  Settings
                </DropdownMenuItem>

                <DropdownMenuItem
                  onSelect={() =>
                    setAction("Notifications")
                  }
                >
                  Notifications
                </DropdownMenuItem>
              </DropdownMenuGroup>

              <DropdownMenuSeparator />

              <DropdownMenuItem
                variant="destructive"
                onSelect={() => setAction("Sign out")}
              >
                Sign out
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </Preview>

      {/* Action menu */}

      <Preview
        title="Action menu"
        description="Compact menus for tables, cards and resource managers."
        code={`<DropdownMenu>
  <DropdownMenuTrigger
    variant="ghost"
    showChevron={false}
    aria-label="Actions"
  >
    ...
  </DropdownMenuTrigger>

  <DropdownMenuContent align="end">
    <DropdownMenuItem>
      Edit
    </DropdownMenuItem>

    <DropdownMenuItem>
      Duplicate
    </DropdownMenuItem>

    <DropdownMenuSeparator />

    <DropdownMenuItem variant="destructive">
      Delete
    </DropdownMenuItem>
  </DropdownMenuContent>
</DropdownMenu>`}
      >
        <div className="docs-dropdown-resource">
          <div>
            <strong>Production Server</strong>
            <p>192.168.1.10</p>
          </div>

          <DropdownMenu>
            <DropdownMenuTrigger
              variant="ghost"
              size="sm"
              showChevron={false}
              aria-label="Server actions"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <circle cx="5" cy="12" r="2" />
                <circle cx="12" cy="12" r="2" />
                <circle cx="19" cy="12" r="2" />
              </svg>
            </DropdownMenuTrigger>

            <DropdownMenuContent align="end">
              <DropdownMenuLabel>
                Actions
              </DropdownMenuLabel>

              <DropdownMenuItem
                onSelect={() => setAction("View details")}
              >
                View details
              </DropdownMenuItem>

              <DropdownMenuItem
                onSelect={() => setAction("Edit")}
              >
                Edit
              </DropdownMenuItem>

              <DropdownMenuItem
                onSelect={() => setAction("Duplicate")}
              >
                Duplicate
              </DropdownMenuItem>

              <DropdownMenuSeparator />

              <DropdownMenuItem
                variant="destructive"
                onSelect={() => setAction("Delete")}
              >
                Delete
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </Preview>

      {/* Alignment */}

      <Preview
        title="Alignment"
        description="Align the menu relative to its trigger."
        code={`<DropdownMenuContent align="start" />
<DropdownMenuContent align="center" />
<DropdownMenuContent align="end" />`}
      >
        <div className="docs-dropdown-actions">
          {(
            ["start", "center", "end"] as const
          ).map((align) => (
            <DropdownMenu key={align}>
              <DropdownMenuTrigger>
                {align}
              </DropdownMenuTrigger>

              <DropdownMenuContent align={align}>
                <DropdownMenuItem>
                  First action
                </DropdownMenuItem>

                <DropdownMenuItem>
                  Second action
                </DropdownMenuItem>

                <DropdownMenuItem>
                  Third action
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ))}
        </div>
      </Preview>

      {/* Shortcuts */}

      <Preview
        title="Shortcut labels"
        description="Display keyboard shortcut hints next to actions."
        code={`<DropdownMenuItem>
  Copy
  <DropdownMenuShortcut>
    Ctrl+C
  </DropdownMenuShortcut>
</DropdownMenuItem>`}
      >
        <DropdownMenu>
          <DropdownMenuTrigger>
            Edit
          </DropdownMenuTrigger>

          <DropdownMenuContent>
            <DropdownMenuItem
              onSelect={() => setAction("Copy")}
            >
              Copy

              <DropdownMenuShortcut>
                Ctrl+C
              </DropdownMenuShortcut>
            </DropdownMenuItem>

            <DropdownMenuItem
              onSelect={() => setAction("Paste")}
            >
              Paste

              <DropdownMenuShortcut>
                Ctrl+V
              </DropdownMenuShortcut>
            </DropdownMenuItem>

            <DropdownMenuSeparator />

            <DropdownMenuItem
              variant="destructive"
              onSelect={() => setAction("Delete")}
            >
              Delete

              <DropdownMenuShortcut>
                Del
              </DropdownMenuShortcut>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </Preview>

      {/* Controlled */}

      <Preview
        title="Controlled menu"
        description="Control the open state from your application."
        code={`<DropdownMenu
  open={open}
  onOpenChange={setOpen}
>
  <DropdownMenuTrigger>
    Controlled
  </DropdownMenuTrigger>

  <DropdownMenuContent>
    <DropdownMenuItem closeOnSelect={false}>
      Keep open
    </DropdownMenuItem>

    <DropdownMenuItem>
      Close menu
    </DropdownMenuItem>
  </DropdownMenuContent>
</DropdownMenu>`}
      >
        <DropdownMenu
          open={controlledOpen}
          onOpenChange={setControlledOpen}
        >
          <DropdownMenuTrigger>
            Controlled
          </DropdownMenuTrigger>

          <DropdownMenuContent>
            <DropdownMenuItem
              closeOnSelect={false}
              onSelect={() => setAction("Keep open")}
            >
              Keep open
            </DropdownMenuItem>

            <DropdownMenuItem
              onSelect={() => setAction("Close menu")}
            >
              Close menu
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </Preview>

      <div
        className="docs-dropdown-status"
        role="status"
      >
        Last selected action: {action || "None"}
      </div>
    </article>
  );
}
