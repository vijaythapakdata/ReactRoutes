import * as React from "react";
import { PrimaryButton } from "@fluentui/react";
import { PeoplePicker, PrincipalType } from "@pnp/spfx-controls-react/lib/PeoplePicker";
import { useHistory } from "react-router-dom";

// import { handleAdminPicker, handleManagerPicker } from "../../../CommonMethods/PeoplePickerHandler";

import { IFormState } from "../../CommontMethods/IFormState";
import { IMultiStepsFormProps } from "../IMultiStepsFormProps";
import { handleAdminPicker, handleManagerPicker } from "../../CommontMethods/IPeoplePickerHandler";

interface IStep2Props extends IMultiStepsFormProps {
  formdata: IFormState;
  setFormData: React.Dispatch<React.SetStateAction<IFormState>>;
}

const Step2_PeoplePicker: React.FC<IStep2Props> = ({
  context,
  formdata,
  setFormData
}) => {

  const history = useHistory();

  return (
    <>
      {/* Admin People Picker */}
      <PeoplePicker
        context={context as any}
        titleText="Admin"
        personSelectionLimit={1}
        principalTypes={[PrincipalType.User]}
        ensureUser
        defaultSelectedUsers={[formdata.Admin || ""]}
        onChange={(items) => handleAdminPicker(items, setFormData)}
       webAbsoluteUrl={context.pageContext.web.absoluteUrl}
      />

      {/* Manager (multi-select) */}
      <PeoplePicker
        context={context as any}
        titleText="Manager"
        personSelectionLimit={3}
        principalTypes={[PrincipalType.User]}
        ensureUser
        defaultSelectedUsers={formdata.Manager}
        onChange={(items) => handleManagerPicker(items, setFormData)}
        webAbsoluteUrl={context.pageContext.web.absoluteUrl}
      />

      {/* Back & Next navigation */}
      <PrimaryButton
        text="Back"
        onClick={() => history.push("/step1")}
      />

      <PrimaryButton
        text="Next"
        onClick={() => history.push("/step3")}
        style={{ marginLeft: 10 }}
      />
    </>
  );
};

export default Step2_PeoplePicker;
