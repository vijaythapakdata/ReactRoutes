import * as React from "react";
import { IFormState } from "./IFormState";

export const useFormHandler = (initialState: IFormState) => {

  const [formdata, setFormData] =
    React.useState<IFormState>(initialState);

  const handleSubmit = React.useCallback(
    (field: keyof IFormState, value: any) => {
      setFormData(prev => ({ ...prev, [field]: value }));
    },
    []
  );

  return { formdata, setFormData, handleSubmit };
};
