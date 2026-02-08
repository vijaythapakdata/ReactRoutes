import * as React from "react";
import { DatePicker, PrimaryButton } from "@fluentui/react";
import { useHistory } from "react-router-dom";


import { IFormState } from "../../CommontMethods/IFormState";
import { IMultiStepsFormProps } from "../IMultiStepsFormProps";
import { DateFormate, DatePickerStrings } from "../../CommontMethods/IDateFormate";

interface IStep3Props extends IMultiStepsFormProps {
  formdata: IFormState;
  setFormData: React.Dispatch<React.SetStateAction<IFormState>>;
}

const Step3_Date: React.FC<IStep3Props> = ({
  setFormData
}) => {

  const history = useHistory();

  return (
    <>
      <DatePicker
        label="DOB"
        strings={DatePickerStrings}
        formatDate={DateFormate}
        onSelectDate={(date) =>
          setFormData(prev => ({
            ...prev,
            DOB: date || null
          }))
        }
      />

      <PrimaryButton
        text="Back"
        onClick={() => history.push("/step2")}
      />

      <PrimaryButton
        text="Next"
        onClick={() => history.push("/step4")}
        style={{ marginLeft: 10 }}
      />
    </>
  );
};

export default Step3_Date;
