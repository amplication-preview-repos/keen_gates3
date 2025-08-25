import * as React from "react";

import {
  Show,
  SimpleShowLayout,
  ShowProps,
  ReferenceField,
  TextField,
  DateField,
  ReferenceManyField,
  Datagrid,
} from "react-admin";

import { AIRESULT_TITLE_FIELD } from "./AiResultTitle";
import { CHANNEL_TITLE_FIELD } from "../channel/ChannelTitle";
import { USER_TITLE_FIELD } from "../user/UserTitle";
import { ANALYSIS_TITLE_FIELD } from "../analysis/AnalysisTitle";

export const AiResultShow = (props: ShowProps): React.ReactElement => {
  return (
    <Show {...props}>
      <SimpleShowLayout>
        <ReferenceField
          label="analysis"
          source="analysis.id"
          reference="Analysis"
        >
          <TextField source={ANALYSIS_TITLE_FIELD} />
        </ReferenceField>
        <TextField label="confidence" source="confidence" />
        <DateField source="createdAt" label="Created At" />
        <TextField label="ID" source="id" />
        <TextField label="prompt" source="prompt" />
        <TextField label="response" source="response" />
        <DateField source="updatedAt" label="Updated At" />
        <ReferenceManyField
          reference="Analysis"
          target="aiResultId"
          label="Analyses"
        >
          <Datagrid rowClick="show" bulkActionButtons={false}>
            <ReferenceField
              label="aiResult"
              source="airesult.id"
              reference="AiResult"
            >
              <TextField source={AIRESULT_TITLE_FIELD} />
            </ReferenceField>
            <TextField label="aiScore" source="aiScore" />
            <ReferenceField
              label="channel"
              source="channel.id"
              reference="Channel"
            >
              <TextField source={CHANNEL_TITLE_FIELD} />
            </ReferenceField>
            <TextField label="coin" source="coin" />
            <DateField source="createdAt" label="Created At" />
            <TextField label="ID" source="id" />
            <TextField label="marketVolume" source="marketVolume" />
            <TextField label="resistanceZone" source="resistanceZone" />
            <TextField label="supportZone" source="supportZone" />
            <TextField label="text" source="text" />
            <TextField label="type" source="typeField" />
            <DateField source="updatedAt" label="Updated At" />
            <ReferenceField label="user" source="user.id" reference="User">
              <TextField source={USER_TITLE_FIELD} />
            </ReferenceField>
          </Datagrid>
        </ReferenceManyField>
      </SimpleShowLayout>
    </Show>
  );
};
