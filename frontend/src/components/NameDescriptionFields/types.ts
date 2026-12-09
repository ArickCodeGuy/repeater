export type NameDescriptionFieldsProps = {
  /** Shown in the disabled id input */
  id: string;
  name: string;
  description: string;
  onNameChange: (name: string) => void;
  onDescriptionChange: (description: string) => void;
  /** Read only: name and description can't be changed */
  disabled?: boolean;
};
