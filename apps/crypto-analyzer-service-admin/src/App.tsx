import React, { useEffect, useState } from "react";
import { Admin, DataProvider, Resource } from "react-admin";
import dataProvider from "./data-provider/graphqlDataProvider";
import { theme } from "./theme/theme";
import Login from "./Login";
import "./App.scss";
import Dashboard from "./pages/Dashboard";
import { UserList } from "./user/UserList";
import { UserCreate } from "./user/UserCreate";
import { UserEdit } from "./user/UserEdit";
import { UserShow } from "./user/UserShow";
import { AnalysisList } from "./analysis/AnalysisList";
import { AnalysisCreate } from "./analysis/AnalysisCreate";
import { AnalysisEdit } from "./analysis/AnalysisEdit";
import { AnalysisShow } from "./analysis/AnalysisShow";
import { SubscriptionList } from "./subscription/SubscriptionList";
import { SubscriptionCreate } from "./subscription/SubscriptionCreate";
import { SubscriptionEdit } from "./subscription/SubscriptionEdit";
import { SubscriptionShow } from "./subscription/SubscriptionShow";
import { ChannelList } from "./channel/ChannelList";
import { ChannelCreate } from "./channel/ChannelCreate";
import { ChannelEdit } from "./channel/ChannelEdit";
import { ChannelShow } from "./channel/ChannelShow";
import { TransactionList } from "./transaction/TransactionList";
import { TransactionCreate } from "./transaction/TransactionCreate";
import { TransactionEdit } from "./transaction/TransactionEdit";
import { TransactionShow } from "./transaction/TransactionShow";
import { AiResultList } from "./aiResult/AiResultList";
import { AiResultCreate } from "./aiResult/AiResultCreate";
import { AiResultEdit } from "./aiResult/AiResultEdit";
import { AiResultShow } from "./aiResult/AiResultShow";
import { AdminList } from "./admin/AdminList";
import { AdminCreate } from "./admin/AdminCreate";
import { AdminEdit } from "./admin/AdminEdit";
import { AdminShow } from "./admin/AdminShow";
import { CoinList } from "./coin/CoinList";
import { CoinCreate } from "./coin/CoinCreate";
import { CoinEdit } from "./coin/CoinEdit";
import { CoinShow } from "./coin/CoinShow";
import { NotificationList } from "./notification/NotificationList";
import { NotificationCreate } from "./notification/NotificationCreate";
import { NotificationEdit } from "./notification/NotificationEdit";
import { NotificationShow } from "./notification/NotificationShow";
import { jwtAuthProvider } from "./auth-provider/ra-auth-jwt";

const App = (): React.ReactElement => {
  return (
    <div className="App">
      <Admin
        title={"CryptoAnalyzerService"}
        dataProvider={dataProvider}
        authProvider={jwtAuthProvider}
        theme={theme}
        dashboard={Dashboard}
        loginPage={Login}
      >
        <Resource
          name="User"
          list={UserList}
          edit={UserEdit}
          create={UserCreate}
          show={UserShow}
        />
        <Resource
          name="Analysis"
          list={AnalysisList}
          edit={AnalysisEdit}
          create={AnalysisCreate}
          show={AnalysisShow}
        />
        <Resource
          name="Subscription"
          list={SubscriptionList}
          edit={SubscriptionEdit}
          create={SubscriptionCreate}
          show={SubscriptionShow}
        />
        <Resource
          name="Channel"
          list={ChannelList}
          edit={ChannelEdit}
          create={ChannelCreate}
          show={ChannelShow}
        />
        <Resource
          name="Transaction"
          list={TransactionList}
          edit={TransactionEdit}
          create={TransactionCreate}
          show={TransactionShow}
        />
        <Resource
          name="AiResult"
          list={AiResultList}
          edit={AiResultEdit}
          create={AiResultCreate}
          show={AiResultShow}
        />
        <Resource
          name="Admin"
          list={AdminList}
          edit={AdminEdit}
          create={AdminCreate}
          show={AdminShow}
        />
        <Resource
          name="Coin"
          list={CoinList}
          edit={CoinEdit}
          create={CoinCreate}
          show={CoinShow}
        />
        <Resource
          name="Notification"
          list={NotificationList}
          edit={NotificationEdit}
          create={NotificationCreate}
          show={NotificationShow}
        />
      </Admin>
    </div>
  );
};

export default App;
