import * as React from "react";
import { PrimaryButton, TextField } from "@fluentui/react";
import { useHistory } from "react-router-dom";
import { handleAttachment } from "../../CommontMethods/AttachmentHandler";

import { IFormState } from "../../CommontMethods/IFormState";
import { IMultiStepsFormProps } from "../IMultiStepsFormProps";

interface IStep5Props extends IMultiStepsFormProps {
  formdata: IFormState;
  setFormData: React.Dispatch<React.SetStateAction<IFormState>>;

  attachments: File[];
  setAttachments: React.Dispatch<React.SetStateAction<File[]>>;

  createFormData: () => Promise<void>;
}

const Step5_Attachments: React.FC<IStep5Props> = ({
  formdata,
  setFormData,
  attachments,
  setAttachments,
  createFormData
}) => {

  const history = useHistory();

  return (
    <>
      {/* FILE UPLOAD */}
      <input
        type="file"
        multiple
        onChange={(e) => handleAttachment(e, setAttachments)}
      />

      {/* FULL ADDRESS */}
      <TextField
        label="Full Address"
        value={formdata.FullAddress}
        multiline
        onChange={(_, v) =>
          setFormData(prev => ({
            ...prev,
            FullAddress: v ?? ""
          }))
        }
      />

      {/* BACK BUTTON */}
      <PrimaryButton
        text="Back"
        onClick={() => history.push("/step4")}
      />

      {/* FINAL SUBMIT */}
      <PrimaryButton
        text="Submit"
        iconProps={{ iconName: "Save" }}
        style={{ marginLeft: 10 }}
        onClick={async () => {
          await createFormData(); // call your service
        }}
      />
    </>
  );
};

export default Step5_Attachments;
