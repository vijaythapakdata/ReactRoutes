import * as React from "react";
import { TextField, PrimaryButton } from "@fluentui/react";
import { useHistory } from "react-router-dom";
import { IFormState } from "../../CommontMethods/IFormState";

interface IStep1Props {
  formdata: IFormState;
  handleSubmit: (field: keyof IFormState, value: any) => void;
}

const Step1_TextFields: React.FC<IStep1Props> = ({ formdata, handleSubmit }) => {

  const history = useHistory();

  return (
    <>
      <TextField
        label="Name"
        value={formdata.Name}
        onChange={(_, v) => handleSubmit("Name", v ?? "")}
      />

      <TextField
        label="Email"
        value={formdata.Email}
        onChange={(_, v) => handleSubmit("Email", v ?? "")}
      />

      <TextField
        label="Age"
        value={formdata.Age}
        onChange={(_, v) => handleSubmit("Age", v ?? "")}
      />

      <TextField
        label="Salary"
        value={formdata.Salary}
        onChange={(_, v) => handleSubmit("Salary", v ?? "")}
      />

      <PrimaryButton
        text="Next"
        onClick={() => history.push("/step2")}
        style={{ marginTop: 20 }}
      />
    </>
  );
};

export default Step1_TextFields;
