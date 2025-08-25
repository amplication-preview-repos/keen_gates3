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
import { ANALYSIS_TITLE_FIELD } from "../analysis/AnalysisTitle";

export const AiResultList = (props: ListProps): React.ReactElement => {
  return (
    <List
      {...props}
      title={"AIResults"}
      perPage={50}
      pagination={<Pagination />}
    >
      <Datagrid rowClick="show" bulkActionButtons={false}>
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
        <DateField source="updatedAt" label="Updated At" />{" "}
      </Datagrid>
    </List>
  );
};
