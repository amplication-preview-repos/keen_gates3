import * as React from "react";

import {
  Create,
  SimpleForm,
  CreateProps,
  ReferenceInput,
  SelectInput,
  ReferenceArrayInput,
  SelectArrayInput,
  NumberInput,
  TextInput,
} from "react-admin";

import { AiResultTitle } from "../aiResult/AiResultTitle";
import { ChannelTitle } from "../channel/ChannelTitle";
import { UserTitle } from "../user/UserTitle";

export const AnalysisCreate = (props: CreateProps): React.ReactElement => {
  return (
    <Create {...props}>
      <SimpleForm>
        <ReferenceInput
          source="aiResult.id"
          reference="AiResult"
          label="aiResult"
        >
          <SelectInput optionText={AiResultTitle} />
        </ReferenceInput>
        <ReferenceArrayInput source="aiResults" reference="AiResult">
          <SelectArrayInput
            optionText={AiResultTitle}
            parse={(value: any) => value && value.map((v: any) => ({ id: v }))}
            format={(value: any) => value && value.map((v: any) => v.id)}
          />
        </ReferenceArrayInput>
        <NumberInput label="aiScore" source="aiScore" />
        <ReferenceInput source="channel.id" reference="Channel" label="channel">
          <SelectInput optionText={ChannelTitle} />
        </ReferenceInput>
        <TextInput label="coin" source="coin" />
        <NumberInput label="marketVolume" source="marketVolume" />
        <TextInput label="resistanceZone" source="resistanceZone" />
        <TextInput label="supportZone" source="supportZone" />
        <TextInput label="text" multiline source="text" />
        <SelectInput
          source="typeField"
          label="type"
          choices={[{ label: "Option 1", value: "Option1" }]}
          optionText="label"
          allowEmpty
          optionValue="value"
        />
        <ReferenceInput source="user.id" reference="User" label="user">
          <SelectInput optionText={UserTitle} />
        </ReferenceInput>
      </SimpleForm>
    </Create>
  );
};
