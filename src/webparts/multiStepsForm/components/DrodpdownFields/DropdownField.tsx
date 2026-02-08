import * as React from "react";
import { PrimaryButton, Dropdown, ChoiceGroup } from "@fluentui/react";
import { useHistory } from "react-router-dom";

import { handleSkillsChange } from "../../CommontMethods/ISkillsChange";
import { IMultiStepsFormProps } from "../IMultiStepsFormProps";
import { IFormState } from "../../CommontMethods/IFormState";

interface IStep4Props extends IMultiStepsFormProps {
  formdata: IFormState;
  handleSubmit: (field: keyof IFormState, value: any) => void;
  setFormData: React.Dispatch<React.SetStateAction<IFormState>>;
}

const Step4_Dropdowns: React.FC<IStep4Props> = ({
  formdata,
  handleSubmit,
  setFormData,
  dropdownoptions,
  genderoptions,
  citiesoptions,
  skillsoptions
}) => {

  const history = useHistory();

  return (
    <>
      {/* Department */}
      <Dropdown
        label="Department"
        options={dropdownoptions}
        selectedKey={formdata.Department}
        onChange={(_, o) => handleSubmit("Department", o?.key)}
      />

      {/* Gender */}
      <ChoiceGroup
        label="Gender"
        options={genderoptions}
        selectedKey={formdata.Gender}
        onChange={(_, o) => handleSubmit("Gender", o?.key)}
      />

      {/* City */}
      <Dropdown
        label="City"
        options={citiesoptions}
        selectedKey={formdata.City}
        onChange={(_, o) => handleSubmit("City", o?.key)}
      />

      {/* Skills */}
      <Dropdown
        label="Skills"
        options={skillsoptions}
        defaultSelectedKeys={formdata.Skills}
        multiSelect
        onChange={(_, option) =>
          handleSkillsChange(option!, formdata, setFormData)
        }
      />

      {/* Buttons */}
      <PrimaryButton
        text="Back"
        onClick={() => history.push("/step3")}
      />

      <PrimaryButton
        text="Next"
        onClick={() => history.push("/step5")}
        style={{ marginLeft: 10 }}
      />
    </>
  );
};

export default Step4_Dropdowns;
