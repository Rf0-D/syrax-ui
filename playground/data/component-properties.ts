import type {
  PropertyDefinition,
} from "../components/PropertiesTable";

/* ========================================
   BUTTON
   ======================================== */

export const buttonProperties = [
  {
    name: "variant",
    type: "ButtonVariant",
    defaultValue: "primary",
    description:
      "Controls the visual appearance of the button.",
  },
  {
    name: "size",
    type: "sm | md | lg",
    defaultValue: "md",
    description:
      "Controls the height and horizontal padding.",
  },
  {
    name: "loading",
    type: "boolean",
    defaultValue: "false",
    description:
      "Displays a loading indicator and prevents interaction.",
  },
  {
    name: "disabled",
    type: "boolean",
    defaultValue: "false",
    description:
      "Disables button interaction.",
  },
  {
    name: "type",
    type: "button | submit | reset",
    defaultValue: "button",
    description:
      "Defines the native HTML button behavior.",
  },
  {
    name: "className",
    type: "string",
    description:
      "Additional CSS classes.",
  },
] as const satisfies readonly PropertyDefinition[];

/* ========================================
   INPUT
   ======================================== */

export const inputProperties = [
  {
    name: "variant",
    type: "outline | filled | ghost",
    defaultValue: "outline",
    description:
      "Controls the visual appearance of the input.",
  },
  {
    name: "size",
    type: "sm | md | lg",
    defaultValue: "md",
    description:
      "Controls the height, padding and font size.",
  },
  {
    name: "type",
    type: "HTMLInputTypeAttribute",
    defaultValue: "text",
    description:
      "Defines the native HTML input type.",
  },
  {
    name: "invalid",
    type: "boolean",
    defaultValue: "false",
    description:
      "Applies error styles and sets aria-invalid.",
  },
  {
    name: "disabled",
    type: "boolean",
    defaultValue: "false",
    description:
      "Disables input interaction.",
  },
  {
    name: "readOnly",
    type: "boolean",
    defaultValue: "false",
    description:
      "Prevents modification of the current value.",
  },
  {
    name: "required",
    type: "boolean",
    defaultValue: "false",
    description:
      "Marks the input as required for native validation.",
  },
  {
    name: "placeholder",
    type: "string",
    description:
      "Displays a hint when the input is empty.",
  },
  {
    name: "value",
    type: "string | number | readonly string[]",
    description:
      "Current value for controlled inputs.",
  },
  {
    name: "defaultValue",
    type: "string | number | readonly string[]",
    description:
      "Initial value for uncontrolled inputs.",
  },
  {
    name: "onChange",
    type: "ChangeEventHandler<HTMLInputElement>",
    description:
      "Called when the input value changes.",
  },
  {
    name: "passwordToggle",
    type: "boolean",
    defaultValue: "true",
    description:
      "Enables the password visibility button.",
  },
  {
    name: "showPasswordLabel",
    type: "string",
    defaultValue: "Show password",
    description:
      "Accessible label for showing the password.",
  },
  {
    name: "hidePasswordLabel",
    type: "string",
    defaultValue: "Hide password",
    description:
      "Accessible label for hiding the password.",
  },
  {
    name: "className",
    type: "string",
    description:
      "Additional CSS classes applied to the input.",
  },
] as const satisfies readonly PropertyDefinition[];

/* ========================================
   FIELD
   ======================================== */

export const fieldProperties = [
  {
    name: "children",
    type: "ReactNode",
    description:
      "Field label, input, description and messages.",
  },
  {
    name: "className",
    type: "string",
    description:
      "Additional CSS classes for the field container.",
  },
] as const satisfies readonly PropertyDefinition[];

export const fieldLabelProperties = [
  {
    name: "htmlFor",
    type: "string",
    description:
      "Associates the label with an input ID.",
  },
  {
    name: "children",
    type: "ReactNode",
    description:
      "Label text or custom label content.",
  },
  {
    name: "className",
    type: "string",
    description:
      "Additional CSS classes.",
  },
] as const satisfies readonly PropertyDefinition[];

export const fieldDescriptionProperties = [
  {
    name: "id",
    type: "string",
    description:
      "Identifier referenced by aria-describedby.",
  },
  {
    name: "children",
    type: "ReactNode",
    description:
      "Instructions or additional field information.",
  },
  {
    name: "className",
    type: "string",
    description:
      "Additional CSS classes.",
  },
] as const satisfies readonly PropertyDefinition[];

export const fieldMessageProperties = [
  {
    name: "tone",
    type: "default | error | success",
    defaultValue: "default",
    description:
      "Controls the appearance of the message.",
  },
  {
    name: "id",
    type: "string",
    description:
      "Identifier referenced by aria-describedby.",
  },
  {
    name: "children",
    type: "ReactNode",
    description:
      "Validation message or field feedback.",
  },
  {
    name: "className",
    type: "string",
    description:
      "Additional CSS classes.",
  },
] as const satisfies readonly PropertyDefinition[];

/* ========================================
   CARD
   ======================================== */

export const cardProperties = [
  {
    name: "variant",
    type: "outline | elevated | filled | ghost",
    defaultValue: "outline",
    description:
      "Controls the card background, border and shadow.",
  },
  {
    name: "size",
    type: "sm | md | lg",
    defaultValue: "md",
    description:
      "Controls internal padding and spacing.",
  },
  {
    name: "children",
    type: "ReactNode",
    description:
      "Card sections and custom content.",
  },
  {
    name: "className",
    type: "string",
    description:
      "Additional CSS classes.",
  },
] as const satisfies readonly PropertyDefinition[];

/* ========================================
   SHARED COMPOSITION PROPERTIES
   ======================================== */

export const compositionProperties = [
  {
    name: "id",
    type: "string",
    description:
      "Native HTML element identifier.",
  },
  {
    name: "children",
    type: "ReactNode",
    description:
      "Text, elements or custom content.",
  },
  {
    name: "className",
    type: "string",
    description:
      "Additional CSS classes.",
  },
] as const satisfies readonly PropertyDefinition[];

/* ========================================
   DIALOG
   ======================================== */

export const dialogProperties = [
  {
    name: "open",
    type: "boolean",
    required: true,
    description:
      "Controls whether the dialog is open.",
  },
  {
    name: "onOpenChange",
    type: "(open: boolean) => void",
    required: true,
    description:
      "Called when the dialog requests a state change.",
  },
  {
    name: "size",
    type: "sm | md | lg | xl",
    defaultValue: "md",
    description:
      "Controls the maximum dialog width.",
  },
  {
    name: "closeOnEscape",
    type: "boolean",
    defaultValue: "true",
    description:
      "Allows dismissal using the Escape key.",
  },
  {
    name: "closeOnBackdrop",
    type: "boolean",
    defaultValue: "true",
    description:
      "Allows dismissal by clicking outside the dialog.",
  },
  {
    name: "aria-labelledby",
    type: "string",
    description:
      "References the accessible dialog title.",
  },
  {
    name: "aria-describedby",
    type: "string",
    description:
      "References the accessible dialog description.",
  },
  {
    name: "children",
    type: "ReactNode",
    description:
      "Dialog sections and custom content.",
  },
  {
    name: "className",
    type: "string",
    description:
      "Additional CSS classes.",
  },
] as const satisfies readonly PropertyDefinition[];

export const dialogCloseProperties = [
  {
    name: "disabled",
    type: "boolean",
    defaultValue: "false",
    description:
      "Disables the close button.",
  },
  {
    name: "aria-label",
    type: "string",
    defaultValue: "Close dialog",
    description:
      "Accessible label for the close action.",
  },
  {
    name: "children",
    type: "ReactNode",
    defaultValue: "Close icon",
    description:
      "Replaces the default close icon.",
  },
  {
    name: "onClick",
    type: "MouseEventHandler<HTMLButtonElement>",
    description:
      "Called before requesting dialog closure.",
  },
  {
    name: "className",
    type: "string",
    description:
      "Additional CSS classes.",
  },
] as const satisfies readonly PropertyDefinition[];
