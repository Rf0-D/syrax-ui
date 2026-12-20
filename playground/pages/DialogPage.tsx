import { useState } from "react";

import {
  Button,
  Input,
  Field,
  FieldLabel,
  FieldDescription,
  FieldMessage,
  Dialog,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogContent,
  DialogFooter,
  DialogClose,
} from "@syrax_cold/syrax-ui";

import type { DialogSize } from "@syrax_cold/syrax-ui";

import Preview from "../components/Preview";

import PropertiesTable from "../components/PropertiesTable";

import {
  dialogProperties,
  dialogCloseProperties,
  compositionProperties,
} from "../data/component-properties";

export default function DialogPage() {
  const [basicOpen, setBasicOpen] =
    useState(false);

  const [formOpen, setFormOpen] =
    useState(false);

  const [deleteOpen, setDeleteOpen] =
    useState(false);

  const [lockedOpen, setLockedOpen] =
    useState(false);

  const [sizeOpen, setSizeOpen] =
    useState(false);

  const [size, setSize] =
    useState<DialogSize>("md");

  const [serverName, setServerName] =
    useState("Production Server");

  const [serverAddress, setServerAddress] =
    useState("192.168.1.10");

  const [submitted, setSubmitted] =
    useState(false);

  const [saved, setSaved] =
    useState(false);

  const [deleted, setDeleted] =
    useState(false);

  const nameInvalid =
    submitted && !serverName.trim();

  const addressInvalid =
    submitted && !serverAddress.trim();

  return (
    <article className="documentation">
      <header className="page-header">
        <span className="breadcrumb">
          Components / Dialog
        </span>

        <h1>Dialog</h1>

        <p>
          Native, accessible and composable
          modal dialogs built on the HTML dialog
          element.
        </p>
      </header>

      {/* Basic */}

      <Preview
        title="Basic dialog"
        description="A simple modal with title, description and actions."
        code={`<Dialog
  open={open}
  onOpenChange={setOpen}
  aria-labelledby="basic-title"
>
  <DialogHeader>
    <DialogTitle id="basic-title">
      Welcome
    </DialogTitle>
  </DialogHeader>

  <DialogContent>
    Your content goes here.
  </DialogContent>

  <DialogFooter>
    <Button onClick={() => setOpen(false)}>
      Continue
    </Button>
  </DialogFooter>
</Dialog>`}
      >
        <Button onClick={() => setBasicOpen(true)}>
          Open dialog
        </Button>
      </Preview>

      <Dialog
        open={basicOpen}
        onOpenChange={setBasicOpen}
        aria-labelledby="basic-dialog-title"
        aria-describedby="basic-dialog-description"
      >
        <DialogHeader>
          <div className="docs-dialog-heading">
            <DialogTitle id="basic-dialog-title">
              Welcome to Syrax UI
            </DialogTitle>

            <DialogClose />
          </div>

          <DialogDescription id="basic-dialog-description">
            A native and composable dialog component.
          </DialogDescription>
        </DialogHeader>

        <DialogContent>
          <p>
            You can include any content inside
            this dialog.
          </p>
        </DialogContent>

        <DialogFooter>
          <Button
            variant="outline"
            onClick={() => setBasicOpen(false)}
          >
            Cancel
          </Button>

          <Button
            onClick={() => setBasicOpen(false)}
          >
            Continue
          </Button>
        </DialogFooter>
      </Dialog>

      {/* Form */}

      <Preview
        title="Form dialog"
        description="Combine Dialog, Field, Input and Button to create forms."
        code={`<Dialog
  open={open}
  onOpenChange={setOpen}
  aria-labelledby="edit-title"
>
  <DialogHeader>
    <DialogTitle id="edit-title">
      Edit server
    </DialogTitle>
  </DialogHeader>

  <form onSubmit={handleSubmit}>
    <DialogContent>
      <Field>
        <FieldLabel htmlFor="name">
          Server name
        </FieldLabel>

        <Input id="name" required />
      </Field>
    </DialogContent>

    <DialogFooter>
      <Button type="submit">
        Save changes
      </Button>
    </DialogFooter>
  </form>
</Dialog>`}
      >
        <div className="docs-dialog-demo">
          <Button
            variant="outline"
            onClick={() => {
              setSubmitted(false);
              setSaved(false);
              setFormOpen(true);
            }}
          >
            Edit server
          </Button>

          {saved && (
            <p role="status">
              Server information saved (demo).
            </p>
          )}
        </div>
      </Preview>

      <Dialog
        open={formOpen}
        onOpenChange={setFormOpen}
        aria-labelledby="form-dialog-title"
        aria-describedby="form-dialog-description"
      >
        <DialogHeader>
          <div className="docs-dialog-heading">
            <DialogTitle id="form-dialog-title">
              Edit server
            </DialogTitle>

            <DialogClose />
          </div>

          <DialogDescription id="form-dialog-description">
            Update your server information.
          </DialogDescription>
        </DialogHeader>

        <form
          noValidate
          className="docs-dialog-form"
          onSubmit={(event) => {
            event.preventDefault();
            setSubmitted(true);

            if (
              !serverName.trim() ||
              !serverAddress.trim()
            ) {
              return;
            }

            setSaved(true);
            setFormOpen(false);
          }}
        >
          <DialogContent>
            <Field>
              <FieldLabel htmlFor="server-name">
                Server name
              </FieldLabel>

              <Input
                id="server-name"
                name="serverName"
                value={serverName}
                required
                invalid={nameInvalid}
                aria-describedby={
                  nameInvalid
                    ? "server-name-error"
                    : undefined
                }
                placeholder="Enter server name"
                onChange={(event) =>
                  setServerName(event.target.value)
                }
              />

              {nameInvalid && (
                <FieldMessage
                  id="server-name-error"
                  tone="error"
                >
                  Server name is required.
                </FieldMessage>
              )}
            </Field>

            <Field>
              <FieldLabel htmlFor="server-address">
                IP address
              </FieldLabel>

              <Input
                id="server-address"
                name="serverAddress"
                value={serverAddress}
                required
                invalid={addressInvalid}
                aria-describedby={
                  addressInvalid
                    ? "server-address-help server-address-error"
                    : "server-address-help"
                }
                placeholder="Enter IP address"
                onChange={(event) =>
                  setServerAddress(event.target.value)
                }
              />

              <FieldDescription id="server-address-help">
                Network address of your server.
              </FieldDescription>

              {addressInvalid && (
                <FieldMessage
                  id="server-address-error"
                  tone="error"
                >
                  IP address is required.
                </FieldMessage>
              )}
            </Field>
          </DialogContent>

          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setFormOpen(false)}
            >
              Cancel
            </Button>

            <Button type="submit">
              Save changes
            </Button>
          </DialogFooter>
        </form>
      </Dialog>

      {/* Destructive */}

      <Preview
        title="Destructive confirmation"
        description="Confirm destructive actions before proceeding."
        code={`<Dialog
  open={open}
  onOpenChange={setOpen}
  size="sm"
  aria-labelledby="delete-title"
>
  <DialogHeader>
    <DialogTitle id="delete-title">
      Delete server?
    </DialogTitle>
  </DialogHeader>

  <DialogFooter>
    <Button
      variant="outline"
      onClick={() => setOpen(false)}
    >
      Cancel
    </Button>

    <Button
      variant="destructive"
      onClick={handleDelete}
    >
      Delete server
    </Button>
  </DialogFooter>
</Dialog>`}
      >
        <div className="docs-dialog-demo">
          <Button
            variant="destructive"
            onClick={() => {
              setDeleted(false);
              setDeleteOpen(true);
            }}
          >
            Delete server
          </Button>

          {deleted && (
            <p role="status">
              Deletion confirmed (demo).
            </p>
          )}
        </div>
      </Preview>

      <Dialog
        open={deleteOpen}
        onOpenChange={setDeleteOpen}
        size="sm"
        closeOnBackdrop={false}
        aria-labelledby="delete-dialog-title"
        aria-describedby="delete-dialog-description"
      >
        <DialogHeader>
          <DialogTitle id="delete-dialog-title">
            Delete server?
          </DialogTitle>

          <DialogDescription id="delete-dialog-description">
            This action cannot be undone.
          </DialogDescription>
        </DialogHeader>

        <DialogContent>
          <p>
            Are you sure you want to delete{" "}
            <strong>{serverName}</strong>?
          </p>
        </DialogContent>

        <DialogFooter>
          <Button
            variant="outline"
            autoFocus
            onClick={() => setDeleteOpen(false)}
          >
            Cancel
          </Button>

          <Button
            variant="destructive"
            onClick={() => {
              setDeleted(true);
              setDeleteOpen(false);
            }}
          >
            Delete server
          </Button>
        </DialogFooter>
      </Dialog>

      {/* Sizes */}

      <Preview
        title="Sizes"
        description="Four responsive dialog sizes."
        code={`<Dialog size="sm" {...props} />
<Dialog size="md" {...props} />
<Dialog size="lg" {...props} />
<Dialog size="xl" {...props} />`}
      >
        <div className="docs-dialog-actions">
          {(
            ["sm", "md", "lg", "xl"] as const
          ).map((item) => (
            <Button
              key={item}
              variant="outline"
              onClick={() => {
                setSize(item);
                setSizeOpen(true);
              }}
            >
              {item.toUpperCase()}
            </Button>
          ))}
        </div>
      </Preview>

      <Dialog
        open={sizeOpen}
        onOpenChange={setSizeOpen}
        size={size}
        aria-labelledby="size-dialog-title"
      >
        <DialogHeader>
          <div className="docs-dialog-heading">
            <DialogTitle id="size-dialog-title">
              Dialog size: {size.toUpperCase()}
            </DialogTitle>

            <DialogClose />
          </div>

          <DialogDescription>
            Responsive modal dimensions.
          </DialogDescription>
        </DialogHeader>

        <DialogContent>
          <p>
            The dialog adjusts its maximum width
            using Syrax UI Design Tokens.
          </p>
        </DialogContent>

        <DialogFooter>
          <Button
            onClick={() => setSizeOpen(false)}
          >
            Close
          </Button>
        </DialogFooter>
      </Dialog>

      {/* Close behavior */}

      <Preview
        title="Close behavior"
        description="Disable Escape and backdrop dismissal when necessary."
        code={`<Dialog
  open={open}
  onOpenChange={setOpen}
  closeOnEscape={false}
  closeOnBackdrop={false}
>
  {/* Content */}
</Dialog>`}
      >
        <Button
          variant="outline"
          onClick={() => setLockedOpen(true)}
        >
          Open controlled dialog
        </Button>
      </Preview>

      <Dialog
        open={lockedOpen}
        onOpenChange={setLockedOpen}
        closeOnEscape={false}
        closeOnBackdrop={false}
        aria-labelledby="locked-dialog-title"
      >
        <DialogHeader>
          <DialogTitle id="locked-dialog-title">
            Controlled dialog
          </DialogTitle>

          <DialogDescription>
            Escape and backdrop dismissal
            are disabled.
          </DialogDescription>
        </DialogHeader>

        <DialogContent>
          <p>
            Use the button below to close
            this dialog.
          </p>
        </DialogContent>

        <DialogFooter>
          <Button
            onClick={() => setLockedOpen(false)}
          >
            Close dialog
          </Button>
        </DialogFooter>
      </Dialog>
      <PropertiesTable
        properties={dialogProperties}
        note="Also supports native HTML dialog properties. Use the controlled open property to manage visibility."
      />

      <PropertiesTable
        title="Dialog Composition Properties"
        properties={compositionProperties}
        note="Shared by DialogHeader, DialogTitle, DialogDescription, DialogContent and DialogFooter."
      />

      <PropertiesTable
        title="DialogClose Properties"
        properties={dialogCloseProperties}
        note="Also supports native HTML button properties, except type, which is always button."
      />

    </article>
  );
}
