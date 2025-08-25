import * as React from "react";
import {
  List,
  Datagrid,
  ListProps,
  ReferenceField,
  TextField,
  DateField,
} from "react-admin";
import Pagination from "../Components/Pagination";
import { AIRESULT_TITLE_FIELD } from "../aiResult/AiResultTitle";
import { CHANNEL_TITLE_FIELD } from "../channel/ChannelTitle";
import { USER_TITLE_FIELD } from "../user/UserTitle";

export const AnalysisList = (props: ListProps): React.ReactElement => {
  return (
    <List
      {...props}
      title={"Analyses"}
      perPage={50}
      pagination={<Pagination />}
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
        <ReferenceField label="channel" source="channel.id" reference="Channel">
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
        </ReferenceField>{" "}
      </Datagrid>
    </List>
  );
};
