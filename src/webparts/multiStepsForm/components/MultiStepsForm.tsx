import * as React from 'react';

import { IMultiStepsFormProps } from './IMultiStepsFormProps';

import { useFormHandler } from '../CommontMethods/IFormHandler';

import { CommonServiceApiClass } from '../../../Commonservice/Commonserviceapi';
import { Dialog } from '@microsoft/sp-dialog';
import FormRouter from './FormRouter/FormRouter';

const MultiStepsForm: React.FC<IMultiStepsFormProps> = (props) => {

  // -------------------------
  // INITIAL STATE
  // -------------------------
  const {
    formdata,
    setFormData,
    handleSubmit
  } = useFormHandler({
    Name: "",
    Email: "",
    Age: "",
    Salary: "",
    Permission: false,
    FullAddress: "",
    Score: 1,
    Admin: "",
    AdminId: 0,
    Manager: [],
    ManagerId: [],
    Department: "",
    Gender: "",
    City: "",
    Skills: [],
    DOB: ""
  });

  const [attachments, setAttachments] = React.useState<File[]>([]);

  // -------------------------
  // CREATE ITEM (Submit)
  // -------------------------
  const createFormData = async () => {
  try {
    const service = new CommonServiceApiClass(props.siteurl);
    const result = await service.addItems(formdata);
    const itemId = result.data.Id;

    await service.uploadAttachments(itemId, attachments);

    void Dialog.alert(`Item created successfully. ID: ${itemId}`);

    setFormData({
      Name: "",
      Email: "",
      Age: "",
      Salary: "",
      Permission: false,
      FullAddress: "",
      Score: 1,
      Admin: "",
      AdminId: 0,
      Manager: [],
      ManagerId: [],
      Department: "",
      Gender: "",
      City: "",
      Skills: [],
      DOB: ""
    });

    setAttachments([]);

  } catch (err) {
    console.log("Error creating item", err);
    void Dialog.alert("Error occurred while saving form");
  }
};


  // -------------------------
  // RENDER ROUTER (ALL STEPS)
  // -------------------------
  return (
    
      <FormRouter
        {...props}                // SPFx props
        formdata={formdata}
        setFormData={setFormData}
        handleSubmit={handleSubmit}
        attachments={attachments}
        setAttachments={setAttachments}
        createFormData={createFormData}
      />
    
  );
};

export default MultiStepsForm;
