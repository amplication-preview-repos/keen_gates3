import * as React from "react";

import {
  Create,
  SimpleForm,
  CreateProps,
  ReferenceArrayInput,
  SelectArrayInput,
  ReferenceInput,
  SelectInput,
  NumberInput,
  TextInput,
} from "react-admin";

import { AnalysisTitle } from "../analysis/AnalysisTitle";

export const AiResultCreate = (props: CreateProps): React.ReactElement => {
  return (
    <Create {...props}>
      <SimpleForm>
        <ReferenceArrayInput source="analyses" reference="Analysis">
          <SelectArrayInput
            optionText={AnalysisTitle}
            parse={(value: any) => value && value.map((v: any) => ({ id: v }))}
            format={(value: any) => value && value.map((v: any) => v.id)}
          />
        </ReferenceArrayInput>
        <ReferenceInput
          source="analysis.id"
          reference="Analysis"
          label="analysis"
        >
          <SelectInput optionText={AnalysisTitle} />
        </ReferenceInput>
        <NumberInput label="confidence" source="confidence" />
        <TextInput label="prompt" multiline source="prompt" />
        <TextInput label="response" multiline source="response" />
      </SimpleForm>
    </Create>
  );
};
