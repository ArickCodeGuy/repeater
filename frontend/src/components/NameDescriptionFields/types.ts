export type NameDescriptionFieldsProps = {
  /** Shown in the disabled id input */
  id: string;
  name: string;
  description: string;
  onNameChange: (name: string) => void;
  onDescriptionChange: (description: string) => void;
};
