import * as React from "react";
import {
  BrowserRouter as Router,
  Switch,
  Route,
  Redirect
} from "react-router-dom";

import Step1_TextFields from "../TextFields/TextFieldValue";
import Step2_PeoplePicker from "../PeoplePickerFiel/PeoplePickerFile";
import Step3_Date from "../DatePickerValues/DatePickervalues";
import Step4_Dropdowns from "../DrodpdownFields/DropdownField";
import Step5_Attachments from "../AddAttachment/AddAttachment";
import ProgressBar from "../Progress/Progressbar";

const StepWrapper: React.FC<{ step: number; setStep: any }> = ({
  step,
  setStep,
  children
}) => {

  React.useEffect(() => {
    setStep(step);
  }, [step]);

  return <>{children}</>;
};

const FormRouter: React.FC<any> = (props) => {

  const [step, setStep] = React.useState<number>(1);

  // 🔥 Force SPFx page to load /step1
  React.useEffect(() => {
    const path = window.location.pathname.toLowerCase();

    if (
      !path.includes("/step1") &&
      !path.includes("/step2") &&
      !path.includes("/step3") &&
      !path.includes("/step4") &&
      !path.includes("/step5")
    ) {
      window.history.replaceState({}, "", "/step1");
    }
  }, []);

  return (
    <Router basename="/">
      <ProgressBar step={step} />

      <Switch>

        <Route exact path="/">
          <Redirect to="/step1" />
        </Route>

        <Route path="/step1">
          <StepWrapper step={1} setStep={setStep}>
            <Step1_TextFields {...props} />
          </StepWrapper>
        </Route>

        <Route path="/step2">
          <StepWrapper step={2} setStep={setStep}>
            <Step2_PeoplePicker {...props} />
          </StepWrapper>
        </Route>

        <Route path="/step3">
          <StepWrapper step={3} setStep={setStep}>
            <Step3_Date {...props} />
          </StepWrapper>
        </Route>

        <Route path="/step4">
          <StepWrapper step={4} setStep={setStep}>
            <Step4_Dropdowns {...props} />
          </StepWrapper>
        </Route>

        <Route path="/step5">
          <StepWrapper step={5} setStep={setStep}>
            <Step5_Attachments {...props} />
          </StepWrapper>
        </Route>

      </Switch>
    </Router>
  );
};

export default FormRouter;
