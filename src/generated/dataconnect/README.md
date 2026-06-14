# Generated TypeScript README
This README will guide you through the process of using the generated JavaScript SDK package for the connector `default`. It will also provide examples on how to use your generated SDK to call your Data Connect queries and mutations.

***NOTE:** This README is generated alongside the generated SDK. If you make changes to this file, they will be overwritten when the SDK is regenerated.*

# Table of Contents
- [**Overview**](#generated-javascript-readme)
- [**Accessing the connector**](#accessing-the-connector)
  - [*Connecting to the local Emulator*](#connecting-to-the-local-emulator)
- [**Queries**](#queries)
  - [*GetRickshawByPlate*](#getrickshawbyplate)
  - [*ListAllRickshaws*](#listallrickshaws)
  - [*ListRickshawsByStatus*](#listrickshawsbystatus)
  - [*ListRickshawsWithCurrentOperator*](#listrickshawswithcurrentoperator)
  - [*GetOperatorById*](#getoperatorbyid)
  - [*ListAllOperators*](#listalloperators)
  - [*ListOperatorsByActivityStatus*](#listoperatorsbyactivitystatus)
  - [*GetOperatorWithCurrentAssignment*](#getoperatorwithcurrentassignment)
  - [*GetActiveAssignmentForRickshaw*](#getactiveassignmentforrickshaw)
  - [*GetAssignmentHistoryForRickshaw*](#getassignmenthistoryforrickshaw)
  - [*GetActiveAssignmentForOperator*](#getactiveassignmentforoperator)
  - [*ListRemittancesByRickshawAndDateRange*](#listremittancesbyrickshawanddaterange)
  - [*ListAllRemittancesInDateRange*](#listallremittancesindaterange)
  - [*GetTodayRemittances*](#gettodayremittances)
  - [*GetRemittanceShortfalls*](#getremittanceshortfalls)
  - [*GetActiveScheduleForDate*](#getactiveschedulefordate)
  - [*ListAllRemittanceSchedules*](#listallremittanceschedules)
  - [*ListWaiversByRickshaw*](#listwaiversbyrickshaw)
  - [*CheckWaiverForRickshawOnDate*](#checkwaiverforrickshawondate)
  - [*ListAllHolidays*](#listallholidays)
  - [*GetHolidayByDate*](#getholidaybydate)
  - [*ListUpcomingHolidays*](#listupcomingholidays)
  - [*ListAllExpenses*](#listallexpenses)
  - [*ListExpensesByRickshaw*](#listexpensesbyrickshaw)
  - [*ListExpensesByCategory*](#listexpensesbycategory)
  - [*ListExpensesByDateRange*](#listexpensesbydaterange)
  - [*ListServiceRecordsByRickshaw*](#listservicerecordsbyrickshaw)
  - [*ListServiceRecordsByDateRange*](#listservicerecordsbydaterange)
  - [*GetLastServiceForRickshaw*](#getlastserviceforrickshaw)
  - [*GetCurrentInsuranceCoverForRickshaw*](#getcurrentinsurancecoverforrickshaw)
  - [*ListAllInsuranceCovers*](#listallinsurancecovers)
  - [*ListInsuranceExpiringSoon*](#listinsuranceexpiringsoon)
  - [*ListAllIncidents*](#listallincidents)
  - [*ListIncidentsByRickshaw*](#listincidentsbyrickshaw)
  - [*ListUnresolvedIncidents*](#listunresolvedincidents)
  - [*GetUserById*](#getuserbyid)
  - [*GetUserByEmail*](#getuserbyemail)
  - [*ListAllUsers*](#listallusers)
  - [*GetDashboardFleetSummary*](#getdashboardfleetsummary)
  - [*GetDashboardTodayRemittances*](#getdashboardtodayremittances)
  - [*GetDashboardRecentActivity*](#getdashboardrecentactivity)
  - [*GetDashboardSystemAlerts*](#getdashboardsystemalerts)
  - [*GetFinancialOverview*](#getfinancialoverview)
  - [*GetExpenseBreakdown*](#getexpensebreakdown)
  - [*GetWaiverImpact*](#getwaiverimpact)
  - [*GetAssetUtilization*](#getassetutilization)
  - [*GetServiceHistory*](#getservicehistory)
  - [*GetIncidentAnalysis*](#getincidentanalysis)
  - [*GetAssignmentHistory*](#getassignmenthistory)
  - [*GetInsuranceRisk*](#getinsurancerisk)
  - [*GetAssignmentHistoryForOperator*](#getassignmenthistoryforoperator)
  - [*GetLicenseRisk*](#getlicenserisk)
- [**Mutations**](#mutations)
  - [*CreateUser*](#createuser)
  - [*UpdateUser*](#updateuser)
  - [*UpdateUserPassword*](#updateuserpassword)
  - [*UpdateUserLastLogin*](#updateuserlastlogin)
  - [*DeactivateUser*](#deactivateuser)
  - [*ReactivateUser*](#reactivateuser)
  - [*DeleteUser*](#deleteuser)
  - [*CreateRickshaw*](#createrickshaw)
  - [*CreateRickshawWithDetails*](#createrickshawwithdetails)
  - [*CreateRickshawWithInsurance*](#createrickshawwithinsurance)
  - [*UpdateRickshaw*](#updaterickshaw)
  - [*UpdateRickshawStatus*](#updaterickshawstatus)
  - [*UpdateRickshawImage*](#updaterickshawimage)
  - [*UpdateRickshawDocument*](#updaterickshawdocument)
  - [*DeleteRickshaw*](#deleterickshaw)
  - [*CreateHoliday*](#createholiday)
  - [*UpdateHoliday*](#updateholiday)
  - [*DeleteHoliday*](#deleteholiday)
  - [*CreateInsuranceCover*](#createinsurancecover)
  - [*UpdateInsuranceCover*](#updateinsurancecover)
  - [*UpdateInsuranceCoverDocument*](#updateinsurancecoverdocument)
  - [*DeleteInsuranceCover*](#deleteinsurancecover)
  - [*CreateOperator*](#createoperator)
  - [*UpdateOperator*](#updateoperator)
  - [*UpdateOperatorAvatar*](#updateoperatoravatar)
  - [*UpdateOperatorLicenseDocument*](#updateoperatorlicensedocument)
  - [*RenewOperatorLicense*](#renewoperatorlicense)
  - [*DeactivateOperator*](#deactivateoperator)
  - [*ReactivateOperator*](#reactivateoperator)
  - [*DeleteOperator*](#deleteoperator)
  - [*CreateAssignment*](#createassignment)
  - [*EndAssignment*](#endassignment)
  - [*UpdateAssignmentStartDate*](#updateassignmentstartdate)
  - [*DeleteAssignment*](#deleteassignment)
  - [*CreateRemittance*](#createremittance)
  - [*UpdateRemittance*](#updateremittance)
  - [*DeleteRemittance*](#deleteremittance)
  - [*CreateRemittanceSchedule*](#createremittanceschedule)
  - [*UpdateRemittanceSchedule*](#updateremittanceschedule)
  - [*ExpireRemittanceSchedule*](#expireremittanceschedule)
  - [*DeleteRemittanceSchedule*](#deleteremittanceschedule)
  - [*CreateRemittanceWaiver*](#createremittancewaiver)
  - [*UpdateRemittanceWaiverReason*](#updateremittancewaiverreason)
  - [*DeleteRemittanceWaiver*](#deleteremittancewaiver)
  - [*CreateExpense*](#createexpense)
  - [*UpdateExpense*](#updateexpense)
  - [*UpdateExpenseRickshaw*](#updateexpenserickshaw)
  - [*DeleteExpense*](#deleteexpense)
  - [*CreateServiceRecord*](#createservicerecord)
  - [*UpdateServiceRecord*](#updateservicerecord)
  - [*UpdateServiceRecordReceipt*](#updateservicerecordreceipt)
  - [*DeleteServiceRecord*](#deleteservicerecord)
  - [*CreateIncident*](#createincident)
  - [*UpdateIncident*](#updateincident)
  - [*ResolveIncident*](#resolveincident)
  - [*ReopenIncident*](#reopenincident)
  - [*DeleteIncident*](#deleteincident)

# Accessing the connector
A connector is a collection of Queries and Mutations. One SDK is generated for each connector - this SDK is generated for the connector `default`. You can find more information about connectors in the [Data Connect documentation](https://firebase.google.com/docs/data-connect#how-does).

You can use this generated SDK by importing from the package `@dataconnect/generated` as shown below. Both CommonJS and ESM imports are supported.

You can also follow the instructions from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#set-client).

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig } from '@dataconnect/generated';

const dataConnect = getDataConnect(connectorConfig);
```

## Connecting to the local Emulator
By default, the connector will connect to the production service.

To connect to the emulator, you can use the following code.
You can also follow the emulator instructions from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#instrument-clients).

```typescript
import { connectDataConnectEmulator, getDataConnect } from 'firebase/data-connect';
import { connectorConfig } from '@dataconnect/generated';

const dataConnect = getDataConnect(connectorConfig);
connectDataConnectEmulator(dataConnect, 'localhost', 9399);
```

After it's initialized, you can call your Data Connect [queries](#queries) and [mutations](#mutations) from your generated SDK.

# Queries

There are two ways to execute a Data Connect Query using the generated Web SDK:
- Using a Query Reference function, which returns a `QueryRef`
  - The `QueryRef` can be used as an argument to `executeQuery()`, which will execute the Query and return a `QueryPromise`
- Using an action shortcut function, which returns a `QueryPromise`
  - Calling the action shortcut function will execute the Query and return a `QueryPromise`

The following is true for both the action shortcut function and the `QueryRef` function:
- The `QueryPromise` returned will resolve to the result of the Query once it has finished executing
- If the Query accepts arguments, both the action shortcut function and the `QueryRef` function accept a single argument: an object that contains all the required variables (and the optional variables) for the Query
- Both functions can be called with or without passing in a `DataConnect` instance as an argument. If no `DataConnect` argument is passed in, then the generated SDK will call `getDataConnect(connectorConfig)` behind the scenes for you.

Below are examples of how to use the `default` connector's generated functions to execute each query. You can also follow the examples from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#using-queries).

## GetRickshawByPlate
You can execute the `GetRickshawByPlate` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect/index.d.ts](./index.d.ts):
```typescript
getRickshawByPlate(vars: GetRickshawByPlateVariables, options?: ExecuteQueryOptions): QueryPromise<GetRickshawByPlateData, GetRickshawByPlateVariables>;

interface GetRickshawByPlateRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetRickshawByPlateVariables): QueryRef<GetRickshawByPlateData, GetRickshawByPlateVariables>;
}
export const getRickshawByPlateRef: GetRickshawByPlateRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getRickshawByPlate(dc: DataConnect, vars: GetRickshawByPlateVariables, options?: ExecuteQueryOptions): QueryPromise<GetRickshawByPlateData, GetRickshawByPlateVariables>;

interface GetRickshawByPlateRef {
  ...
  (dc: DataConnect, vars: GetRickshawByPlateVariables): QueryRef<GetRickshawByPlateData, GetRickshawByPlateVariables>;
}
export const getRickshawByPlateRef: GetRickshawByPlateRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getRickshawByPlateRef:
```typescript
const name = getRickshawByPlateRef.operationName;
console.log(name);
```

### Variables
The `GetRickshawByPlate` query requires an argument of type `GetRickshawByPlateVariables`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface GetRickshawByPlateVariables {
  plateNumber: string;
}
```
### Return Type
Recall that executing the `GetRickshawByPlate` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetRickshawByPlateData`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface GetRickshawByPlateData {
  rickshaw?: {
    plateNumber: string;
    chassisNumber: string;
    logbookNumber: string;
    color?: string | null;
    model?: string | null;
    status: string;
    imageUrl?: string | null;
    purchaseDate?: DateString | null;
    purchasePrice?: number | null;
    vendor?: string | null;
    initialMileage?: number | null;
    purchaseDocumentUrl?: string | null;
    createdAt: TimestampString;
  } & Rickshaw_Key;
}
```
### Using `GetRickshawByPlate`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getRickshawByPlate, GetRickshawByPlateVariables } from '@dataconnect/generated';

// The `GetRickshawByPlate` query requires an argument of type `GetRickshawByPlateVariables`:
const getRickshawByPlateVars: GetRickshawByPlateVariables = {
  plateNumber: ..., 
};

// Call the `getRickshawByPlate()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getRickshawByPlate(getRickshawByPlateVars);
// Variables can be defined inline as well.
const { data } = await getRickshawByPlate({ plateNumber: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getRickshawByPlate(dataConnect, getRickshawByPlateVars);

console.log(data.rickshaw);

// Or, you can use the `Promise` API.
getRickshawByPlate(getRickshawByPlateVars).then((response) => {
  const data = response.data;
  console.log(data.rickshaw);
});
```

### Using `GetRickshawByPlate`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getRickshawByPlateRef, GetRickshawByPlateVariables } from '@dataconnect/generated';

// The `GetRickshawByPlate` query requires an argument of type `GetRickshawByPlateVariables`:
const getRickshawByPlateVars: GetRickshawByPlateVariables = {
  plateNumber: ..., 
};

// Call the `getRickshawByPlateRef()` function to get a reference to the query.
const ref = getRickshawByPlateRef(getRickshawByPlateVars);
// Variables can be defined inline as well.
const ref = getRickshawByPlateRef({ plateNumber: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getRickshawByPlateRef(dataConnect, getRickshawByPlateVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.rickshaw);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.rickshaw);
});
```

## ListAllRickshaws
You can execute the `ListAllRickshaws` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect/index.d.ts](./index.d.ts):
```typescript
listAllRickshaws(options?: ExecuteQueryOptions): QueryPromise<ListAllRickshawsData, undefined>;

interface ListAllRickshawsRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListAllRickshawsData, undefined>;
}
export const listAllRickshawsRef: ListAllRickshawsRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
listAllRickshaws(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListAllRickshawsData, undefined>;

interface ListAllRickshawsRef {
  ...
  (dc: DataConnect): QueryRef<ListAllRickshawsData, undefined>;
}
export const listAllRickshawsRef: ListAllRickshawsRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the listAllRickshawsRef:
```typescript
const name = listAllRickshawsRef.operationName;
console.log(name);
```

### Variables
The `ListAllRickshaws` query has no variables.
### Return Type
Recall that executing the `ListAllRickshaws` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `ListAllRickshawsData`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface ListAllRickshawsData {
  rickshaws: ({
    plateNumber: string;
    model?: string | null;
    color?: string | null;
    status: string;
    imageUrl?: string | null;
  } & Rickshaw_Key)[];
}
```
### Using `ListAllRickshaws`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, listAllRickshaws } from '@dataconnect/generated';


// Call the `listAllRickshaws()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await listAllRickshaws();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await listAllRickshaws(dataConnect);

console.log(data.rickshaws);

// Or, you can use the `Promise` API.
listAllRickshaws().then((response) => {
  const data = response.data;
  console.log(data.rickshaws);
});
```

### Using `ListAllRickshaws`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, listAllRickshawsRef } from '@dataconnect/generated';


// Call the `listAllRickshawsRef()` function to get a reference to the query.
const ref = listAllRickshawsRef();

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = listAllRickshawsRef(dataConnect);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.rickshaws);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.rickshaws);
});
```

## ListRickshawsByStatus
You can execute the `ListRickshawsByStatus` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect/index.d.ts](./index.d.ts):
```typescript
listRickshawsByStatus(vars: ListRickshawsByStatusVariables, options?: ExecuteQueryOptions): QueryPromise<ListRickshawsByStatusData, ListRickshawsByStatusVariables>;

interface ListRickshawsByStatusRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: ListRickshawsByStatusVariables): QueryRef<ListRickshawsByStatusData, ListRickshawsByStatusVariables>;
}
export const listRickshawsByStatusRef: ListRickshawsByStatusRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
listRickshawsByStatus(dc: DataConnect, vars: ListRickshawsByStatusVariables, options?: ExecuteQueryOptions): QueryPromise<ListRickshawsByStatusData, ListRickshawsByStatusVariables>;

interface ListRickshawsByStatusRef {
  ...
  (dc: DataConnect, vars: ListRickshawsByStatusVariables): QueryRef<ListRickshawsByStatusData, ListRickshawsByStatusVariables>;
}
export const listRickshawsByStatusRef: ListRickshawsByStatusRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the listRickshawsByStatusRef:
```typescript
const name = listRickshawsByStatusRef.operationName;
console.log(name);
```

### Variables
The `ListRickshawsByStatus` query requires an argument of type `ListRickshawsByStatusVariables`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface ListRickshawsByStatusVariables {
  status: string;
}
```
### Return Type
Recall that executing the `ListRickshawsByStatus` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `ListRickshawsByStatusData`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface ListRickshawsByStatusData {
  rickshaws: ({
    plateNumber: string;
    model?: string | null;
    color?: string | null;
    purchaseDate?: DateString | null;
    initialMileage?: number | null;
  } & Rickshaw_Key)[];
}
```
### Using `ListRickshawsByStatus`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, listRickshawsByStatus, ListRickshawsByStatusVariables } from '@dataconnect/generated';

// The `ListRickshawsByStatus` query requires an argument of type `ListRickshawsByStatusVariables`:
const listRickshawsByStatusVars: ListRickshawsByStatusVariables = {
  status: ..., 
};

// Call the `listRickshawsByStatus()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await listRickshawsByStatus(listRickshawsByStatusVars);
// Variables can be defined inline as well.
const { data } = await listRickshawsByStatus({ status: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await listRickshawsByStatus(dataConnect, listRickshawsByStatusVars);

console.log(data.rickshaws);

// Or, you can use the `Promise` API.
listRickshawsByStatus(listRickshawsByStatusVars).then((response) => {
  const data = response.data;
  console.log(data.rickshaws);
});
```

### Using `ListRickshawsByStatus`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, listRickshawsByStatusRef, ListRickshawsByStatusVariables } from '@dataconnect/generated';

// The `ListRickshawsByStatus` query requires an argument of type `ListRickshawsByStatusVariables`:
const listRickshawsByStatusVars: ListRickshawsByStatusVariables = {
  status: ..., 
};

// Call the `listRickshawsByStatusRef()` function to get a reference to the query.
const ref = listRickshawsByStatusRef(listRickshawsByStatusVars);
// Variables can be defined inline as well.
const ref = listRickshawsByStatusRef({ status: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = listRickshawsByStatusRef(dataConnect, listRickshawsByStatusVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.rickshaws);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.rickshaws);
});
```

## ListRickshawsWithCurrentOperator
You can execute the `ListRickshawsWithCurrentOperator` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect/index.d.ts](./index.d.ts):
```typescript
listRickshawsWithCurrentOperator(options?: ExecuteQueryOptions): QueryPromise<ListRickshawsWithCurrentOperatorData, undefined>;

interface ListRickshawsWithCurrentOperatorRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListRickshawsWithCurrentOperatorData, undefined>;
}
export const listRickshawsWithCurrentOperatorRef: ListRickshawsWithCurrentOperatorRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
listRickshawsWithCurrentOperator(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListRickshawsWithCurrentOperatorData, undefined>;

interface ListRickshawsWithCurrentOperatorRef {
  ...
  (dc: DataConnect): QueryRef<ListRickshawsWithCurrentOperatorData, undefined>;
}
export const listRickshawsWithCurrentOperatorRef: ListRickshawsWithCurrentOperatorRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the listRickshawsWithCurrentOperatorRef:
```typescript
const name = listRickshawsWithCurrentOperatorRef.operationName;
console.log(name);
```

### Variables
The `ListRickshawsWithCurrentOperator` query has no variables.
### Return Type
Recall that executing the `ListRickshawsWithCurrentOperator` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `ListRickshawsWithCurrentOperatorData`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface ListRickshawsWithCurrentOperatorData {
  rickshaws: ({
    plateNumber: string;
    model?: string | null;
    status: string;
    assignments_on_rickshaw: ({
      startDate: DateString;
      operator: {
        id: UUIDString;
        operatorId: string;
        name: string;
        phoneNumber?: string | null;
      } & Operator_Key;
    })[];
  } & Rickshaw_Key)[];
}
```
### Using `ListRickshawsWithCurrentOperator`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, listRickshawsWithCurrentOperator } from '@dataconnect/generated';


// Call the `listRickshawsWithCurrentOperator()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await listRickshawsWithCurrentOperator();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await listRickshawsWithCurrentOperator(dataConnect);

console.log(data.rickshaws);

// Or, you can use the `Promise` API.
listRickshawsWithCurrentOperator().then((response) => {
  const data = response.data;
  console.log(data.rickshaws);
});
```

### Using `ListRickshawsWithCurrentOperator`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, listRickshawsWithCurrentOperatorRef } from '@dataconnect/generated';


// Call the `listRickshawsWithCurrentOperatorRef()` function to get a reference to the query.
const ref = listRickshawsWithCurrentOperatorRef();

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = listRickshawsWithCurrentOperatorRef(dataConnect);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.rickshaws);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.rickshaws);
});
```

## GetOperatorById
You can execute the `GetOperatorById` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect/index.d.ts](./index.d.ts):
```typescript
getOperatorById(vars: GetOperatorByIdVariables, options?: ExecuteQueryOptions): QueryPromise<GetOperatorByIdData, GetOperatorByIdVariables>;

interface GetOperatorByIdRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetOperatorByIdVariables): QueryRef<GetOperatorByIdData, GetOperatorByIdVariables>;
}
export const getOperatorByIdRef: GetOperatorByIdRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getOperatorById(dc: DataConnect, vars: GetOperatorByIdVariables, options?: ExecuteQueryOptions): QueryPromise<GetOperatorByIdData, GetOperatorByIdVariables>;

interface GetOperatorByIdRef {
  ...
  (dc: DataConnect, vars: GetOperatorByIdVariables): QueryRef<GetOperatorByIdData, GetOperatorByIdVariables>;
}
export const getOperatorByIdRef: GetOperatorByIdRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getOperatorByIdRef:
```typescript
const name = getOperatorByIdRef.operationName;
console.log(name);
```

### Variables
The `GetOperatorById` query requires an argument of type `GetOperatorByIdVariables`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface GetOperatorByIdVariables {
  id: UUIDString;
}
```
### Return Type
Recall that executing the `GetOperatorById` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetOperatorByIdData`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface GetOperatorByIdData {
  operator?: {
    id: UUIDString;
    operatorId: string;
    name: string;
    licenseNumber: string;
    licenseExpiry: DateString;
    isActive: boolean;
    phoneNumber?: string | null;
    avatarUrl?: string | null;
    licenseDocumentUrl?: string | null;
    createdAt: TimestampString;
  } & Operator_Key;
}
```
### Using `GetOperatorById`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getOperatorById, GetOperatorByIdVariables } from '@dataconnect/generated';

// The `GetOperatorById` query requires an argument of type `GetOperatorByIdVariables`:
const getOperatorByIdVars: GetOperatorByIdVariables = {
  id: ..., 
};

// Call the `getOperatorById()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getOperatorById(getOperatorByIdVars);
// Variables can be defined inline as well.
const { data } = await getOperatorById({ id: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getOperatorById(dataConnect, getOperatorByIdVars);

console.log(data.operator);

// Or, you can use the `Promise` API.
getOperatorById(getOperatorByIdVars).then((response) => {
  const data = response.data;
  console.log(data.operator);
});
```

### Using `GetOperatorById`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getOperatorByIdRef, GetOperatorByIdVariables } from '@dataconnect/generated';

// The `GetOperatorById` query requires an argument of type `GetOperatorByIdVariables`:
const getOperatorByIdVars: GetOperatorByIdVariables = {
  id: ..., 
};

// Call the `getOperatorByIdRef()` function to get a reference to the query.
const ref = getOperatorByIdRef(getOperatorByIdVars);
// Variables can be defined inline as well.
const ref = getOperatorByIdRef({ id: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getOperatorByIdRef(dataConnect, getOperatorByIdVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.operator);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.operator);
});
```

## ListAllOperators
You can execute the `ListAllOperators` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect/index.d.ts](./index.d.ts):
```typescript
listAllOperators(options?: ExecuteQueryOptions): QueryPromise<ListAllOperatorsData, undefined>;

interface ListAllOperatorsRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListAllOperatorsData, undefined>;
}
export const listAllOperatorsRef: ListAllOperatorsRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
listAllOperators(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListAllOperatorsData, undefined>;

interface ListAllOperatorsRef {
  ...
  (dc: DataConnect): QueryRef<ListAllOperatorsData, undefined>;
}
export const listAllOperatorsRef: ListAllOperatorsRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the listAllOperatorsRef:
```typescript
const name = listAllOperatorsRef.operationName;
console.log(name);
```

### Variables
The `ListAllOperators` query has no variables.
### Return Type
Recall that executing the `ListAllOperators` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `ListAllOperatorsData`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface ListAllOperatorsData {
  operators: ({
    id: UUIDString;
    operatorId: string;
    name: string;
    phoneNumber?: string | null;
    isActive: boolean;
  } & Operator_Key)[];
}
```
### Using `ListAllOperators`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, listAllOperators } from '@dataconnect/generated';


// Call the `listAllOperators()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await listAllOperators();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await listAllOperators(dataConnect);

console.log(data.operators);

// Or, you can use the `Promise` API.
listAllOperators().then((response) => {
  const data = response.data;
  console.log(data.operators);
});
```

### Using `ListAllOperators`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, listAllOperatorsRef } from '@dataconnect/generated';


// Call the `listAllOperatorsRef()` function to get a reference to the query.
const ref = listAllOperatorsRef();

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = listAllOperatorsRef(dataConnect);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.operators);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.operators);
});
```

## ListOperatorsByActivityStatus
You can execute the `ListOperatorsByActivityStatus` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect/index.d.ts](./index.d.ts):
```typescript
listOperatorsByActivityStatus(vars: ListOperatorsByActivityStatusVariables, options?: ExecuteQueryOptions): QueryPromise<ListOperatorsByActivityStatusData, ListOperatorsByActivityStatusVariables>;

interface ListOperatorsByActivityStatusRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: ListOperatorsByActivityStatusVariables): QueryRef<ListOperatorsByActivityStatusData, ListOperatorsByActivityStatusVariables>;
}
export const listOperatorsByActivityStatusRef: ListOperatorsByActivityStatusRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
listOperatorsByActivityStatus(dc: DataConnect, vars: ListOperatorsByActivityStatusVariables, options?: ExecuteQueryOptions): QueryPromise<ListOperatorsByActivityStatusData, ListOperatorsByActivityStatusVariables>;

interface ListOperatorsByActivityStatusRef {
  ...
  (dc: DataConnect, vars: ListOperatorsByActivityStatusVariables): QueryRef<ListOperatorsByActivityStatusData, ListOperatorsByActivityStatusVariables>;
}
export const listOperatorsByActivityStatusRef: ListOperatorsByActivityStatusRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the listOperatorsByActivityStatusRef:
```typescript
const name = listOperatorsByActivityStatusRef.operationName;
console.log(name);
```

### Variables
The `ListOperatorsByActivityStatus` query requires an argument of type `ListOperatorsByActivityStatusVariables`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface ListOperatorsByActivityStatusVariables {
  isActive: boolean;
}
```
### Return Type
Recall that executing the `ListOperatorsByActivityStatus` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `ListOperatorsByActivityStatusData`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface ListOperatorsByActivityStatusData {
  operators: ({
    id: UUIDString;
    operatorId: string;
    name: string;
    licenseNumber: string;
    licenseExpiry: DateString;
    phoneNumber?: string | null;
  } & Operator_Key)[];
}
```
### Using `ListOperatorsByActivityStatus`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, listOperatorsByActivityStatus, ListOperatorsByActivityStatusVariables } from '@dataconnect/generated';

// The `ListOperatorsByActivityStatus` query requires an argument of type `ListOperatorsByActivityStatusVariables`:
const listOperatorsByActivityStatusVars: ListOperatorsByActivityStatusVariables = {
  isActive: ..., 
};

// Call the `listOperatorsByActivityStatus()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await listOperatorsByActivityStatus(listOperatorsByActivityStatusVars);
// Variables can be defined inline as well.
const { data } = await listOperatorsByActivityStatus({ isActive: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await listOperatorsByActivityStatus(dataConnect, listOperatorsByActivityStatusVars);

console.log(data.operators);

// Or, you can use the `Promise` API.
listOperatorsByActivityStatus(listOperatorsByActivityStatusVars).then((response) => {
  const data = response.data;
  console.log(data.operators);
});
```

### Using `ListOperatorsByActivityStatus`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, listOperatorsByActivityStatusRef, ListOperatorsByActivityStatusVariables } from '@dataconnect/generated';

// The `ListOperatorsByActivityStatus` query requires an argument of type `ListOperatorsByActivityStatusVariables`:
const listOperatorsByActivityStatusVars: ListOperatorsByActivityStatusVariables = {
  isActive: ..., 
};

// Call the `listOperatorsByActivityStatusRef()` function to get a reference to the query.
const ref = listOperatorsByActivityStatusRef(listOperatorsByActivityStatusVars);
// Variables can be defined inline as well.
const ref = listOperatorsByActivityStatusRef({ isActive: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = listOperatorsByActivityStatusRef(dataConnect, listOperatorsByActivityStatusVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.operators);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.operators);
});
```

## GetOperatorWithCurrentAssignment
You can execute the `GetOperatorWithCurrentAssignment` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect/index.d.ts](./index.d.ts):
```typescript
getOperatorWithCurrentAssignment(vars: GetOperatorWithCurrentAssignmentVariables, options?: ExecuteQueryOptions): QueryPromise<GetOperatorWithCurrentAssignmentData, GetOperatorWithCurrentAssignmentVariables>;

interface GetOperatorWithCurrentAssignmentRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetOperatorWithCurrentAssignmentVariables): QueryRef<GetOperatorWithCurrentAssignmentData, GetOperatorWithCurrentAssignmentVariables>;
}
export const getOperatorWithCurrentAssignmentRef: GetOperatorWithCurrentAssignmentRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getOperatorWithCurrentAssignment(dc: DataConnect, vars: GetOperatorWithCurrentAssignmentVariables, options?: ExecuteQueryOptions): QueryPromise<GetOperatorWithCurrentAssignmentData, GetOperatorWithCurrentAssignmentVariables>;

interface GetOperatorWithCurrentAssignmentRef {
  ...
  (dc: DataConnect, vars: GetOperatorWithCurrentAssignmentVariables): QueryRef<GetOperatorWithCurrentAssignmentData, GetOperatorWithCurrentAssignmentVariables>;
}
export const getOperatorWithCurrentAssignmentRef: GetOperatorWithCurrentAssignmentRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getOperatorWithCurrentAssignmentRef:
```typescript
const name = getOperatorWithCurrentAssignmentRef.operationName;
console.log(name);
```

### Variables
The `GetOperatorWithCurrentAssignment` query requires an argument of type `GetOperatorWithCurrentAssignmentVariables`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface GetOperatorWithCurrentAssignmentVariables {
  id: UUIDString;
}
```
### Return Type
Recall that executing the `GetOperatorWithCurrentAssignment` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetOperatorWithCurrentAssignmentData`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface GetOperatorWithCurrentAssignmentData {
  operator?: {
    id: UUIDString;
    name: string;
    operatorId: string;
    phoneNumber?: string | null;
    assignments_on_operator: ({
      id: UUIDString;
      startDate: DateString;
      rickshaw: {
        plateNumber: string;
        model?: string | null;
        status: string;
      } & Rickshaw_Key;
    } & Assignment_Key)[];
  } & Operator_Key;
}
```
### Using `GetOperatorWithCurrentAssignment`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getOperatorWithCurrentAssignment, GetOperatorWithCurrentAssignmentVariables } from '@dataconnect/generated';

// The `GetOperatorWithCurrentAssignment` query requires an argument of type `GetOperatorWithCurrentAssignmentVariables`:
const getOperatorWithCurrentAssignmentVars: GetOperatorWithCurrentAssignmentVariables = {
  id: ..., 
};

// Call the `getOperatorWithCurrentAssignment()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getOperatorWithCurrentAssignment(getOperatorWithCurrentAssignmentVars);
// Variables can be defined inline as well.
const { data } = await getOperatorWithCurrentAssignment({ id: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getOperatorWithCurrentAssignment(dataConnect, getOperatorWithCurrentAssignmentVars);

console.log(data.operator);

// Or, you can use the `Promise` API.
getOperatorWithCurrentAssignment(getOperatorWithCurrentAssignmentVars).then((response) => {
  const data = response.data;
  console.log(data.operator);
});
```

### Using `GetOperatorWithCurrentAssignment`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getOperatorWithCurrentAssignmentRef, GetOperatorWithCurrentAssignmentVariables } from '@dataconnect/generated';

// The `GetOperatorWithCurrentAssignment` query requires an argument of type `GetOperatorWithCurrentAssignmentVariables`:
const getOperatorWithCurrentAssignmentVars: GetOperatorWithCurrentAssignmentVariables = {
  id: ..., 
};

// Call the `getOperatorWithCurrentAssignmentRef()` function to get a reference to the query.
const ref = getOperatorWithCurrentAssignmentRef(getOperatorWithCurrentAssignmentVars);
// Variables can be defined inline as well.
const ref = getOperatorWithCurrentAssignmentRef({ id: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getOperatorWithCurrentAssignmentRef(dataConnect, getOperatorWithCurrentAssignmentVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.operator);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.operator);
});
```

## GetActiveAssignmentForRickshaw
You can execute the `GetActiveAssignmentForRickshaw` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect/index.d.ts](./index.d.ts):
```typescript
getActiveAssignmentForRickshaw(vars: GetActiveAssignmentForRickshawVariables, options?: ExecuteQueryOptions): QueryPromise<GetActiveAssignmentForRickshawData, GetActiveAssignmentForRickshawVariables>;

interface GetActiveAssignmentForRickshawRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetActiveAssignmentForRickshawVariables): QueryRef<GetActiveAssignmentForRickshawData, GetActiveAssignmentForRickshawVariables>;
}
export const getActiveAssignmentForRickshawRef: GetActiveAssignmentForRickshawRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getActiveAssignmentForRickshaw(dc: DataConnect, vars: GetActiveAssignmentForRickshawVariables, options?: ExecuteQueryOptions): QueryPromise<GetActiveAssignmentForRickshawData, GetActiveAssignmentForRickshawVariables>;

interface GetActiveAssignmentForRickshawRef {
  ...
  (dc: DataConnect, vars: GetActiveAssignmentForRickshawVariables): QueryRef<GetActiveAssignmentForRickshawData, GetActiveAssignmentForRickshawVariables>;
}
export const getActiveAssignmentForRickshawRef: GetActiveAssignmentForRickshawRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getActiveAssignmentForRickshawRef:
```typescript
const name = getActiveAssignmentForRickshawRef.operationName;
console.log(name);
```

### Variables
The `GetActiveAssignmentForRickshaw` query requires an argument of type `GetActiveAssignmentForRickshawVariables`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface GetActiveAssignmentForRickshawVariables {
  plateNumber: string;
}
```
### Return Type
Recall that executing the `GetActiveAssignmentForRickshaw` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetActiveAssignmentForRickshawData`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface GetActiveAssignmentForRickshawData {
  assignments: ({
    id: UUIDString;
    startDate: DateString;
    createdAt: TimestampString;
    operator: {
      id: UUIDString;
      operatorId: string;
      name: string;
      phoneNumber?: string | null;
    } & Operator_Key;
  } & Assignment_Key)[];
}
```
### Using `GetActiveAssignmentForRickshaw`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getActiveAssignmentForRickshaw, GetActiveAssignmentForRickshawVariables } from '@dataconnect/generated';

// The `GetActiveAssignmentForRickshaw` query requires an argument of type `GetActiveAssignmentForRickshawVariables`:
const getActiveAssignmentForRickshawVars: GetActiveAssignmentForRickshawVariables = {
  plateNumber: ..., 
};

// Call the `getActiveAssignmentForRickshaw()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getActiveAssignmentForRickshaw(getActiveAssignmentForRickshawVars);
// Variables can be defined inline as well.
const { data } = await getActiveAssignmentForRickshaw({ plateNumber: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getActiveAssignmentForRickshaw(dataConnect, getActiveAssignmentForRickshawVars);

console.log(data.assignments);

// Or, you can use the `Promise` API.
getActiveAssignmentForRickshaw(getActiveAssignmentForRickshawVars).then((response) => {
  const data = response.data;
  console.log(data.assignments);
});
```

### Using `GetActiveAssignmentForRickshaw`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getActiveAssignmentForRickshawRef, GetActiveAssignmentForRickshawVariables } from '@dataconnect/generated';

// The `GetActiveAssignmentForRickshaw` query requires an argument of type `GetActiveAssignmentForRickshawVariables`:
const getActiveAssignmentForRickshawVars: GetActiveAssignmentForRickshawVariables = {
  plateNumber: ..., 
};

// Call the `getActiveAssignmentForRickshawRef()` function to get a reference to the query.
const ref = getActiveAssignmentForRickshawRef(getActiveAssignmentForRickshawVars);
// Variables can be defined inline as well.
const ref = getActiveAssignmentForRickshawRef({ plateNumber: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getActiveAssignmentForRickshawRef(dataConnect, getActiveAssignmentForRickshawVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.assignments);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.assignments);
});
```

## GetAssignmentHistoryForRickshaw
You can execute the `GetAssignmentHistoryForRickshaw` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect/index.d.ts](./index.d.ts):
```typescript
getAssignmentHistoryForRickshaw(vars: GetAssignmentHistoryForRickshawVariables, options?: ExecuteQueryOptions): QueryPromise<GetAssignmentHistoryForRickshawData, GetAssignmentHistoryForRickshawVariables>;

interface GetAssignmentHistoryForRickshawRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetAssignmentHistoryForRickshawVariables): QueryRef<GetAssignmentHistoryForRickshawData, GetAssignmentHistoryForRickshawVariables>;
}
export const getAssignmentHistoryForRickshawRef: GetAssignmentHistoryForRickshawRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getAssignmentHistoryForRickshaw(dc: DataConnect, vars: GetAssignmentHistoryForRickshawVariables, options?: ExecuteQueryOptions): QueryPromise<GetAssignmentHistoryForRickshawData, GetAssignmentHistoryForRickshawVariables>;

interface GetAssignmentHistoryForRickshawRef {
  ...
  (dc: DataConnect, vars: GetAssignmentHistoryForRickshawVariables): QueryRef<GetAssignmentHistoryForRickshawData, GetAssignmentHistoryForRickshawVariables>;
}
export const getAssignmentHistoryForRickshawRef: GetAssignmentHistoryForRickshawRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getAssignmentHistoryForRickshawRef:
```typescript
const name = getAssignmentHistoryForRickshawRef.operationName;
console.log(name);
```

### Variables
The `GetAssignmentHistoryForRickshaw` query requires an argument of type `GetAssignmentHistoryForRickshawVariables`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface GetAssignmentHistoryForRickshawVariables {
  plateNumber: string;
}
```
### Return Type
Recall that executing the `GetAssignmentHistoryForRickshaw` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetAssignmentHistoryForRickshawData`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface GetAssignmentHistoryForRickshawData {
  assignments: ({
    id: UUIDString;
    startDate: DateString;
    endDate?: DateString | null;
    operator: {
      operatorId: string;
      name: string;
    };
  } & Assignment_Key)[];
}
```
### Using `GetAssignmentHistoryForRickshaw`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getAssignmentHistoryForRickshaw, GetAssignmentHistoryForRickshawVariables } from '@dataconnect/generated';

// The `GetAssignmentHistoryForRickshaw` query requires an argument of type `GetAssignmentHistoryForRickshawVariables`:
const getAssignmentHistoryForRickshawVars: GetAssignmentHistoryForRickshawVariables = {
  plateNumber: ..., 
};

// Call the `getAssignmentHistoryForRickshaw()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getAssignmentHistoryForRickshaw(getAssignmentHistoryForRickshawVars);
// Variables can be defined inline as well.
const { data } = await getAssignmentHistoryForRickshaw({ plateNumber: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getAssignmentHistoryForRickshaw(dataConnect, getAssignmentHistoryForRickshawVars);

console.log(data.assignments);

// Or, you can use the `Promise` API.
getAssignmentHistoryForRickshaw(getAssignmentHistoryForRickshawVars).then((response) => {
  const data = response.data;
  console.log(data.assignments);
});
```

### Using `GetAssignmentHistoryForRickshaw`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getAssignmentHistoryForRickshawRef, GetAssignmentHistoryForRickshawVariables } from '@dataconnect/generated';

// The `GetAssignmentHistoryForRickshaw` query requires an argument of type `GetAssignmentHistoryForRickshawVariables`:
const getAssignmentHistoryForRickshawVars: GetAssignmentHistoryForRickshawVariables = {
  plateNumber: ..., 
};

// Call the `getAssignmentHistoryForRickshawRef()` function to get a reference to the query.
const ref = getAssignmentHistoryForRickshawRef(getAssignmentHistoryForRickshawVars);
// Variables can be defined inline as well.
const ref = getAssignmentHistoryForRickshawRef({ plateNumber: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getAssignmentHistoryForRickshawRef(dataConnect, getAssignmentHistoryForRickshawVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.assignments);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.assignments);
});
```

## GetActiveAssignmentForOperator
You can execute the `GetActiveAssignmentForOperator` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect/index.d.ts](./index.d.ts):
```typescript
getActiveAssignmentForOperator(vars: GetActiveAssignmentForOperatorVariables, options?: ExecuteQueryOptions): QueryPromise<GetActiveAssignmentForOperatorData, GetActiveAssignmentForOperatorVariables>;

interface GetActiveAssignmentForOperatorRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetActiveAssignmentForOperatorVariables): QueryRef<GetActiveAssignmentForOperatorData, GetActiveAssignmentForOperatorVariables>;
}
export const getActiveAssignmentForOperatorRef: GetActiveAssignmentForOperatorRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getActiveAssignmentForOperator(dc: DataConnect, vars: GetActiveAssignmentForOperatorVariables, options?: ExecuteQueryOptions): QueryPromise<GetActiveAssignmentForOperatorData, GetActiveAssignmentForOperatorVariables>;

interface GetActiveAssignmentForOperatorRef {
  ...
  (dc: DataConnect, vars: GetActiveAssignmentForOperatorVariables): QueryRef<GetActiveAssignmentForOperatorData, GetActiveAssignmentForOperatorVariables>;
}
export const getActiveAssignmentForOperatorRef: GetActiveAssignmentForOperatorRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getActiveAssignmentForOperatorRef:
```typescript
const name = getActiveAssignmentForOperatorRef.operationName;
console.log(name);
```

### Variables
The `GetActiveAssignmentForOperator` query requires an argument of type `GetActiveAssignmentForOperatorVariables`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface GetActiveAssignmentForOperatorVariables {
  operatorId: UUIDString;
}
```
### Return Type
Recall that executing the `GetActiveAssignmentForOperator` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetActiveAssignmentForOperatorData`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface GetActiveAssignmentForOperatorData {
  assignments: ({
    id: UUIDString;
    startDate: DateString;
    rickshaw: {
      plateNumber: string;
      model?: string | null;
      status: string;
    } & Rickshaw_Key;
  } & Assignment_Key)[];
}
```
### Using `GetActiveAssignmentForOperator`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getActiveAssignmentForOperator, GetActiveAssignmentForOperatorVariables } from '@dataconnect/generated';

// The `GetActiveAssignmentForOperator` query requires an argument of type `GetActiveAssignmentForOperatorVariables`:
const getActiveAssignmentForOperatorVars: GetActiveAssignmentForOperatorVariables = {
  operatorId: ..., 
};

// Call the `getActiveAssignmentForOperator()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getActiveAssignmentForOperator(getActiveAssignmentForOperatorVars);
// Variables can be defined inline as well.
const { data } = await getActiveAssignmentForOperator({ operatorId: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getActiveAssignmentForOperator(dataConnect, getActiveAssignmentForOperatorVars);

console.log(data.assignments);

// Or, you can use the `Promise` API.
getActiveAssignmentForOperator(getActiveAssignmentForOperatorVars).then((response) => {
  const data = response.data;
  console.log(data.assignments);
});
```

### Using `GetActiveAssignmentForOperator`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getActiveAssignmentForOperatorRef, GetActiveAssignmentForOperatorVariables } from '@dataconnect/generated';

// The `GetActiveAssignmentForOperator` query requires an argument of type `GetActiveAssignmentForOperatorVariables`:
const getActiveAssignmentForOperatorVars: GetActiveAssignmentForOperatorVariables = {
  operatorId: ..., 
};

// Call the `getActiveAssignmentForOperatorRef()` function to get a reference to the query.
const ref = getActiveAssignmentForOperatorRef(getActiveAssignmentForOperatorVars);
// Variables can be defined inline as well.
const ref = getActiveAssignmentForOperatorRef({ operatorId: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getActiveAssignmentForOperatorRef(dataConnect, getActiveAssignmentForOperatorVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.assignments);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.assignments);
});
```

## ListRemittancesByRickshawAndDateRange
You can execute the `ListRemittancesByRickshawAndDateRange` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect/index.d.ts](./index.d.ts):
```typescript
listRemittancesByRickshawAndDateRange(vars: ListRemittancesByRickshawAndDateRangeVariables, options?: ExecuteQueryOptions): QueryPromise<ListRemittancesByRickshawAndDateRangeData, ListRemittancesByRickshawAndDateRangeVariables>;

interface ListRemittancesByRickshawAndDateRangeRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: ListRemittancesByRickshawAndDateRangeVariables): QueryRef<ListRemittancesByRickshawAndDateRangeData, ListRemittancesByRickshawAndDateRangeVariables>;
}
export const listRemittancesByRickshawAndDateRangeRef: ListRemittancesByRickshawAndDateRangeRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
listRemittancesByRickshawAndDateRange(dc: DataConnect, vars: ListRemittancesByRickshawAndDateRangeVariables, options?: ExecuteQueryOptions): QueryPromise<ListRemittancesByRickshawAndDateRangeData, ListRemittancesByRickshawAndDateRangeVariables>;

interface ListRemittancesByRickshawAndDateRangeRef {
  ...
  (dc: DataConnect, vars: ListRemittancesByRickshawAndDateRangeVariables): QueryRef<ListRemittancesByRickshawAndDateRangeData, ListRemittancesByRickshawAndDateRangeVariables>;
}
export const listRemittancesByRickshawAndDateRangeRef: ListRemittancesByRickshawAndDateRangeRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the listRemittancesByRickshawAndDateRangeRef:
```typescript
const name = listRemittancesByRickshawAndDateRangeRef.operationName;
console.log(name);
```

### Variables
The `ListRemittancesByRickshawAndDateRange` query requires an argument of type `ListRemittancesByRickshawAndDateRangeVariables`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface ListRemittancesByRickshawAndDateRangeVariables {
  plateNumber: string;
  startDate: DateString;
  endDate: DateString;
}
```
### Return Type
Recall that executing the `ListRemittancesByRickshawAndDateRange` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `ListRemittancesByRickshawAndDateRangeData`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface ListRemittancesByRickshawAndDateRangeData {
  remittances: ({
    id: UUIDString;
    expectedAmount: number;
    amountPaid: number;
    paymentDate: DateString;
    mpesaConfirmationCode?: string | null;
  } & Remittance_Key)[];
}
```
### Using `ListRemittancesByRickshawAndDateRange`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, listRemittancesByRickshawAndDateRange, ListRemittancesByRickshawAndDateRangeVariables } from '@dataconnect/generated';

// The `ListRemittancesByRickshawAndDateRange` query requires an argument of type `ListRemittancesByRickshawAndDateRangeVariables`:
const listRemittancesByRickshawAndDateRangeVars: ListRemittancesByRickshawAndDateRangeVariables = {
  plateNumber: ..., 
  startDate: ..., 
  endDate: ..., 
};

// Call the `listRemittancesByRickshawAndDateRange()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await listRemittancesByRickshawAndDateRange(listRemittancesByRickshawAndDateRangeVars);
// Variables can be defined inline as well.
const { data } = await listRemittancesByRickshawAndDateRange({ plateNumber: ..., startDate: ..., endDate: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await listRemittancesByRickshawAndDateRange(dataConnect, listRemittancesByRickshawAndDateRangeVars);

console.log(data.remittances);

// Or, you can use the `Promise` API.
listRemittancesByRickshawAndDateRange(listRemittancesByRickshawAndDateRangeVars).then((response) => {
  const data = response.data;
  console.log(data.remittances);
});
```

### Using `ListRemittancesByRickshawAndDateRange`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, listRemittancesByRickshawAndDateRangeRef, ListRemittancesByRickshawAndDateRangeVariables } from '@dataconnect/generated';

// The `ListRemittancesByRickshawAndDateRange` query requires an argument of type `ListRemittancesByRickshawAndDateRangeVariables`:
const listRemittancesByRickshawAndDateRangeVars: ListRemittancesByRickshawAndDateRangeVariables = {
  plateNumber: ..., 
  startDate: ..., 
  endDate: ..., 
};

// Call the `listRemittancesByRickshawAndDateRangeRef()` function to get a reference to the query.
const ref = listRemittancesByRickshawAndDateRangeRef(listRemittancesByRickshawAndDateRangeVars);
// Variables can be defined inline as well.
const ref = listRemittancesByRickshawAndDateRangeRef({ plateNumber: ..., startDate: ..., endDate: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = listRemittancesByRickshawAndDateRangeRef(dataConnect, listRemittancesByRickshawAndDateRangeVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.remittances);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.remittances);
});
```

## ListAllRemittancesInDateRange
You can execute the `ListAllRemittancesInDateRange` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect/index.d.ts](./index.d.ts):
```typescript
listAllRemittancesInDateRange(vars: ListAllRemittancesInDateRangeVariables, options?: ExecuteQueryOptions): QueryPromise<ListAllRemittancesInDateRangeData, ListAllRemittancesInDateRangeVariables>;

interface ListAllRemittancesInDateRangeRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: ListAllRemittancesInDateRangeVariables): QueryRef<ListAllRemittancesInDateRangeData, ListAllRemittancesInDateRangeVariables>;
}
export const listAllRemittancesInDateRangeRef: ListAllRemittancesInDateRangeRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
listAllRemittancesInDateRange(dc: DataConnect, vars: ListAllRemittancesInDateRangeVariables, options?: ExecuteQueryOptions): QueryPromise<ListAllRemittancesInDateRangeData, ListAllRemittancesInDateRangeVariables>;

interface ListAllRemittancesInDateRangeRef {
  ...
  (dc: DataConnect, vars: ListAllRemittancesInDateRangeVariables): QueryRef<ListAllRemittancesInDateRangeData, ListAllRemittancesInDateRangeVariables>;
}
export const listAllRemittancesInDateRangeRef: ListAllRemittancesInDateRangeRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the listAllRemittancesInDateRangeRef:
```typescript
const name = listAllRemittancesInDateRangeRef.operationName;
console.log(name);
```

### Variables
The `ListAllRemittancesInDateRange` query requires an argument of type `ListAllRemittancesInDateRangeVariables`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface ListAllRemittancesInDateRangeVariables {
  startDate: DateString;
  endDate: DateString;
}
```
### Return Type
Recall that executing the `ListAllRemittancesInDateRange` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `ListAllRemittancesInDateRangeData`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface ListAllRemittancesInDateRangeData {
  remittances: ({
    id: UUIDString;
    paymentDate: DateString;
    expectedAmount: number;
    amountPaid: number;
    mpesaConfirmationCode?: string | null;
    rickshaw: {
      plateNumber: string;
    } & Rickshaw_Key;
  } & Remittance_Key)[];
}
```
### Using `ListAllRemittancesInDateRange`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, listAllRemittancesInDateRange, ListAllRemittancesInDateRangeVariables } from '@dataconnect/generated';

// The `ListAllRemittancesInDateRange` query requires an argument of type `ListAllRemittancesInDateRangeVariables`:
const listAllRemittancesInDateRangeVars: ListAllRemittancesInDateRangeVariables = {
  startDate: ..., 
  endDate: ..., 
};

// Call the `listAllRemittancesInDateRange()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await listAllRemittancesInDateRange(listAllRemittancesInDateRangeVars);
// Variables can be defined inline as well.
const { data } = await listAllRemittancesInDateRange({ startDate: ..., endDate: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await listAllRemittancesInDateRange(dataConnect, listAllRemittancesInDateRangeVars);

console.log(data.remittances);

// Or, you can use the `Promise` API.
listAllRemittancesInDateRange(listAllRemittancesInDateRangeVars).then((response) => {
  const data = response.data;
  console.log(data.remittances);
});
```

### Using `ListAllRemittancesInDateRange`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, listAllRemittancesInDateRangeRef, ListAllRemittancesInDateRangeVariables } from '@dataconnect/generated';

// The `ListAllRemittancesInDateRange` query requires an argument of type `ListAllRemittancesInDateRangeVariables`:
const listAllRemittancesInDateRangeVars: ListAllRemittancesInDateRangeVariables = {
  startDate: ..., 
  endDate: ..., 
};

// Call the `listAllRemittancesInDateRangeRef()` function to get a reference to the query.
const ref = listAllRemittancesInDateRangeRef(listAllRemittancesInDateRangeVars);
// Variables can be defined inline as well.
const ref = listAllRemittancesInDateRangeRef({ startDate: ..., endDate: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = listAllRemittancesInDateRangeRef(dataConnect, listAllRemittancesInDateRangeVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.remittances);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.remittances);
});
```

## GetTodayRemittances
You can execute the `GetTodayRemittances` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect/index.d.ts](./index.d.ts):
```typescript
getTodayRemittances(vars: GetTodayRemittancesVariables, options?: ExecuteQueryOptions): QueryPromise<GetTodayRemittancesData, GetTodayRemittancesVariables>;

interface GetTodayRemittancesRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetTodayRemittancesVariables): QueryRef<GetTodayRemittancesData, GetTodayRemittancesVariables>;
}
export const getTodayRemittancesRef: GetTodayRemittancesRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getTodayRemittances(dc: DataConnect, vars: GetTodayRemittancesVariables, options?: ExecuteQueryOptions): QueryPromise<GetTodayRemittancesData, GetTodayRemittancesVariables>;

interface GetTodayRemittancesRef {
  ...
  (dc: DataConnect, vars: GetTodayRemittancesVariables): QueryRef<GetTodayRemittancesData, GetTodayRemittancesVariables>;
}
export const getTodayRemittancesRef: GetTodayRemittancesRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getTodayRemittancesRef:
```typescript
const name = getTodayRemittancesRef.operationName;
console.log(name);
```

### Variables
The `GetTodayRemittances` query requires an argument of type `GetTodayRemittancesVariables`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface GetTodayRemittancesVariables {
  today: DateString;
}
```
### Return Type
Recall that executing the `GetTodayRemittances` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetTodayRemittancesData`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface GetTodayRemittancesData {
  remittances: ({
    id: UUIDString;
    amountPaid: number;
    expectedAmount: number;
    mpesaConfirmationCode?: string | null;
    senderPhoneNumber?: string | null;
    rickshaw: {
      plateNumber: string;
    } & Rickshaw_Key;
  } & Remittance_Key)[];
}
```
### Using `GetTodayRemittances`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getTodayRemittances, GetTodayRemittancesVariables } from '@dataconnect/generated';

// The `GetTodayRemittances` query requires an argument of type `GetTodayRemittancesVariables`:
const getTodayRemittancesVars: GetTodayRemittancesVariables = {
  today: ..., 
};

// Call the `getTodayRemittances()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getTodayRemittances(getTodayRemittancesVars);
// Variables can be defined inline as well.
const { data } = await getTodayRemittances({ today: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getTodayRemittances(dataConnect, getTodayRemittancesVars);

console.log(data.remittances);

// Or, you can use the `Promise` API.
getTodayRemittances(getTodayRemittancesVars).then((response) => {
  const data = response.data;
  console.log(data.remittances);
});
```

### Using `GetTodayRemittances`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getTodayRemittancesRef, GetTodayRemittancesVariables } from '@dataconnect/generated';

// The `GetTodayRemittances` query requires an argument of type `GetTodayRemittancesVariables`:
const getTodayRemittancesVars: GetTodayRemittancesVariables = {
  today: ..., 
};

// Call the `getTodayRemittancesRef()` function to get a reference to the query.
const ref = getTodayRemittancesRef(getTodayRemittancesVars);
// Variables can be defined inline as well.
const ref = getTodayRemittancesRef({ today: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getTodayRemittancesRef(dataConnect, getTodayRemittancesVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.remittances);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.remittances);
});
```

## GetRemittanceShortfalls
You can execute the `GetRemittanceShortfalls` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect/index.d.ts](./index.d.ts):
```typescript
getRemittanceShortfalls(vars: GetRemittanceShortfallsVariables, options?: ExecuteQueryOptions): QueryPromise<GetRemittanceShortfallsData, GetRemittanceShortfallsVariables>;

interface GetRemittanceShortfallsRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetRemittanceShortfallsVariables): QueryRef<GetRemittanceShortfallsData, GetRemittanceShortfallsVariables>;
}
export const getRemittanceShortfallsRef: GetRemittanceShortfallsRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getRemittanceShortfalls(dc: DataConnect, vars: GetRemittanceShortfallsVariables, options?: ExecuteQueryOptions): QueryPromise<GetRemittanceShortfallsData, GetRemittanceShortfallsVariables>;

interface GetRemittanceShortfallsRef {
  ...
  (dc: DataConnect, vars: GetRemittanceShortfallsVariables): QueryRef<GetRemittanceShortfallsData, GetRemittanceShortfallsVariables>;
}
export const getRemittanceShortfallsRef: GetRemittanceShortfallsRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getRemittanceShortfallsRef:
```typescript
const name = getRemittanceShortfallsRef.operationName;
console.log(name);
```

### Variables
The `GetRemittanceShortfalls` query requires an argument of type `GetRemittanceShortfallsVariables`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface GetRemittanceShortfallsVariables {
  startDate: DateString;
  endDate: DateString;
}
```
### Return Type
Recall that executing the `GetRemittanceShortfalls` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetRemittanceShortfallsData`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface GetRemittanceShortfallsData {
  remittances: ({
    id: UUIDString;
    paymentDate: DateString;
    expectedAmount: number;
    amountPaid: number;
    rickshaw: {
      plateNumber: string;
    } & Rickshaw_Key;
  } & Remittance_Key)[];
}
```
### Using `GetRemittanceShortfalls`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getRemittanceShortfalls, GetRemittanceShortfallsVariables } from '@dataconnect/generated';

// The `GetRemittanceShortfalls` query requires an argument of type `GetRemittanceShortfallsVariables`:
const getRemittanceShortfallsVars: GetRemittanceShortfallsVariables = {
  startDate: ..., 
  endDate: ..., 
};

// Call the `getRemittanceShortfalls()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getRemittanceShortfalls(getRemittanceShortfallsVars);
// Variables can be defined inline as well.
const { data } = await getRemittanceShortfalls({ startDate: ..., endDate: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getRemittanceShortfalls(dataConnect, getRemittanceShortfallsVars);

console.log(data.remittances);

// Or, you can use the `Promise` API.
getRemittanceShortfalls(getRemittanceShortfallsVars).then((response) => {
  const data = response.data;
  console.log(data.remittances);
});
```

### Using `GetRemittanceShortfalls`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getRemittanceShortfallsRef, GetRemittanceShortfallsVariables } from '@dataconnect/generated';

// The `GetRemittanceShortfalls` query requires an argument of type `GetRemittanceShortfallsVariables`:
const getRemittanceShortfallsVars: GetRemittanceShortfallsVariables = {
  startDate: ..., 
  endDate: ..., 
};

// Call the `getRemittanceShortfallsRef()` function to get a reference to the query.
const ref = getRemittanceShortfallsRef(getRemittanceShortfallsVars);
// Variables can be defined inline as well.
const ref = getRemittanceShortfallsRef({ startDate: ..., endDate: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getRemittanceShortfallsRef(dataConnect, getRemittanceShortfallsVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.remittances);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.remittances);
});
```

## GetActiveScheduleForDate
You can execute the `GetActiveScheduleForDate` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect/index.d.ts](./index.d.ts):
```typescript
getActiveScheduleForDate(vars: GetActiveScheduleForDateVariables, options?: ExecuteQueryOptions): QueryPromise<GetActiveScheduleForDateData, GetActiveScheduleForDateVariables>;

interface GetActiveScheduleForDateRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetActiveScheduleForDateVariables): QueryRef<GetActiveScheduleForDateData, GetActiveScheduleForDateVariables>;
}
export const getActiveScheduleForDateRef: GetActiveScheduleForDateRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getActiveScheduleForDate(dc: DataConnect, vars: GetActiveScheduleForDateVariables, options?: ExecuteQueryOptions): QueryPromise<GetActiveScheduleForDateData, GetActiveScheduleForDateVariables>;

interface GetActiveScheduleForDateRef {
  ...
  (dc: DataConnect, vars: GetActiveScheduleForDateVariables): QueryRef<GetActiveScheduleForDateData, GetActiveScheduleForDateVariables>;
}
export const getActiveScheduleForDateRef: GetActiveScheduleForDateRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getActiveScheduleForDateRef:
```typescript
const name = getActiveScheduleForDateRef.operationName;
console.log(name);
```

### Variables
The `GetActiveScheduleForDate` query requires an argument of type `GetActiveScheduleForDateVariables`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface GetActiveScheduleForDateVariables {
  targetDate: DateString;
}
```
### Return Type
Recall that executing the `GetActiveScheduleForDate` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetActiveScheduleForDateData`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface GetActiveScheduleForDateData {
  remittanceSchedules: ({
    id: UUIDString;
    dayType: string;
    specificDate?: DateString | null;
    expectedAmount: number;
    note?: string | null;
  } & RemittanceSchedule_Key)[];
}
```
### Using `GetActiveScheduleForDate`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getActiveScheduleForDate, GetActiveScheduleForDateVariables } from '@dataconnect/generated';

// The `GetActiveScheduleForDate` query requires an argument of type `GetActiveScheduleForDateVariables`:
const getActiveScheduleForDateVars: GetActiveScheduleForDateVariables = {
  targetDate: ..., 
};

// Call the `getActiveScheduleForDate()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getActiveScheduleForDate(getActiveScheduleForDateVars);
// Variables can be defined inline as well.
const { data } = await getActiveScheduleForDate({ targetDate: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getActiveScheduleForDate(dataConnect, getActiveScheduleForDateVars);

console.log(data.remittanceSchedules);

// Or, you can use the `Promise` API.
getActiveScheduleForDate(getActiveScheduleForDateVars).then((response) => {
  const data = response.data;
  console.log(data.remittanceSchedules);
});
```

### Using `GetActiveScheduleForDate`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getActiveScheduleForDateRef, GetActiveScheduleForDateVariables } from '@dataconnect/generated';

// The `GetActiveScheduleForDate` query requires an argument of type `GetActiveScheduleForDateVariables`:
const getActiveScheduleForDateVars: GetActiveScheduleForDateVariables = {
  targetDate: ..., 
};

// Call the `getActiveScheduleForDateRef()` function to get a reference to the query.
const ref = getActiveScheduleForDateRef(getActiveScheduleForDateVars);
// Variables can be defined inline as well.
const ref = getActiveScheduleForDateRef({ targetDate: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getActiveScheduleForDateRef(dataConnect, getActiveScheduleForDateVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.remittanceSchedules);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.remittanceSchedules);
});
```

## ListAllRemittanceSchedules
You can execute the `ListAllRemittanceSchedules` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect/index.d.ts](./index.d.ts):
```typescript
listAllRemittanceSchedules(options?: ExecuteQueryOptions): QueryPromise<ListAllRemittanceSchedulesData, undefined>;

interface ListAllRemittanceSchedulesRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListAllRemittanceSchedulesData, undefined>;
}
export const listAllRemittanceSchedulesRef: ListAllRemittanceSchedulesRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
listAllRemittanceSchedules(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListAllRemittanceSchedulesData, undefined>;

interface ListAllRemittanceSchedulesRef {
  ...
  (dc: DataConnect): QueryRef<ListAllRemittanceSchedulesData, undefined>;
}
export const listAllRemittanceSchedulesRef: ListAllRemittanceSchedulesRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the listAllRemittanceSchedulesRef:
```typescript
const name = listAllRemittanceSchedulesRef.operationName;
console.log(name);
```

### Variables
The `ListAllRemittanceSchedules` query has no variables.
### Return Type
Recall that executing the `ListAllRemittanceSchedules` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `ListAllRemittanceSchedulesData`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface ListAllRemittanceSchedulesData {
  remittanceSchedules: ({
    id: UUIDString;
    dayType: string;
    specificDate?: DateString | null;
    expectedAmount: number;
    effectiveFrom: DateString;
    effectiveTo?: DateString | null;
    note?: string | null;
  } & RemittanceSchedule_Key)[];
}
```
### Using `ListAllRemittanceSchedules`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, listAllRemittanceSchedules } from '@dataconnect/generated';


// Call the `listAllRemittanceSchedules()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await listAllRemittanceSchedules();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await listAllRemittanceSchedules(dataConnect);

console.log(data.remittanceSchedules);

// Or, you can use the `Promise` API.
listAllRemittanceSchedules().then((response) => {
  const data = response.data;
  console.log(data.remittanceSchedules);
});
```

### Using `ListAllRemittanceSchedules`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, listAllRemittanceSchedulesRef } from '@dataconnect/generated';


// Call the `listAllRemittanceSchedulesRef()` function to get a reference to the query.
const ref = listAllRemittanceSchedulesRef();

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = listAllRemittanceSchedulesRef(dataConnect);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.remittanceSchedules);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.remittanceSchedules);
});
```

## ListWaiversByRickshaw
You can execute the `ListWaiversByRickshaw` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect/index.d.ts](./index.d.ts):
```typescript
listWaiversByRickshaw(vars: ListWaiversByRickshawVariables, options?: ExecuteQueryOptions): QueryPromise<ListWaiversByRickshawData, ListWaiversByRickshawVariables>;

interface ListWaiversByRickshawRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: ListWaiversByRickshawVariables): QueryRef<ListWaiversByRickshawData, ListWaiversByRickshawVariables>;
}
export const listWaiversByRickshawRef: ListWaiversByRickshawRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
listWaiversByRickshaw(dc: DataConnect, vars: ListWaiversByRickshawVariables, options?: ExecuteQueryOptions): QueryPromise<ListWaiversByRickshawData, ListWaiversByRickshawVariables>;

interface ListWaiversByRickshawRef {
  ...
  (dc: DataConnect, vars: ListWaiversByRickshawVariables): QueryRef<ListWaiversByRickshawData, ListWaiversByRickshawVariables>;
}
export const listWaiversByRickshawRef: ListWaiversByRickshawRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the listWaiversByRickshawRef:
```typescript
const name = listWaiversByRickshawRef.operationName;
console.log(name);
```

### Variables
The `ListWaiversByRickshaw` query requires an argument of type `ListWaiversByRickshawVariables`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface ListWaiversByRickshawVariables {
  plateNumber: string;
}
```
### Return Type
Recall that executing the `ListWaiversByRickshaw` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `ListWaiversByRickshawData`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface ListWaiversByRickshawData {
  remittanceWaivers: ({
    id: UUIDString;
    waiverDate: DateString;
    reason: string;
    createdAt: TimestampString;
  } & RemittanceWaiver_Key)[];
}
```
### Using `ListWaiversByRickshaw`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, listWaiversByRickshaw, ListWaiversByRickshawVariables } from '@dataconnect/generated';

// The `ListWaiversByRickshaw` query requires an argument of type `ListWaiversByRickshawVariables`:
const listWaiversByRickshawVars: ListWaiversByRickshawVariables = {
  plateNumber: ..., 
};

// Call the `listWaiversByRickshaw()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await listWaiversByRickshaw(listWaiversByRickshawVars);
// Variables can be defined inline as well.
const { data } = await listWaiversByRickshaw({ plateNumber: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await listWaiversByRickshaw(dataConnect, listWaiversByRickshawVars);

console.log(data.remittanceWaivers);

// Or, you can use the `Promise` API.
listWaiversByRickshaw(listWaiversByRickshawVars).then((response) => {
  const data = response.data;
  console.log(data.remittanceWaivers);
});
```

### Using `ListWaiversByRickshaw`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, listWaiversByRickshawRef, ListWaiversByRickshawVariables } from '@dataconnect/generated';

// The `ListWaiversByRickshaw` query requires an argument of type `ListWaiversByRickshawVariables`:
const listWaiversByRickshawVars: ListWaiversByRickshawVariables = {
  plateNumber: ..., 
};

// Call the `listWaiversByRickshawRef()` function to get a reference to the query.
const ref = listWaiversByRickshawRef(listWaiversByRickshawVars);
// Variables can be defined inline as well.
const ref = listWaiversByRickshawRef({ plateNumber: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = listWaiversByRickshawRef(dataConnect, listWaiversByRickshawVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.remittanceWaivers);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.remittanceWaivers);
});
```

## CheckWaiverForRickshawOnDate
You can execute the `CheckWaiverForRickshawOnDate` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect/index.d.ts](./index.d.ts):
```typescript
checkWaiverForRickshawOnDate(vars: CheckWaiverForRickshawOnDateVariables, options?: ExecuteQueryOptions): QueryPromise<CheckWaiverForRickshawOnDateData, CheckWaiverForRickshawOnDateVariables>;

interface CheckWaiverForRickshawOnDateRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: CheckWaiverForRickshawOnDateVariables): QueryRef<CheckWaiverForRickshawOnDateData, CheckWaiverForRickshawOnDateVariables>;
}
export const checkWaiverForRickshawOnDateRef: CheckWaiverForRickshawOnDateRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
checkWaiverForRickshawOnDate(dc: DataConnect, vars: CheckWaiverForRickshawOnDateVariables, options?: ExecuteQueryOptions): QueryPromise<CheckWaiverForRickshawOnDateData, CheckWaiverForRickshawOnDateVariables>;

interface CheckWaiverForRickshawOnDateRef {
  ...
  (dc: DataConnect, vars: CheckWaiverForRickshawOnDateVariables): QueryRef<CheckWaiverForRickshawOnDateData, CheckWaiverForRickshawOnDateVariables>;
}
export const checkWaiverForRickshawOnDateRef: CheckWaiverForRickshawOnDateRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the checkWaiverForRickshawOnDateRef:
```typescript
const name = checkWaiverForRickshawOnDateRef.operationName;
console.log(name);
```

### Variables
The `CheckWaiverForRickshawOnDate` query requires an argument of type `CheckWaiverForRickshawOnDateVariables`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface CheckWaiverForRickshawOnDateVariables {
  plateNumber: string;
  targetDate: DateString;
}
```
### Return Type
Recall that executing the `CheckWaiverForRickshawOnDate` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CheckWaiverForRickshawOnDateData`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CheckWaiverForRickshawOnDateData {
  remittanceWaivers: ({
    id: UUIDString;
    reason: string;
  } & RemittanceWaiver_Key)[];
}
```
### Using `CheckWaiverForRickshawOnDate`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, checkWaiverForRickshawOnDate, CheckWaiverForRickshawOnDateVariables } from '@dataconnect/generated';

// The `CheckWaiverForRickshawOnDate` query requires an argument of type `CheckWaiverForRickshawOnDateVariables`:
const checkWaiverForRickshawOnDateVars: CheckWaiverForRickshawOnDateVariables = {
  plateNumber: ..., 
  targetDate: ..., 
};

// Call the `checkWaiverForRickshawOnDate()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await checkWaiverForRickshawOnDate(checkWaiverForRickshawOnDateVars);
// Variables can be defined inline as well.
const { data } = await checkWaiverForRickshawOnDate({ plateNumber: ..., targetDate: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await checkWaiverForRickshawOnDate(dataConnect, checkWaiverForRickshawOnDateVars);

console.log(data.remittanceWaivers);

// Or, you can use the `Promise` API.
checkWaiverForRickshawOnDate(checkWaiverForRickshawOnDateVars).then((response) => {
  const data = response.data;
  console.log(data.remittanceWaivers);
});
```

### Using `CheckWaiverForRickshawOnDate`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, checkWaiverForRickshawOnDateRef, CheckWaiverForRickshawOnDateVariables } from '@dataconnect/generated';

// The `CheckWaiverForRickshawOnDate` query requires an argument of type `CheckWaiverForRickshawOnDateVariables`:
const checkWaiverForRickshawOnDateVars: CheckWaiverForRickshawOnDateVariables = {
  plateNumber: ..., 
  targetDate: ..., 
};

// Call the `checkWaiverForRickshawOnDateRef()` function to get a reference to the query.
const ref = checkWaiverForRickshawOnDateRef(checkWaiverForRickshawOnDateVars);
// Variables can be defined inline as well.
const ref = checkWaiverForRickshawOnDateRef({ plateNumber: ..., targetDate: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = checkWaiverForRickshawOnDateRef(dataConnect, checkWaiverForRickshawOnDateVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.remittanceWaivers);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.remittanceWaivers);
});
```

## ListAllHolidays
You can execute the `ListAllHolidays` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect/index.d.ts](./index.d.ts):
```typescript
listAllHolidays(options?: ExecuteQueryOptions): QueryPromise<ListAllHolidaysData, undefined>;

interface ListAllHolidaysRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListAllHolidaysData, undefined>;
}
export const listAllHolidaysRef: ListAllHolidaysRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
listAllHolidays(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListAllHolidaysData, undefined>;

interface ListAllHolidaysRef {
  ...
  (dc: DataConnect): QueryRef<ListAllHolidaysData, undefined>;
}
export const listAllHolidaysRef: ListAllHolidaysRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the listAllHolidaysRef:
```typescript
const name = listAllHolidaysRef.operationName;
console.log(name);
```

### Variables
The `ListAllHolidays` query has no variables.
### Return Type
Recall that executing the `ListAllHolidays` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `ListAllHolidaysData`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface ListAllHolidaysData {
  holidays: ({
    date: DateString;
    name: string;
    description?: string | null;
    isRecurringAnnually: boolean;
  } & Holiday_Key)[];
}
```
### Using `ListAllHolidays`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, listAllHolidays } from '@dataconnect/generated';


// Call the `listAllHolidays()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await listAllHolidays();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await listAllHolidays(dataConnect);

console.log(data.holidays);

// Or, you can use the `Promise` API.
listAllHolidays().then((response) => {
  const data = response.data;
  console.log(data.holidays);
});
```

### Using `ListAllHolidays`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, listAllHolidaysRef } from '@dataconnect/generated';


// Call the `listAllHolidaysRef()` function to get a reference to the query.
const ref = listAllHolidaysRef();

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = listAllHolidaysRef(dataConnect);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.holidays);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.holidays);
});
```

## GetHolidayByDate
You can execute the `GetHolidayByDate` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect/index.d.ts](./index.d.ts):
```typescript
getHolidayByDate(vars: GetHolidayByDateVariables, options?: ExecuteQueryOptions): QueryPromise<GetHolidayByDateData, GetHolidayByDateVariables>;

interface GetHolidayByDateRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetHolidayByDateVariables): QueryRef<GetHolidayByDateData, GetHolidayByDateVariables>;
}
export const getHolidayByDateRef: GetHolidayByDateRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getHolidayByDate(dc: DataConnect, vars: GetHolidayByDateVariables, options?: ExecuteQueryOptions): QueryPromise<GetHolidayByDateData, GetHolidayByDateVariables>;

interface GetHolidayByDateRef {
  ...
  (dc: DataConnect, vars: GetHolidayByDateVariables): QueryRef<GetHolidayByDateData, GetHolidayByDateVariables>;
}
export const getHolidayByDateRef: GetHolidayByDateRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getHolidayByDateRef:
```typescript
const name = getHolidayByDateRef.operationName;
console.log(name);
```

### Variables
The `GetHolidayByDate` query requires an argument of type `GetHolidayByDateVariables`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface GetHolidayByDateVariables {
  date: DateString;
}
```
### Return Type
Recall that executing the `GetHolidayByDate` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetHolidayByDateData`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface GetHolidayByDateData {
  holiday?: {
    date: DateString;
    name: string;
    description?: string | null;
  } & Holiday_Key;
}
```
### Using `GetHolidayByDate`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getHolidayByDate, GetHolidayByDateVariables } from '@dataconnect/generated';

// The `GetHolidayByDate` query requires an argument of type `GetHolidayByDateVariables`:
const getHolidayByDateVars: GetHolidayByDateVariables = {
  date: ..., 
};

// Call the `getHolidayByDate()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getHolidayByDate(getHolidayByDateVars);
// Variables can be defined inline as well.
const { data } = await getHolidayByDate({ date: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getHolidayByDate(dataConnect, getHolidayByDateVars);

console.log(data.holiday);

// Or, you can use the `Promise` API.
getHolidayByDate(getHolidayByDateVars).then((response) => {
  const data = response.data;
  console.log(data.holiday);
});
```

### Using `GetHolidayByDate`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getHolidayByDateRef, GetHolidayByDateVariables } from '@dataconnect/generated';

// The `GetHolidayByDate` query requires an argument of type `GetHolidayByDateVariables`:
const getHolidayByDateVars: GetHolidayByDateVariables = {
  date: ..., 
};

// Call the `getHolidayByDateRef()` function to get a reference to the query.
const ref = getHolidayByDateRef(getHolidayByDateVars);
// Variables can be defined inline as well.
const ref = getHolidayByDateRef({ date: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getHolidayByDateRef(dataConnect, getHolidayByDateVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.holiday);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.holiday);
});
```

## ListUpcomingHolidays
You can execute the `ListUpcomingHolidays` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect/index.d.ts](./index.d.ts):
```typescript
listUpcomingHolidays(vars: ListUpcomingHolidaysVariables, options?: ExecuteQueryOptions): QueryPromise<ListUpcomingHolidaysData, ListUpcomingHolidaysVariables>;

interface ListUpcomingHolidaysRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: ListUpcomingHolidaysVariables): QueryRef<ListUpcomingHolidaysData, ListUpcomingHolidaysVariables>;
}
export const listUpcomingHolidaysRef: ListUpcomingHolidaysRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
listUpcomingHolidays(dc: DataConnect, vars: ListUpcomingHolidaysVariables, options?: ExecuteQueryOptions): QueryPromise<ListUpcomingHolidaysData, ListUpcomingHolidaysVariables>;

interface ListUpcomingHolidaysRef {
  ...
  (dc: DataConnect, vars: ListUpcomingHolidaysVariables): QueryRef<ListUpcomingHolidaysData, ListUpcomingHolidaysVariables>;
}
export const listUpcomingHolidaysRef: ListUpcomingHolidaysRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the listUpcomingHolidaysRef:
```typescript
const name = listUpcomingHolidaysRef.operationName;
console.log(name);
```

### Variables
The `ListUpcomingHolidays` query requires an argument of type `ListUpcomingHolidaysVariables`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface ListUpcomingHolidaysVariables {
  currentDate: DateString;
}
```
### Return Type
Recall that executing the `ListUpcomingHolidays` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `ListUpcomingHolidaysData`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface ListUpcomingHolidaysData {
  holidays: ({
    date: DateString;
    name: string;
    description?: string | null;
  } & Holiday_Key)[];
}
```
### Using `ListUpcomingHolidays`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, listUpcomingHolidays, ListUpcomingHolidaysVariables } from '@dataconnect/generated';

// The `ListUpcomingHolidays` query requires an argument of type `ListUpcomingHolidaysVariables`:
const listUpcomingHolidaysVars: ListUpcomingHolidaysVariables = {
  currentDate: ..., 
};

// Call the `listUpcomingHolidays()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await listUpcomingHolidays(listUpcomingHolidaysVars);
// Variables can be defined inline as well.
const { data } = await listUpcomingHolidays({ currentDate: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await listUpcomingHolidays(dataConnect, listUpcomingHolidaysVars);

console.log(data.holidays);

// Or, you can use the `Promise` API.
listUpcomingHolidays(listUpcomingHolidaysVars).then((response) => {
  const data = response.data;
  console.log(data.holidays);
});
```

### Using `ListUpcomingHolidays`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, listUpcomingHolidaysRef, ListUpcomingHolidaysVariables } from '@dataconnect/generated';

// The `ListUpcomingHolidays` query requires an argument of type `ListUpcomingHolidaysVariables`:
const listUpcomingHolidaysVars: ListUpcomingHolidaysVariables = {
  currentDate: ..., 
};

// Call the `listUpcomingHolidaysRef()` function to get a reference to the query.
const ref = listUpcomingHolidaysRef(listUpcomingHolidaysVars);
// Variables can be defined inline as well.
const ref = listUpcomingHolidaysRef({ currentDate: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = listUpcomingHolidaysRef(dataConnect, listUpcomingHolidaysVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.holidays);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.holidays);
});
```

## ListAllExpenses
You can execute the `ListAllExpenses` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect/index.d.ts](./index.d.ts):
```typescript
listAllExpenses(options?: ExecuteQueryOptions): QueryPromise<ListAllExpensesData, undefined>;

interface ListAllExpensesRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListAllExpensesData, undefined>;
}
export const listAllExpensesRef: ListAllExpensesRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
listAllExpenses(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListAllExpensesData, undefined>;

interface ListAllExpensesRef {
  ...
  (dc: DataConnect): QueryRef<ListAllExpensesData, undefined>;
}
export const listAllExpensesRef: ListAllExpensesRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the listAllExpensesRef:
```typescript
const name = listAllExpensesRef.operationName;
console.log(name);
```

### Variables
The `ListAllExpenses` query has no variables.
### Return Type
Recall that executing the `ListAllExpenses` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `ListAllExpensesData`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface ListAllExpensesData {
  expenses: ({
    id: UUIDString;
    description: string;
    amount: number;
    expenseDate: DateString;
    category: string;
    rickshaw?: {
      plateNumber: string;
    } & Rickshaw_Key;
  } & Expense_Key)[];
}
```
### Using `ListAllExpenses`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, listAllExpenses } from '@dataconnect/generated';


// Call the `listAllExpenses()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await listAllExpenses();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await listAllExpenses(dataConnect);

console.log(data.expenses);

// Or, you can use the `Promise` API.
listAllExpenses().then((response) => {
  const data = response.data;
  console.log(data.expenses);
});
```

### Using `ListAllExpenses`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, listAllExpensesRef } from '@dataconnect/generated';


// Call the `listAllExpensesRef()` function to get a reference to the query.
const ref = listAllExpensesRef();

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = listAllExpensesRef(dataConnect);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.expenses);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.expenses);
});
```

## ListExpensesByRickshaw
You can execute the `ListExpensesByRickshaw` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect/index.d.ts](./index.d.ts):
```typescript
listExpensesByRickshaw(vars: ListExpensesByRickshawVariables, options?: ExecuteQueryOptions): QueryPromise<ListExpensesByRickshawData, ListExpensesByRickshawVariables>;

interface ListExpensesByRickshawRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: ListExpensesByRickshawVariables): QueryRef<ListExpensesByRickshawData, ListExpensesByRickshawVariables>;
}
export const listExpensesByRickshawRef: ListExpensesByRickshawRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
listExpensesByRickshaw(dc: DataConnect, vars: ListExpensesByRickshawVariables, options?: ExecuteQueryOptions): QueryPromise<ListExpensesByRickshawData, ListExpensesByRickshawVariables>;

interface ListExpensesByRickshawRef {
  ...
  (dc: DataConnect, vars: ListExpensesByRickshawVariables): QueryRef<ListExpensesByRickshawData, ListExpensesByRickshawVariables>;
}
export const listExpensesByRickshawRef: ListExpensesByRickshawRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the listExpensesByRickshawRef:
```typescript
const name = listExpensesByRickshawRef.operationName;
console.log(name);
```

### Variables
The `ListExpensesByRickshaw` query requires an argument of type `ListExpensesByRickshawVariables`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface ListExpensesByRickshawVariables {
  plateNumber: string;
}
```
### Return Type
Recall that executing the `ListExpensesByRickshaw` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `ListExpensesByRickshawData`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface ListExpensesByRickshawData {
  expenses: ({
    id: UUIDString;
    description: string;
    amount: number;
    expenseDate: DateString;
    category: string;
  } & Expense_Key)[];
}
```
### Using `ListExpensesByRickshaw`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, listExpensesByRickshaw, ListExpensesByRickshawVariables } from '@dataconnect/generated';

// The `ListExpensesByRickshaw` query requires an argument of type `ListExpensesByRickshawVariables`:
const listExpensesByRickshawVars: ListExpensesByRickshawVariables = {
  plateNumber: ..., 
};

// Call the `listExpensesByRickshaw()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await listExpensesByRickshaw(listExpensesByRickshawVars);
// Variables can be defined inline as well.
const { data } = await listExpensesByRickshaw({ plateNumber: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await listExpensesByRickshaw(dataConnect, listExpensesByRickshawVars);

console.log(data.expenses);

// Or, you can use the `Promise` API.
listExpensesByRickshaw(listExpensesByRickshawVars).then((response) => {
  const data = response.data;
  console.log(data.expenses);
});
```

### Using `ListExpensesByRickshaw`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, listExpensesByRickshawRef, ListExpensesByRickshawVariables } from '@dataconnect/generated';

// The `ListExpensesByRickshaw` query requires an argument of type `ListExpensesByRickshawVariables`:
const listExpensesByRickshawVars: ListExpensesByRickshawVariables = {
  plateNumber: ..., 
};

// Call the `listExpensesByRickshawRef()` function to get a reference to the query.
const ref = listExpensesByRickshawRef(listExpensesByRickshawVars);
// Variables can be defined inline as well.
const ref = listExpensesByRickshawRef({ plateNumber: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = listExpensesByRickshawRef(dataConnect, listExpensesByRickshawVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.expenses);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.expenses);
});
```

## ListExpensesByCategory
You can execute the `ListExpensesByCategory` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect/index.d.ts](./index.d.ts):
```typescript
listExpensesByCategory(vars: ListExpensesByCategoryVariables, options?: ExecuteQueryOptions): QueryPromise<ListExpensesByCategoryData, ListExpensesByCategoryVariables>;

interface ListExpensesByCategoryRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: ListExpensesByCategoryVariables): QueryRef<ListExpensesByCategoryData, ListExpensesByCategoryVariables>;
}
export const listExpensesByCategoryRef: ListExpensesByCategoryRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
listExpensesByCategory(dc: DataConnect, vars: ListExpensesByCategoryVariables, options?: ExecuteQueryOptions): QueryPromise<ListExpensesByCategoryData, ListExpensesByCategoryVariables>;

interface ListExpensesByCategoryRef {
  ...
  (dc: DataConnect, vars: ListExpensesByCategoryVariables): QueryRef<ListExpensesByCategoryData, ListExpensesByCategoryVariables>;
}
export const listExpensesByCategoryRef: ListExpensesByCategoryRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the listExpensesByCategoryRef:
```typescript
const name = listExpensesByCategoryRef.operationName;
console.log(name);
```

### Variables
The `ListExpensesByCategory` query requires an argument of type `ListExpensesByCategoryVariables`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface ListExpensesByCategoryVariables {
  category: string;
}
```
### Return Type
Recall that executing the `ListExpensesByCategory` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `ListExpensesByCategoryData`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface ListExpensesByCategoryData {
  expenses: ({
    id: UUIDString;
    description: string;
    amount: number;
    expenseDate: DateString;
    rickshaw?: {
      plateNumber: string;
    } & Rickshaw_Key;
  } & Expense_Key)[];
}
```
### Using `ListExpensesByCategory`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, listExpensesByCategory, ListExpensesByCategoryVariables } from '@dataconnect/generated';

// The `ListExpensesByCategory` query requires an argument of type `ListExpensesByCategoryVariables`:
const listExpensesByCategoryVars: ListExpensesByCategoryVariables = {
  category: ..., 
};

// Call the `listExpensesByCategory()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await listExpensesByCategory(listExpensesByCategoryVars);
// Variables can be defined inline as well.
const { data } = await listExpensesByCategory({ category: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await listExpensesByCategory(dataConnect, listExpensesByCategoryVars);

console.log(data.expenses);

// Or, you can use the `Promise` API.
listExpensesByCategory(listExpensesByCategoryVars).then((response) => {
  const data = response.data;
  console.log(data.expenses);
});
```

### Using `ListExpensesByCategory`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, listExpensesByCategoryRef, ListExpensesByCategoryVariables } from '@dataconnect/generated';

// The `ListExpensesByCategory` query requires an argument of type `ListExpensesByCategoryVariables`:
const listExpensesByCategoryVars: ListExpensesByCategoryVariables = {
  category: ..., 
};

// Call the `listExpensesByCategoryRef()` function to get a reference to the query.
const ref = listExpensesByCategoryRef(listExpensesByCategoryVars);
// Variables can be defined inline as well.
const ref = listExpensesByCategoryRef({ category: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = listExpensesByCategoryRef(dataConnect, listExpensesByCategoryVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.expenses);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.expenses);
});
```

## ListExpensesByDateRange
You can execute the `ListExpensesByDateRange` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect/index.d.ts](./index.d.ts):
```typescript
listExpensesByDateRange(vars: ListExpensesByDateRangeVariables, options?: ExecuteQueryOptions): QueryPromise<ListExpensesByDateRangeData, ListExpensesByDateRangeVariables>;

interface ListExpensesByDateRangeRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: ListExpensesByDateRangeVariables): QueryRef<ListExpensesByDateRangeData, ListExpensesByDateRangeVariables>;
}
export const listExpensesByDateRangeRef: ListExpensesByDateRangeRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
listExpensesByDateRange(dc: DataConnect, vars: ListExpensesByDateRangeVariables, options?: ExecuteQueryOptions): QueryPromise<ListExpensesByDateRangeData, ListExpensesByDateRangeVariables>;

interface ListExpensesByDateRangeRef {
  ...
  (dc: DataConnect, vars: ListExpensesByDateRangeVariables): QueryRef<ListExpensesByDateRangeData, ListExpensesByDateRangeVariables>;
}
export const listExpensesByDateRangeRef: ListExpensesByDateRangeRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the listExpensesByDateRangeRef:
```typescript
const name = listExpensesByDateRangeRef.operationName;
console.log(name);
```

### Variables
The `ListExpensesByDateRange` query requires an argument of type `ListExpensesByDateRangeVariables`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface ListExpensesByDateRangeVariables {
  startDate: DateString;
  endDate: DateString;
}
```
### Return Type
Recall that executing the `ListExpensesByDateRange` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `ListExpensesByDateRangeData`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface ListExpensesByDateRangeData {
  expenses: ({
    id: UUIDString;
    description: string;
    amount: number;
    expenseDate: DateString;
    category: string;
    rickshaw?: {
      plateNumber: string;
    } & Rickshaw_Key;
  } & Expense_Key)[];
}
```
### Using `ListExpensesByDateRange`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, listExpensesByDateRange, ListExpensesByDateRangeVariables } from '@dataconnect/generated';

// The `ListExpensesByDateRange` query requires an argument of type `ListExpensesByDateRangeVariables`:
const listExpensesByDateRangeVars: ListExpensesByDateRangeVariables = {
  startDate: ..., 
  endDate: ..., 
};

// Call the `listExpensesByDateRange()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await listExpensesByDateRange(listExpensesByDateRangeVars);
// Variables can be defined inline as well.
const { data } = await listExpensesByDateRange({ startDate: ..., endDate: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await listExpensesByDateRange(dataConnect, listExpensesByDateRangeVars);

console.log(data.expenses);

// Or, you can use the `Promise` API.
listExpensesByDateRange(listExpensesByDateRangeVars).then((response) => {
  const data = response.data;
  console.log(data.expenses);
});
```

### Using `ListExpensesByDateRange`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, listExpensesByDateRangeRef, ListExpensesByDateRangeVariables } from '@dataconnect/generated';

// The `ListExpensesByDateRange` query requires an argument of type `ListExpensesByDateRangeVariables`:
const listExpensesByDateRangeVars: ListExpensesByDateRangeVariables = {
  startDate: ..., 
  endDate: ..., 
};

// Call the `listExpensesByDateRangeRef()` function to get a reference to the query.
const ref = listExpensesByDateRangeRef(listExpensesByDateRangeVars);
// Variables can be defined inline as well.
const ref = listExpensesByDateRangeRef({ startDate: ..., endDate: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = listExpensesByDateRangeRef(dataConnect, listExpensesByDateRangeVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.expenses);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.expenses);
});
```

## ListServiceRecordsByRickshaw
You can execute the `ListServiceRecordsByRickshaw` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect/index.d.ts](./index.d.ts):
```typescript
listServiceRecordsByRickshaw(vars: ListServiceRecordsByRickshawVariables, options?: ExecuteQueryOptions): QueryPromise<ListServiceRecordsByRickshawData, ListServiceRecordsByRickshawVariables>;

interface ListServiceRecordsByRickshawRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: ListServiceRecordsByRickshawVariables): QueryRef<ListServiceRecordsByRickshawData, ListServiceRecordsByRickshawVariables>;
}
export const listServiceRecordsByRickshawRef: ListServiceRecordsByRickshawRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
listServiceRecordsByRickshaw(dc: DataConnect, vars: ListServiceRecordsByRickshawVariables, options?: ExecuteQueryOptions): QueryPromise<ListServiceRecordsByRickshawData, ListServiceRecordsByRickshawVariables>;

interface ListServiceRecordsByRickshawRef {
  ...
  (dc: DataConnect, vars: ListServiceRecordsByRickshawVariables): QueryRef<ListServiceRecordsByRickshawData, ListServiceRecordsByRickshawVariables>;
}
export const listServiceRecordsByRickshawRef: ListServiceRecordsByRickshawRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the listServiceRecordsByRickshawRef:
```typescript
const name = listServiceRecordsByRickshawRef.operationName;
console.log(name);
```

### Variables
The `ListServiceRecordsByRickshaw` query requires an argument of type `ListServiceRecordsByRickshawVariables`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface ListServiceRecordsByRickshawVariables {
  plateNumber: string;
}
```
### Return Type
Recall that executing the `ListServiceRecordsByRickshaw` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `ListServiceRecordsByRickshawData`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface ListServiceRecordsByRickshawData {
  serviceRecords: ({
    id: UUIDString;
    serviceType: string;
    description: string;
    mileageAtService: number;
    cost: number;
    serviceDate: DateString;
    mechanicName?: string | null;
    receiptUrl?: string | null;
  } & ServiceRecord_Key)[];
}
```
### Using `ListServiceRecordsByRickshaw`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, listServiceRecordsByRickshaw, ListServiceRecordsByRickshawVariables } from '@dataconnect/generated';

// The `ListServiceRecordsByRickshaw` query requires an argument of type `ListServiceRecordsByRickshawVariables`:
const listServiceRecordsByRickshawVars: ListServiceRecordsByRickshawVariables = {
  plateNumber: ..., 
};

// Call the `listServiceRecordsByRickshaw()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await listServiceRecordsByRickshaw(listServiceRecordsByRickshawVars);
// Variables can be defined inline as well.
const { data } = await listServiceRecordsByRickshaw({ plateNumber: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await listServiceRecordsByRickshaw(dataConnect, listServiceRecordsByRickshawVars);

console.log(data.serviceRecords);

// Or, you can use the `Promise` API.
listServiceRecordsByRickshaw(listServiceRecordsByRickshawVars).then((response) => {
  const data = response.data;
  console.log(data.serviceRecords);
});
```

### Using `ListServiceRecordsByRickshaw`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, listServiceRecordsByRickshawRef, ListServiceRecordsByRickshawVariables } from '@dataconnect/generated';

// The `ListServiceRecordsByRickshaw` query requires an argument of type `ListServiceRecordsByRickshawVariables`:
const listServiceRecordsByRickshawVars: ListServiceRecordsByRickshawVariables = {
  plateNumber: ..., 
};

// Call the `listServiceRecordsByRickshawRef()` function to get a reference to the query.
const ref = listServiceRecordsByRickshawRef(listServiceRecordsByRickshawVars);
// Variables can be defined inline as well.
const ref = listServiceRecordsByRickshawRef({ plateNumber: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = listServiceRecordsByRickshawRef(dataConnect, listServiceRecordsByRickshawVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.serviceRecords);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.serviceRecords);
});
```

## ListServiceRecordsByDateRange
You can execute the `ListServiceRecordsByDateRange` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect/index.d.ts](./index.d.ts):
```typescript
listServiceRecordsByDateRange(vars: ListServiceRecordsByDateRangeVariables, options?: ExecuteQueryOptions): QueryPromise<ListServiceRecordsByDateRangeData, ListServiceRecordsByDateRangeVariables>;

interface ListServiceRecordsByDateRangeRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: ListServiceRecordsByDateRangeVariables): QueryRef<ListServiceRecordsByDateRangeData, ListServiceRecordsByDateRangeVariables>;
}
export const listServiceRecordsByDateRangeRef: ListServiceRecordsByDateRangeRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
listServiceRecordsByDateRange(dc: DataConnect, vars: ListServiceRecordsByDateRangeVariables, options?: ExecuteQueryOptions): QueryPromise<ListServiceRecordsByDateRangeData, ListServiceRecordsByDateRangeVariables>;

interface ListServiceRecordsByDateRangeRef {
  ...
  (dc: DataConnect, vars: ListServiceRecordsByDateRangeVariables): QueryRef<ListServiceRecordsByDateRangeData, ListServiceRecordsByDateRangeVariables>;
}
export const listServiceRecordsByDateRangeRef: ListServiceRecordsByDateRangeRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the listServiceRecordsByDateRangeRef:
```typescript
const name = listServiceRecordsByDateRangeRef.operationName;
console.log(name);
```

### Variables
The `ListServiceRecordsByDateRange` query requires an argument of type `ListServiceRecordsByDateRangeVariables`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface ListServiceRecordsByDateRangeVariables {
  startDate: DateString;
  endDate: DateString;
}
```
### Return Type
Recall that executing the `ListServiceRecordsByDateRange` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `ListServiceRecordsByDateRangeData`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface ListServiceRecordsByDateRangeData {
  serviceRecords: ({
    id: UUIDString;
    serviceType: string;
    cost: number;
    serviceDate: DateString;
    rickshaw: {
      plateNumber: string;
    } & Rickshaw_Key;
  } & ServiceRecord_Key)[];
}
```
### Using `ListServiceRecordsByDateRange`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, listServiceRecordsByDateRange, ListServiceRecordsByDateRangeVariables } from '@dataconnect/generated';

// The `ListServiceRecordsByDateRange` query requires an argument of type `ListServiceRecordsByDateRangeVariables`:
const listServiceRecordsByDateRangeVars: ListServiceRecordsByDateRangeVariables = {
  startDate: ..., 
  endDate: ..., 
};

// Call the `listServiceRecordsByDateRange()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await listServiceRecordsByDateRange(listServiceRecordsByDateRangeVars);
// Variables can be defined inline as well.
const { data } = await listServiceRecordsByDateRange({ startDate: ..., endDate: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await listServiceRecordsByDateRange(dataConnect, listServiceRecordsByDateRangeVars);

console.log(data.serviceRecords);

// Or, you can use the `Promise` API.
listServiceRecordsByDateRange(listServiceRecordsByDateRangeVars).then((response) => {
  const data = response.data;
  console.log(data.serviceRecords);
});
```

### Using `ListServiceRecordsByDateRange`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, listServiceRecordsByDateRangeRef, ListServiceRecordsByDateRangeVariables } from '@dataconnect/generated';

// The `ListServiceRecordsByDateRange` query requires an argument of type `ListServiceRecordsByDateRangeVariables`:
const listServiceRecordsByDateRangeVars: ListServiceRecordsByDateRangeVariables = {
  startDate: ..., 
  endDate: ..., 
};

// Call the `listServiceRecordsByDateRangeRef()` function to get a reference to the query.
const ref = listServiceRecordsByDateRangeRef(listServiceRecordsByDateRangeVars);
// Variables can be defined inline as well.
const ref = listServiceRecordsByDateRangeRef({ startDate: ..., endDate: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = listServiceRecordsByDateRangeRef(dataConnect, listServiceRecordsByDateRangeVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.serviceRecords);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.serviceRecords);
});
```

## GetLastServiceForRickshaw
You can execute the `GetLastServiceForRickshaw` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect/index.d.ts](./index.d.ts):
```typescript
getLastServiceForRickshaw(vars: GetLastServiceForRickshawVariables, options?: ExecuteQueryOptions): QueryPromise<GetLastServiceForRickshawData, GetLastServiceForRickshawVariables>;

interface GetLastServiceForRickshawRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetLastServiceForRickshawVariables): QueryRef<GetLastServiceForRickshawData, GetLastServiceForRickshawVariables>;
}
export const getLastServiceForRickshawRef: GetLastServiceForRickshawRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getLastServiceForRickshaw(dc: DataConnect, vars: GetLastServiceForRickshawVariables, options?: ExecuteQueryOptions): QueryPromise<GetLastServiceForRickshawData, GetLastServiceForRickshawVariables>;

interface GetLastServiceForRickshawRef {
  ...
  (dc: DataConnect, vars: GetLastServiceForRickshawVariables): QueryRef<GetLastServiceForRickshawData, GetLastServiceForRickshawVariables>;
}
export const getLastServiceForRickshawRef: GetLastServiceForRickshawRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getLastServiceForRickshawRef:
```typescript
const name = getLastServiceForRickshawRef.operationName;
console.log(name);
```

### Variables
The `GetLastServiceForRickshaw` query requires an argument of type `GetLastServiceForRickshawVariables`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface GetLastServiceForRickshawVariables {
  plateNumber: string;
}
```
### Return Type
Recall that executing the `GetLastServiceForRickshaw` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetLastServiceForRickshawData`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface GetLastServiceForRickshawData {
  serviceRecords: ({
    id: UUIDString;
    serviceType: string;
    mileageAtService: number;
    serviceDate: DateString;
    description: string;
  } & ServiceRecord_Key)[];
}
```
### Using `GetLastServiceForRickshaw`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getLastServiceForRickshaw, GetLastServiceForRickshawVariables } from '@dataconnect/generated';

// The `GetLastServiceForRickshaw` query requires an argument of type `GetLastServiceForRickshawVariables`:
const getLastServiceForRickshawVars: GetLastServiceForRickshawVariables = {
  plateNumber: ..., 
};

// Call the `getLastServiceForRickshaw()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getLastServiceForRickshaw(getLastServiceForRickshawVars);
// Variables can be defined inline as well.
const { data } = await getLastServiceForRickshaw({ plateNumber: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getLastServiceForRickshaw(dataConnect, getLastServiceForRickshawVars);

console.log(data.serviceRecords);

// Or, you can use the `Promise` API.
getLastServiceForRickshaw(getLastServiceForRickshawVars).then((response) => {
  const data = response.data;
  console.log(data.serviceRecords);
});
```

### Using `GetLastServiceForRickshaw`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getLastServiceForRickshawRef, GetLastServiceForRickshawVariables } from '@dataconnect/generated';

// The `GetLastServiceForRickshaw` query requires an argument of type `GetLastServiceForRickshawVariables`:
const getLastServiceForRickshawVars: GetLastServiceForRickshawVariables = {
  plateNumber: ..., 
};

// Call the `getLastServiceForRickshawRef()` function to get a reference to the query.
const ref = getLastServiceForRickshawRef(getLastServiceForRickshawVars);
// Variables can be defined inline as well.
const ref = getLastServiceForRickshawRef({ plateNumber: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getLastServiceForRickshawRef(dataConnect, getLastServiceForRickshawVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.serviceRecords);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.serviceRecords);
});
```

## GetCurrentInsuranceCoverForRickshaw
You can execute the `GetCurrentInsuranceCoverForRickshaw` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect/index.d.ts](./index.d.ts):
```typescript
getCurrentInsuranceCoverForRickshaw(vars: GetCurrentInsuranceCoverForRickshawVariables, options?: ExecuteQueryOptions): QueryPromise<GetCurrentInsuranceCoverForRickshawData, GetCurrentInsuranceCoverForRickshawVariables>;

interface GetCurrentInsuranceCoverForRickshawRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetCurrentInsuranceCoverForRickshawVariables): QueryRef<GetCurrentInsuranceCoverForRickshawData, GetCurrentInsuranceCoverForRickshawVariables>;
}
export const getCurrentInsuranceCoverForRickshawRef: GetCurrentInsuranceCoverForRickshawRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getCurrentInsuranceCoverForRickshaw(dc: DataConnect, vars: GetCurrentInsuranceCoverForRickshawVariables, options?: ExecuteQueryOptions): QueryPromise<GetCurrentInsuranceCoverForRickshawData, GetCurrentInsuranceCoverForRickshawVariables>;

interface GetCurrentInsuranceCoverForRickshawRef {
  ...
  (dc: DataConnect, vars: GetCurrentInsuranceCoverForRickshawVariables): QueryRef<GetCurrentInsuranceCoverForRickshawData, GetCurrentInsuranceCoverForRickshawVariables>;
}
export const getCurrentInsuranceCoverForRickshawRef: GetCurrentInsuranceCoverForRickshawRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getCurrentInsuranceCoverForRickshawRef:
```typescript
const name = getCurrentInsuranceCoverForRickshawRef.operationName;
console.log(name);
```

### Variables
The `GetCurrentInsuranceCoverForRickshaw` query requires an argument of type `GetCurrentInsuranceCoverForRickshawVariables`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface GetCurrentInsuranceCoverForRickshawVariables {
  plateNumber: string;
  today: DateString;
}
```
### Return Type
Recall that executing the `GetCurrentInsuranceCoverForRickshaw` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetCurrentInsuranceCoverForRickshawData`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface GetCurrentInsuranceCoverForRickshawData {
  insuranceCovers: ({
    id: UUIDString;
    insuranceCompany: string;
    insurancePolicy: string;
    cost: number;
    insuranceExpiry: DateString;
    insuranceDocumentUrl?: string | null;
  } & InsuranceCover_Key)[];
}
```
### Using `GetCurrentInsuranceCoverForRickshaw`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getCurrentInsuranceCoverForRickshaw, GetCurrentInsuranceCoverForRickshawVariables } from '@dataconnect/generated';

// The `GetCurrentInsuranceCoverForRickshaw` query requires an argument of type `GetCurrentInsuranceCoverForRickshawVariables`:
const getCurrentInsuranceCoverForRickshawVars: GetCurrentInsuranceCoverForRickshawVariables = {
  plateNumber: ..., 
  today: ..., 
};

// Call the `getCurrentInsuranceCoverForRickshaw()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getCurrentInsuranceCoverForRickshaw(getCurrentInsuranceCoverForRickshawVars);
// Variables can be defined inline as well.
const { data } = await getCurrentInsuranceCoverForRickshaw({ plateNumber: ..., today: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getCurrentInsuranceCoverForRickshaw(dataConnect, getCurrentInsuranceCoverForRickshawVars);

console.log(data.insuranceCovers);

// Or, you can use the `Promise` API.
getCurrentInsuranceCoverForRickshaw(getCurrentInsuranceCoverForRickshawVars).then((response) => {
  const data = response.data;
  console.log(data.insuranceCovers);
});
```

### Using `GetCurrentInsuranceCoverForRickshaw`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getCurrentInsuranceCoverForRickshawRef, GetCurrentInsuranceCoverForRickshawVariables } from '@dataconnect/generated';

// The `GetCurrentInsuranceCoverForRickshaw` query requires an argument of type `GetCurrentInsuranceCoverForRickshawVariables`:
const getCurrentInsuranceCoverForRickshawVars: GetCurrentInsuranceCoverForRickshawVariables = {
  plateNumber: ..., 
  today: ..., 
};

// Call the `getCurrentInsuranceCoverForRickshawRef()` function to get a reference to the query.
const ref = getCurrentInsuranceCoverForRickshawRef(getCurrentInsuranceCoverForRickshawVars);
// Variables can be defined inline as well.
const ref = getCurrentInsuranceCoverForRickshawRef({ plateNumber: ..., today: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getCurrentInsuranceCoverForRickshawRef(dataConnect, getCurrentInsuranceCoverForRickshawVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.insuranceCovers);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.insuranceCovers);
});
```

## ListAllInsuranceCovers
You can execute the `ListAllInsuranceCovers` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect/index.d.ts](./index.d.ts):
```typescript
listAllInsuranceCovers(options?: ExecuteQueryOptions): QueryPromise<ListAllInsuranceCoversData, undefined>;

interface ListAllInsuranceCoversRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListAllInsuranceCoversData, undefined>;
}
export const listAllInsuranceCoversRef: ListAllInsuranceCoversRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
listAllInsuranceCovers(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListAllInsuranceCoversData, undefined>;

interface ListAllInsuranceCoversRef {
  ...
  (dc: DataConnect): QueryRef<ListAllInsuranceCoversData, undefined>;
}
export const listAllInsuranceCoversRef: ListAllInsuranceCoversRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the listAllInsuranceCoversRef:
```typescript
const name = listAllInsuranceCoversRef.operationName;
console.log(name);
```

### Variables
The `ListAllInsuranceCovers` query has no variables.
### Return Type
Recall that executing the `ListAllInsuranceCovers` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `ListAllInsuranceCoversData`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface ListAllInsuranceCoversData {
  insuranceCovers: ({
    id: UUIDString;
    insuranceCompany: string;
    insurancePolicy: string;
    insuranceExpiry: DateString;
    rickshaw: {
      plateNumber: string;
    } & Rickshaw_Key;
  } & InsuranceCover_Key)[];
}
```
### Using `ListAllInsuranceCovers`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, listAllInsuranceCovers } from '@dataconnect/generated';


// Call the `listAllInsuranceCovers()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await listAllInsuranceCovers();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await listAllInsuranceCovers(dataConnect);

console.log(data.insuranceCovers);

// Or, you can use the `Promise` API.
listAllInsuranceCovers().then((response) => {
  const data = response.data;
  console.log(data.insuranceCovers);
});
```

### Using `ListAllInsuranceCovers`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, listAllInsuranceCoversRef } from '@dataconnect/generated';


// Call the `listAllInsuranceCoversRef()` function to get a reference to the query.
const ref = listAllInsuranceCoversRef();

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = listAllInsuranceCoversRef(dataConnect);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.insuranceCovers);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.insuranceCovers);
});
```

## ListInsuranceExpiringSoon
You can execute the `ListInsuranceExpiringSoon` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect/index.d.ts](./index.d.ts):
```typescript
listInsuranceExpiringSoon(vars: ListInsuranceExpiringSoonVariables, options?: ExecuteQueryOptions): QueryPromise<ListInsuranceExpiringSoonData, ListInsuranceExpiringSoonVariables>;

interface ListInsuranceExpiringSoonRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: ListInsuranceExpiringSoonVariables): QueryRef<ListInsuranceExpiringSoonData, ListInsuranceExpiringSoonVariables>;
}
export const listInsuranceExpiringSoonRef: ListInsuranceExpiringSoonRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
listInsuranceExpiringSoon(dc: DataConnect, vars: ListInsuranceExpiringSoonVariables, options?: ExecuteQueryOptions): QueryPromise<ListInsuranceExpiringSoonData, ListInsuranceExpiringSoonVariables>;

interface ListInsuranceExpiringSoonRef {
  ...
  (dc: DataConnect, vars: ListInsuranceExpiringSoonVariables): QueryRef<ListInsuranceExpiringSoonData, ListInsuranceExpiringSoonVariables>;
}
export const listInsuranceExpiringSoonRef: ListInsuranceExpiringSoonRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the listInsuranceExpiringSoonRef:
```typescript
const name = listInsuranceExpiringSoonRef.operationName;
console.log(name);
```

### Variables
The `ListInsuranceExpiringSoon` query requires an argument of type `ListInsuranceExpiringSoonVariables`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface ListInsuranceExpiringSoonVariables {
  expiryThresholdDate: DateString;
}
```
### Return Type
Recall that executing the `ListInsuranceExpiringSoon` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `ListInsuranceExpiringSoonData`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface ListInsuranceExpiringSoonData {
  insuranceCovers: ({
    id: UUIDString;
    insuranceCompany: string;
    insurancePolicy: string;
    insuranceExpiry: DateString;
    rickshaw: {
      plateNumber: string;
    } & Rickshaw_Key;
  } & InsuranceCover_Key)[];
}
```
### Using `ListInsuranceExpiringSoon`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, listInsuranceExpiringSoon, ListInsuranceExpiringSoonVariables } from '@dataconnect/generated';

// The `ListInsuranceExpiringSoon` query requires an argument of type `ListInsuranceExpiringSoonVariables`:
const listInsuranceExpiringSoonVars: ListInsuranceExpiringSoonVariables = {
  expiryThresholdDate: ..., 
};

// Call the `listInsuranceExpiringSoon()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await listInsuranceExpiringSoon(listInsuranceExpiringSoonVars);
// Variables can be defined inline as well.
const { data } = await listInsuranceExpiringSoon({ expiryThresholdDate: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await listInsuranceExpiringSoon(dataConnect, listInsuranceExpiringSoonVars);

console.log(data.insuranceCovers);

// Or, you can use the `Promise` API.
listInsuranceExpiringSoon(listInsuranceExpiringSoonVars).then((response) => {
  const data = response.data;
  console.log(data.insuranceCovers);
});
```

### Using `ListInsuranceExpiringSoon`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, listInsuranceExpiringSoonRef, ListInsuranceExpiringSoonVariables } from '@dataconnect/generated';

// The `ListInsuranceExpiringSoon` query requires an argument of type `ListInsuranceExpiringSoonVariables`:
const listInsuranceExpiringSoonVars: ListInsuranceExpiringSoonVariables = {
  expiryThresholdDate: ..., 
};

// Call the `listInsuranceExpiringSoonRef()` function to get a reference to the query.
const ref = listInsuranceExpiringSoonRef(listInsuranceExpiringSoonVars);
// Variables can be defined inline as well.
const ref = listInsuranceExpiringSoonRef({ expiryThresholdDate: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = listInsuranceExpiringSoonRef(dataConnect, listInsuranceExpiringSoonVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.insuranceCovers);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.insuranceCovers);
});
```

## ListAllIncidents
You can execute the `ListAllIncidents` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect/index.d.ts](./index.d.ts):
```typescript
listAllIncidents(options?: ExecuteQueryOptions): QueryPromise<ListAllIncidentsData, undefined>;

interface ListAllIncidentsRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListAllIncidentsData, undefined>;
}
export const listAllIncidentsRef: ListAllIncidentsRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
listAllIncidents(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListAllIncidentsData, undefined>;

interface ListAllIncidentsRef {
  ...
  (dc: DataConnect): QueryRef<ListAllIncidentsData, undefined>;
}
export const listAllIncidentsRef: ListAllIncidentsRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the listAllIncidentsRef:
```typescript
const name = listAllIncidentsRef.operationName;
console.log(name);
```

### Variables
The `ListAllIncidents` query has no variables.
### Return Type
Recall that executing the `ListAllIncidents` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `ListAllIncidentsData`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface ListAllIncidentsData {
  incidents: ({
    id: UUIDString;
    type: string;
    description: string;
    isResolved: boolean;
    incidentDate: DateString;
    rickshaw: {
      plateNumber: string;
    } & Rickshaw_Key;
  } & Incident_Key)[];
}
```
### Using `ListAllIncidents`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, listAllIncidents } from '@dataconnect/generated';


// Call the `listAllIncidents()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await listAllIncidents();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await listAllIncidents(dataConnect);

console.log(data.incidents);

// Or, you can use the `Promise` API.
listAllIncidents().then((response) => {
  const data = response.data;
  console.log(data.incidents);
});
```

### Using `ListAllIncidents`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, listAllIncidentsRef } from '@dataconnect/generated';


// Call the `listAllIncidentsRef()` function to get a reference to the query.
const ref = listAllIncidentsRef();

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = listAllIncidentsRef(dataConnect);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.incidents);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.incidents);
});
```

## ListIncidentsByRickshaw
You can execute the `ListIncidentsByRickshaw` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect/index.d.ts](./index.d.ts):
```typescript
listIncidentsByRickshaw(vars: ListIncidentsByRickshawVariables, options?: ExecuteQueryOptions): QueryPromise<ListIncidentsByRickshawData, ListIncidentsByRickshawVariables>;

interface ListIncidentsByRickshawRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: ListIncidentsByRickshawVariables): QueryRef<ListIncidentsByRickshawData, ListIncidentsByRickshawVariables>;
}
export const listIncidentsByRickshawRef: ListIncidentsByRickshawRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
listIncidentsByRickshaw(dc: DataConnect, vars: ListIncidentsByRickshawVariables, options?: ExecuteQueryOptions): QueryPromise<ListIncidentsByRickshawData, ListIncidentsByRickshawVariables>;

interface ListIncidentsByRickshawRef {
  ...
  (dc: DataConnect, vars: ListIncidentsByRickshawVariables): QueryRef<ListIncidentsByRickshawData, ListIncidentsByRickshawVariables>;
}
export const listIncidentsByRickshawRef: ListIncidentsByRickshawRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the listIncidentsByRickshawRef:
```typescript
const name = listIncidentsByRickshawRef.operationName;
console.log(name);
```

### Variables
The `ListIncidentsByRickshaw` query requires an argument of type `ListIncidentsByRickshawVariables`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface ListIncidentsByRickshawVariables {
  plateNumber: string;
}
```
### Return Type
Recall that executing the `ListIncidentsByRickshaw` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `ListIncidentsByRickshawData`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface ListIncidentsByRickshawData {
  incidents: ({
    id: UUIDString;
    type: string;
    description: string;
    isResolved: boolean;
    incidentDate: DateString;
    costIncurred?: number | null;
  } & Incident_Key)[];
}
```
### Using `ListIncidentsByRickshaw`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, listIncidentsByRickshaw, ListIncidentsByRickshawVariables } from '@dataconnect/generated';

// The `ListIncidentsByRickshaw` query requires an argument of type `ListIncidentsByRickshawVariables`:
const listIncidentsByRickshawVars: ListIncidentsByRickshawVariables = {
  plateNumber: ..., 
};

// Call the `listIncidentsByRickshaw()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await listIncidentsByRickshaw(listIncidentsByRickshawVars);
// Variables can be defined inline as well.
const { data } = await listIncidentsByRickshaw({ plateNumber: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await listIncidentsByRickshaw(dataConnect, listIncidentsByRickshawVars);

console.log(data.incidents);

// Or, you can use the `Promise` API.
listIncidentsByRickshaw(listIncidentsByRickshawVars).then((response) => {
  const data = response.data;
  console.log(data.incidents);
});
```

### Using `ListIncidentsByRickshaw`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, listIncidentsByRickshawRef, ListIncidentsByRickshawVariables } from '@dataconnect/generated';

// The `ListIncidentsByRickshaw` query requires an argument of type `ListIncidentsByRickshawVariables`:
const listIncidentsByRickshawVars: ListIncidentsByRickshawVariables = {
  plateNumber: ..., 
};

// Call the `listIncidentsByRickshawRef()` function to get a reference to the query.
const ref = listIncidentsByRickshawRef(listIncidentsByRickshawVars);
// Variables can be defined inline as well.
const ref = listIncidentsByRickshawRef({ plateNumber: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = listIncidentsByRickshawRef(dataConnect, listIncidentsByRickshawVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.incidents);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.incidents);
});
```

## ListUnresolvedIncidents
You can execute the `ListUnresolvedIncidents` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect/index.d.ts](./index.d.ts):
```typescript
listUnresolvedIncidents(options?: ExecuteQueryOptions): QueryPromise<ListUnresolvedIncidentsData, undefined>;

interface ListUnresolvedIncidentsRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListUnresolvedIncidentsData, undefined>;
}
export const listUnresolvedIncidentsRef: ListUnresolvedIncidentsRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
listUnresolvedIncidents(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListUnresolvedIncidentsData, undefined>;

interface ListUnresolvedIncidentsRef {
  ...
  (dc: DataConnect): QueryRef<ListUnresolvedIncidentsData, undefined>;
}
export const listUnresolvedIncidentsRef: ListUnresolvedIncidentsRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the listUnresolvedIncidentsRef:
```typescript
const name = listUnresolvedIncidentsRef.operationName;
console.log(name);
```

### Variables
The `ListUnresolvedIncidents` query has no variables.
### Return Type
Recall that executing the `ListUnresolvedIncidents` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `ListUnresolvedIncidentsData`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface ListUnresolvedIncidentsData {
  incidents: ({
    id: UUIDString;
    type: string;
    description: string;
    incidentDate: DateString;
    location?: string | null;
    rickshaw: {
      plateNumber: string;
    } & Rickshaw_Key;
    operator?: {
      id: UUIDString;
      name: string;
    } & Operator_Key;
  } & Incident_Key)[];
}
```
### Using `ListUnresolvedIncidents`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, listUnresolvedIncidents } from '@dataconnect/generated';


// Call the `listUnresolvedIncidents()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await listUnresolvedIncidents();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await listUnresolvedIncidents(dataConnect);

console.log(data.incidents);

// Or, you can use the `Promise` API.
listUnresolvedIncidents().then((response) => {
  const data = response.data;
  console.log(data.incidents);
});
```

### Using `ListUnresolvedIncidents`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, listUnresolvedIncidentsRef } from '@dataconnect/generated';


// Call the `listUnresolvedIncidentsRef()` function to get a reference to the query.
const ref = listUnresolvedIncidentsRef();

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = listUnresolvedIncidentsRef(dataConnect);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.incidents);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.incidents);
});
```

## GetUserById
You can execute the `GetUserById` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect/index.d.ts](./index.d.ts):
```typescript
getUserById(vars: GetUserByIdVariables, options?: ExecuteQueryOptions): QueryPromise<GetUserByIdData, GetUserByIdVariables>;

interface GetUserByIdRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetUserByIdVariables): QueryRef<GetUserByIdData, GetUserByIdVariables>;
}
export const getUserByIdRef: GetUserByIdRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getUserById(dc: DataConnect, vars: GetUserByIdVariables, options?: ExecuteQueryOptions): QueryPromise<GetUserByIdData, GetUserByIdVariables>;

interface GetUserByIdRef {
  ...
  (dc: DataConnect, vars: GetUserByIdVariables): QueryRef<GetUserByIdData, GetUserByIdVariables>;
}
export const getUserByIdRef: GetUserByIdRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getUserByIdRef:
```typescript
const name = getUserByIdRef.operationName;
console.log(name);
```

### Variables
The `GetUserById` query requires an argument of type `GetUserByIdVariables`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface GetUserByIdVariables {
  id: UUIDString;
}
```
### Return Type
Recall that executing the `GetUserById` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetUserByIdData`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface GetUserByIdData {
  user?: {
    id: UUIDString;
    name: string;
    email: string;
    role: string;
    isActive?: boolean | null;
    lastLogin?: TimestampString | null;
  } & User_Key;
}
```
### Using `GetUserById`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getUserById, GetUserByIdVariables } from '@dataconnect/generated';

// The `GetUserById` query requires an argument of type `GetUserByIdVariables`:
const getUserByIdVars: GetUserByIdVariables = {
  id: ..., 
};

// Call the `getUserById()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getUserById(getUserByIdVars);
// Variables can be defined inline as well.
const { data } = await getUserById({ id: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getUserById(dataConnect, getUserByIdVars);

console.log(data.user);

// Or, you can use the `Promise` API.
getUserById(getUserByIdVars).then((response) => {
  const data = response.data;
  console.log(data.user);
});
```

### Using `GetUserById`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getUserByIdRef, GetUserByIdVariables } from '@dataconnect/generated';

// The `GetUserById` query requires an argument of type `GetUserByIdVariables`:
const getUserByIdVars: GetUserByIdVariables = {
  id: ..., 
};

// Call the `getUserByIdRef()` function to get a reference to the query.
const ref = getUserByIdRef(getUserByIdVars);
// Variables can be defined inline as well.
const ref = getUserByIdRef({ id: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getUserByIdRef(dataConnect, getUserByIdVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.user);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.user);
});
```

## GetUserByEmail
You can execute the `GetUserByEmail` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect/index.d.ts](./index.d.ts):
```typescript
getUserByEmail(vars: GetUserByEmailVariables, options?: ExecuteQueryOptions): QueryPromise<GetUserByEmailData, GetUserByEmailVariables>;

interface GetUserByEmailRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetUserByEmailVariables): QueryRef<GetUserByEmailData, GetUserByEmailVariables>;
}
export const getUserByEmailRef: GetUserByEmailRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getUserByEmail(dc: DataConnect, vars: GetUserByEmailVariables, options?: ExecuteQueryOptions): QueryPromise<GetUserByEmailData, GetUserByEmailVariables>;

interface GetUserByEmailRef {
  ...
  (dc: DataConnect, vars: GetUserByEmailVariables): QueryRef<GetUserByEmailData, GetUserByEmailVariables>;
}
export const getUserByEmailRef: GetUserByEmailRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getUserByEmailRef:
```typescript
const name = getUserByEmailRef.operationName;
console.log(name);
```

### Variables
The `GetUserByEmail` query requires an argument of type `GetUserByEmailVariables`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface GetUserByEmailVariables {
  email: string;
}
```
### Return Type
Recall that executing the `GetUserByEmail` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetUserByEmailData`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface GetUserByEmailData {
  users: ({
    id: UUIDString;
    name: string;
    email: string;
    passwordHash: string;
    role: string;
    isActive?: boolean | null;
  } & User_Key)[];
}
```
### Using `GetUserByEmail`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getUserByEmail, GetUserByEmailVariables } from '@dataconnect/generated';

// The `GetUserByEmail` query requires an argument of type `GetUserByEmailVariables`:
const getUserByEmailVars: GetUserByEmailVariables = {
  email: ..., 
};

// Call the `getUserByEmail()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getUserByEmail(getUserByEmailVars);
// Variables can be defined inline as well.
const { data } = await getUserByEmail({ email: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getUserByEmail(dataConnect, getUserByEmailVars);

console.log(data.users);

// Or, you can use the `Promise` API.
getUserByEmail(getUserByEmailVars).then((response) => {
  const data = response.data;
  console.log(data.users);
});
```

### Using `GetUserByEmail`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getUserByEmailRef, GetUserByEmailVariables } from '@dataconnect/generated';

// The `GetUserByEmail` query requires an argument of type `GetUserByEmailVariables`:
const getUserByEmailVars: GetUserByEmailVariables = {
  email: ..., 
};

// Call the `getUserByEmailRef()` function to get a reference to the query.
const ref = getUserByEmailRef(getUserByEmailVars);
// Variables can be defined inline as well.
const ref = getUserByEmailRef({ email: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getUserByEmailRef(dataConnect, getUserByEmailVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.users);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.users);
});
```

## ListAllUsers
You can execute the `ListAllUsers` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect/index.d.ts](./index.d.ts):
```typescript
listAllUsers(options?: ExecuteQueryOptions): QueryPromise<ListAllUsersData, undefined>;

interface ListAllUsersRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListAllUsersData, undefined>;
}
export const listAllUsersRef: ListAllUsersRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
listAllUsers(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListAllUsersData, undefined>;

interface ListAllUsersRef {
  ...
  (dc: DataConnect): QueryRef<ListAllUsersData, undefined>;
}
export const listAllUsersRef: ListAllUsersRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the listAllUsersRef:
```typescript
const name = listAllUsersRef.operationName;
console.log(name);
```

### Variables
The `ListAllUsers` query has no variables.
### Return Type
Recall that executing the `ListAllUsers` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `ListAllUsersData`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface ListAllUsersData {
  users: ({
    id: UUIDString;
    name: string;
    email: string;
    role: string;
    isActive?: boolean | null;
  } & User_Key)[];
}
```
### Using `ListAllUsers`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, listAllUsers } from '@dataconnect/generated';


// Call the `listAllUsers()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await listAllUsers();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await listAllUsers(dataConnect);

console.log(data.users);

// Or, you can use the `Promise` API.
listAllUsers().then((response) => {
  const data = response.data;
  console.log(data.users);
});
```

### Using `ListAllUsers`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, listAllUsersRef } from '@dataconnect/generated';


// Call the `listAllUsersRef()` function to get a reference to the query.
const ref = listAllUsersRef();

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = listAllUsersRef(dataConnect);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.users);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.users);
});
```

## GetDashboardFleetSummary
You can execute the `GetDashboardFleetSummary` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect/index.d.ts](./index.d.ts):
```typescript
getDashboardFleetSummary(options?: ExecuteQueryOptions): QueryPromise<GetDashboardFleetSummaryData, undefined>;

interface GetDashboardFleetSummaryRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<GetDashboardFleetSummaryData, undefined>;
}
export const getDashboardFleetSummaryRef: GetDashboardFleetSummaryRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getDashboardFleetSummary(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<GetDashboardFleetSummaryData, undefined>;

interface GetDashboardFleetSummaryRef {
  ...
  (dc: DataConnect): QueryRef<GetDashboardFleetSummaryData, undefined>;
}
export const getDashboardFleetSummaryRef: GetDashboardFleetSummaryRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getDashboardFleetSummaryRef:
```typescript
const name = getDashboardFleetSummaryRef.operationName;
console.log(name);
```

### Variables
The `GetDashboardFleetSummary` query has no variables.
### Return Type
Recall that executing the `GetDashboardFleetSummary` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetDashboardFleetSummaryData`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface GetDashboardFleetSummaryData {
  rickshaws: ({
    plateNumber: string;
    status: string;
  } & Rickshaw_Key)[];
}
```
### Using `GetDashboardFleetSummary`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getDashboardFleetSummary } from '@dataconnect/generated';


// Call the `getDashboardFleetSummary()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getDashboardFleetSummary();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getDashboardFleetSummary(dataConnect);

console.log(data.rickshaws);

// Or, you can use the `Promise` API.
getDashboardFleetSummary().then((response) => {
  const data = response.data;
  console.log(data.rickshaws);
});
```

### Using `GetDashboardFleetSummary`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getDashboardFleetSummaryRef } from '@dataconnect/generated';


// Call the `getDashboardFleetSummaryRef()` function to get a reference to the query.
const ref = getDashboardFleetSummaryRef();

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getDashboardFleetSummaryRef(dataConnect);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.rickshaws);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.rickshaws);
});
```

## GetDashboardTodayRemittances
You can execute the `GetDashboardTodayRemittances` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect/index.d.ts](./index.d.ts):
```typescript
getDashboardTodayRemittances(vars: GetDashboardTodayRemittancesVariables, options?: ExecuteQueryOptions): QueryPromise<GetDashboardTodayRemittancesData, GetDashboardTodayRemittancesVariables>;

interface GetDashboardTodayRemittancesRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetDashboardTodayRemittancesVariables): QueryRef<GetDashboardTodayRemittancesData, GetDashboardTodayRemittancesVariables>;
}
export const getDashboardTodayRemittancesRef: GetDashboardTodayRemittancesRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getDashboardTodayRemittances(dc: DataConnect, vars: GetDashboardTodayRemittancesVariables, options?: ExecuteQueryOptions): QueryPromise<GetDashboardTodayRemittancesData, GetDashboardTodayRemittancesVariables>;

interface GetDashboardTodayRemittancesRef {
  ...
  (dc: DataConnect, vars: GetDashboardTodayRemittancesVariables): QueryRef<GetDashboardTodayRemittancesData, GetDashboardTodayRemittancesVariables>;
}
export const getDashboardTodayRemittancesRef: GetDashboardTodayRemittancesRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getDashboardTodayRemittancesRef:
```typescript
const name = getDashboardTodayRemittancesRef.operationName;
console.log(name);
```

### Variables
The `GetDashboardTodayRemittances` query requires an argument of type `GetDashboardTodayRemittancesVariables`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface GetDashboardTodayRemittancesVariables {
  today: DateString;
}
```
### Return Type
Recall that executing the `GetDashboardTodayRemittances` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetDashboardTodayRemittancesData`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface GetDashboardTodayRemittancesData {
  remittances: ({
    expectedAmount: number;
    amountPaid: number;
  })[];
}
```
### Using `GetDashboardTodayRemittances`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getDashboardTodayRemittances, GetDashboardTodayRemittancesVariables } from '@dataconnect/generated';

// The `GetDashboardTodayRemittances` query requires an argument of type `GetDashboardTodayRemittancesVariables`:
const getDashboardTodayRemittancesVars: GetDashboardTodayRemittancesVariables = {
  today: ..., 
};

// Call the `getDashboardTodayRemittances()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getDashboardTodayRemittances(getDashboardTodayRemittancesVars);
// Variables can be defined inline as well.
const { data } = await getDashboardTodayRemittances({ today: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getDashboardTodayRemittances(dataConnect, getDashboardTodayRemittancesVars);

console.log(data.remittances);

// Or, you can use the `Promise` API.
getDashboardTodayRemittances(getDashboardTodayRemittancesVars).then((response) => {
  const data = response.data;
  console.log(data.remittances);
});
```

### Using `GetDashboardTodayRemittances`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getDashboardTodayRemittancesRef, GetDashboardTodayRemittancesVariables } from '@dataconnect/generated';

// The `GetDashboardTodayRemittances` query requires an argument of type `GetDashboardTodayRemittancesVariables`:
const getDashboardTodayRemittancesVars: GetDashboardTodayRemittancesVariables = {
  today: ..., 
};

// Call the `getDashboardTodayRemittancesRef()` function to get a reference to the query.
const ref = getDashboardTodayRemittancesRef(getDashboardTodayRemittancesVars);
// Variables can be defined inline as well.
const ref = getDashboardTodayRemittancesRef({ today: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getDashboardTodayRemittancesRef(dataConnect, getDashboardTodayRemittancesVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.remittances);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.remittances);
});
```

## GetDashboardRecentActivity
You can execute the `GetDashboardRecentActivity` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect/index.d.ts](./index.d.ts):
```typescript
getDashboardRecentActivity(options?: ExecuteQueryOptions): QueryPromise<GetDashboardRecentActivityData, undefined>;

interface GetDashboardRecentActivityRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<GetDashboardRecentActivityData, undefined>;
}
export const getDashboardRecentActivityRef: GetDashboardRecentActivityRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getDashboardRecentActivity(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<GetDashboardRecentActivityData, undefined>;

interface GetDashboardRecentActivityRef {
  ...
  (dc: DataConnect): QueryRef<GetDashboardRecentActivityData, undefined>;
}
export const getDashboardRecentActivityRef: GetDashboardRecentActivityRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getDashboardRecentActivityRef:
```typescript
const name = getDashboardRecentActivityRef.operationName;
console.log(name);
```

### Variables
The `GetDashboardRecentActivity` query has no variables.
### Return Type
Recall that executing the `GetDashboardRecentActivity` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetDashboardRecentActivityData`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface GetDashboardRecentActivityData {
  incidents: ({
    createdAt: TimestampString;
    type: string;
    description: string;
    rickshaw: {
      plateNumber: string;
    } & Rickshaw_Key;
  })[];
  remittances: ({
    createdAt: TimestampString;
    amountPaid: number;
    rickshaw: {
      plateNumber: string;
    } & Rickshaw_Key;
  })[];
}
```
### Using `GetDashboardRecentActivity`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getDashboardRecentActivity } from '@dataconnect/generated';


// Call the `getDashboardRecentActivity()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getDashboardRecentActivity();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getDashboardRecentActivity(dataConnect);

console.log(data.incidents);
console.log(data.remittances);

// Or, you can use the `Promise` API.
getDashboardRecentActivity().then((response) => {
  const data = response.data;
  console.log(data.incidents);
  console.log(data.remittances);
});
```

### Using `GetDashboardRecentActivity`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getDashboardRecentActivityRef } from '@dataconnect/generated';


// Call the `getDashboardRecentActivityRef()` function to get a reference to the query.
const ref = getDashboardRecentActivityRef();

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getDashboardRecentActivityRef(dataConnect);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.incidents);
console.log(data.remittances);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.incidents);
  console.log(data.remittances);
});
```

## GetDashboardSystemAlerts
You can execute the `GetDashboardSystemAlerts` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect/index.d.ts](./index.d.ts):
```typescript
getDashboardSystemAlerts(vars: GetDashboardSystemAlertsVariables, options?: ExecuteQueryOptions): QueryPromise<GetDashboardSystemAlertsData, GetDashboardSystemAlertsVariables>;

interface GetDashboardSystemAlertsRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetDashboardSystemAlertsVariables): QueryRef<GetDashboardSystemAlertsData, GetDashboardSystemAlertsVariables>;
}
export const getDashboardSystemAlertsRef: GetDashboardSystemAlertsRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getDashboardSystemAlerts(dc: DataConnect, vars: GetDashboardSystemAlertsVariables, options?: ExecuteQueryOptions): QueryPromise<GetDashboardSystemAlertsData, GetDashboardSystemAlertsVariables>;

interface GetDashboardSystemAlertsRef {
  ...
  (dc: DataConnect, vars: GetDashboardSystemAlertsVariables): QueryRef<GetDashboardSystemAlertsData, GetDashboardSystemAlertsVariables>;
}
export const getDashboardSystemAlertsRef: GetDashboardSystemAlertsRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getDashboardSystemAlertsRef:
```typescript
const name = getDashboardSystemAlertsRef.operationName;
console.log(name);
```

### Variables
The `GetDashboardSystemAlerts` query requires an argument of type `GetDashboardSystemAlertsVariables`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface GetDashboardSystemAlertsVariables {
  today: DateString;
  insuranceWarningDate: DateString;
}
```
### Return Type
Recall that executing the `GetDashboardSystemAlerts` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetDashboardSystemAlertsData`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface GetDashboardSystemAlertsData {
  insuranceCovers: ({
    insuranceExpiry: DateString;
    rickshaw: {
      plateNumber: string;
    } & Rickshaw_Key;
  })[];
  incidents: ({
    type: string;
    incidentDate: DateString;
    rickshaw: {
      plateNumber: string;
    } & Rickshaw_Key;
  })[];
  operators: ({
    name: string;
    licenseExpiry: DateString;
  })[];
}
```
### Using `GetDashboardSystemAlerts`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getDashboardSystemAlerts, GetDashboardSystemAlertsVariables } from '@dataconnect/generated';

// The `GetDashboardSystemAlerts` query requires an argument of type `GetDashboardSystemAlertsVariables`:
const getDashboardSystemAlertsVars: GetDashboardSystemAlertsVariables = {
  today: ..., 
  insuranceWarningDate: ..., 
};

// Call the `getDashboardSystemAlerts()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getDashboardSystemAlerts(getDashboardSystemAlertsVars);
// Variables can be defined inline as well.
const { data } = await getDashboardSystemAlerts({ today: ..., insuranceWarningDate: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getDashboardSystemAlerts(dataConnect, getDashboardSystemAlertsVars);

console.log(data.insuranceCovers);
console.log(data.incidents);
console.log(data.operators);

// Or, you can use the `Promise` API.
getDashboardSystemAlerts(getDashboardSystemAlertsVars).then((response) => {
  const data = response.data;
  console.log(data.insuranceCovers);
  console.log(data.incidents);
  console.log(data.operators);
});
```

### Using `GetDashboardSystemAlerts`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getDashboardSystemAlertsRef, GetDashboardSystemAlertsVariables } from '@dataconnect/generated';

// The `GetDashboardSystemAlerts` query requires an argument of type `GetDashboardSystemAlertsVariables`:
const getDashboardSystemAlertsVars: GetDashboardSystemAlertsVariables = {
  today: ..., 
  insuranceWarningDate: ..., 
};

// Call the `getDashboardSystemAlertsRef()` function to get a reference to the query.
const ref = getDashboardSystemAlertsRef(getDashboardSystemAlertsVars);
// Variables can be defined inline as well.
const ref = getDashboardSystemAlertsRef({ today: ..., insuranceWarningDate: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getDashboardSystemAlertsRef(dataConnect, getDashboardSystemAlertsVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.insuranceCovers);
console.log(data.incidents);
console.log(data.operators);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.insuranceCovers);
  console.log(data.incidents);
  console.log(data.operators);
});
```

## GetFinancialOverview
You can execute the `GetFinancialOverview` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect/index.d.ts](./index.d.ts):
```typescript
getFinancialOverview(vars: GetFinancialOverviewVariables, options?: ExecuteQueryOptions): QueryPromise<GetFinancialOverviewData, GetFinancialOverviewVariables>;

interface GetFinancialOverviewRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetFinancialOverviewVariables): QueryRef<GetFinancialOverviewData, GetFinancialOverviewVariables>;
}
export const getFinancialOverviewRef: GetFinancialOverviewRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getFinancialOverview(dc: DataConnect, vars: GetFinancialOverviewVariables, options?: ExecuteQueryOptions): QueryPromise<GetFinancialOverviewData, GetFinancialOverviewVariables>;

interface GetFinancialOverviewRef {
  ...
  (dc: DataConnect, vars: GetFinancialOverviewVariables): QueryRef<GetFinancialOverviewData, GetFinancialOverviewVariables>;
}
export const getFinancialOverviewRef: GetFinancialOverviewRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getFinancialOverviewRef:
```typescript
const name = getFinancialOverviewRef.operationName;
console.log(name);
```

### Variables
The `GetFinancialOverview` query requires an argument of type `GetFinancialOverviewVariables`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface GetFinancialOverviewVariables {
  startDate: DateString;
  endDate: DateString;
}
```
### Return Type
Recall that executing the `GetFinancialOverview` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetFinancialOverviewData`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface GetFinancialOverviewData {
  remittances: ({
    id: UUIDString;
    expectedAmount: number;
    amountPaid: number;
    paymentDate: DateString;
    mpesaConfirmationCode?: string | null;
    rickshaw: {
      plateNumber: string;
    } & Rickshaw_Key;
  } & Remittance_Key)[];
}
```
### Using `GetFinancialOverview`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getFinancialOverview, GetFinancialOverviewVariables } from '@dataconnect/generated';

// The `GetFinancialOverview` query requires an argument of type `GetFinancialOverviewVariables`:
const getFinancialOverviewVars: GetFinancialOverviewVariables = {
  startDate: ..., 
  endDate: ..., 
};

// Call the `getFinancialOverview()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getFinancialOverview(getFinancialOverviewVars);
// Variables can be defined inline as well.
const { data } = await getFinancialOverview({ startDate: ..., endDate: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getFinancialOverview(dataConnect, getFinancialOverviewVars);

console.log(data.remittances);

// Or, you can use the `Promise` API.
getFinancialOverview(getFinancialOverviewVars).then((response) => {
  const data = response.data;
  console.log(data.remittances);
});
```

### Using `GetFinancialOverview`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getFinancialOverviewRef, GetFinancialOverviewVariables } from '@dataconnect/generated';

// The `GetFinancialOverview` query requires an argument of type `GetFinancialOverviewVariables`:
const getFinancialOverviewVars: GetFinancialOverviewVariables = {
  startDate: ..., 
  endDate: ..., 
};

// Call the `getFinancialOverviewRef()` function to get a reference to the query.
const ref = getFinancialOverviewRef(getFinancialOverviewVars);
// Variables can be defined inline as well.
const ref = getFinancialOverviewRef({ startDate: ..., endDate: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getFinancialOverviewRef(dataConnect, getFinancialOverviewVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.remittances);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.remittances);
});
```

## GetExpenseBreakdown
You can execute the `GetExpenseBreakdown` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect/index.d.ts](./index.d.ts):
```typescript
getExpenseBreakdown(vars: GetExpenseBreakdownVariables, options?: ExecuteQueryOptions): QueryPromise<GetExpenseBreakdownData, GetExpenseBreakdownVariables>;

interface GetExpenseBreakdownRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetExpenseBreakdownVariables): QueryRef<GetExpenseBreakdownData, GetExpenseBreakdownVariables>;
}
export const getExpenseBreakdownRef: GetExpenseBreakdownRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getExpenseBreakdown(dc: DataConnect, vars: GetExpenseBreakdownVariables, options?: ExecuteQueryOptions): QueryPromise<GetExpenseBreakdownData, GetExpenseBreakdownVariables>;

interface GetExpenseBreakdownRef {
  ...
  (dc: DataConnect, vars: GetExpenseBreakdownVariables): QueryRef<GetExpenseBreakdownData, GetExpenseBreakdownVariables>;
}
export const getExpenseBreakdownRef: GetExpenseBreakdownRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getExpenseBreakdownRef:
```typescript
const name = getExpenseBreakdownRef.operationName;
console.log(name);
```

### Variables
The `GetExpenseBreakdown` query requires an argument of type `GetExpenseBreakdownVariables`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface GetExpenseBreakdownVariables {
  startDate: DateString;
  endDate: DateString;
}
```
### Return Type
Recall that executing the `GetExpenseBreakdown` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetExpenseBreakdownData`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface GetExpenseBreakdownData {
  expenses: ({
    id: UUIDString;
    category: string;
    amount: number;
    expenseDate: DateString;
    description: string;
    rickshaw?: {
      plateNumber: string;
    } & Rickshaw_Key;
  } & Expense_Key)[];
}
```
### Using `GetExpenseBreakdown`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getExpenseBreakdown, GetExpenseBreakdownVariables } from '@dataconnect/generated';

// The `GetExpenseBreakdown` query requires an argument of type `GetExpenseBreakdownVariables`:
const getExpenseBreakdownVars: GetExpenseBreakdownVariables = {
  startDate: ..., 
  endDate: ..., 
};

// Call the `getExpenseBreakdown()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getExpenseBreakdown(getExpenseBreakdownVars);
// Variables can be defined inline as well.
const { data } = await getExpenseBreakdown({ startDate: ..., endDate: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getExpenseBreakdown(dataConnect, getExpenseBreakdownVars);

console.log(data.expenses);

// Or, you can use the `Promise` API.
getExpenseBreakdown(getExpenseBreakdownVars).then((response) => {
  const data = response.data;
  console.log(data.expenses);
});
```

### Using `GetExpenseBreakdown`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getExpenseBreakdownRef, GetExpenseBreakdownVariables } from '@dataconnect/generated';

// The `GetExpenseBreakdown` query requires an argument of type `GetExpenseBreakdownVariables`:
const getExpenseBreakdownVars: GetExpenseBreakdownVariables = {
  startDate: ..., 
  endDate: ..., 
};

// Call the `getExpenseBreakdownRef()` function to get a reference to the query.
const ref = getExpenseBreakdownRef(getExpenseBreakdownVars);
// Variables can be defined inline as well.
const ref = getExpenseBreakdownRef({ startDate: ..., endDate: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getExpenseBreakdownRef(dataConnect, getExpenseBreakdownVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.expenses);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.expenses);
});
```

## GetWaiverImpact
You can execute the `GetWaiverImpact` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect/index.d.ts](./index.d.ts):
```typescript
getWaiverImpact(vars: GetWaiverImpactVariables, options?: ExecuteQueryOptions): QueryPromise<GetWaiverImpactData, GetWaiverImpactVariables>;

interface GetWaiverImpactRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetWaiverImpactVariables): QueryRef<GetWaiverImpactData, GetWaiverImpactVariables>;
}
export const getWaiverImpactRef: GetWaiverImpactRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getWaiverImpact(dc: DataConnect, vars: GetWaiverImpactVariables, options?: ExecuteQueryOptions): QueryPromise<GetWaiverImpactData, GetWaiverImpactVariables>;

interface GetWaiverImpactRef {
  ...
  (dc: DataConnect, vars: GetWaiverImpactVariables): QueryRef<GetWaiverImpactData, GetWaiverImpactVariables>;
}
export const getWaiverImpactRef: GetWaiverImpactRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getWaiverImpactRef:
```typescript
const name = getWaiverImpactRef.operationName;
console.log(name);
```

### Variables
The `GetWaiverImpact` query requires an argument of type `GetWaiverImpactVariables`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface GetWaiverImpactVariables {
  startDate: DateString;
  endDate: DateString;
}
```
### Return Type
Recall that executing the `GetWaiverImpact` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetWaiverImpactData`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface GetWaiverImpactData {
  remittanceWaivers: ({
    id: UUIDString;
    waiverDate: DateString;
    reason: string;
    rickshaw: {
      plateNumber: string;
    } & Rickshaw_Key;
  } & RemittanceWaiver_Key)[];
}
```
### Using `GetWaiverImpact`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getWaiverImpact, GetWaiverImpactVariables } from '@dataconnect/generated';

// The `GetWaiverImpact` query requires an argument of type `GetWaiverImpactVariables`:
const getWaiverImpactVars: GetWaiverImpactVariables = {
  startDate: ..., 
  endDate: ..., 
};

// Call the `getWaiverImpact()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getWaiverImpact(getWaiverImpactVars);
// Variables can be defined inline as well.
const { data } = await getWaiverImpact({ startDate: ..., endDate: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getWaiverImpact(dataConnect, getWaiverImpactVars);

console.log(data.remittanceWaivers);

// Or, you can use the `Promise` API.
getWaiverImpact(getWaiverImpactVars).then((response) => {
  const data = response.data;
  console.log(data.remittanceWaivers);
});
```

### Using `GetWaiverImpact`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getWaiverImpactRef, GetWaiverImpactVariables } from '@dataconnect/generated';

// The `GetWaiverImpact` query requires an argument of type `GetWaiverImpactVariables`:
const getWaiverImpactVars: GetWaiverImpactVariables = {
  startDate: ..., 
  endDate: ..., 
};

// Call the `getWaiverImpactRef()` function to get a reference to the query.
const ref = getWaiverImpactRef(getWaiverImpactVars);
// Variables can be defined inline as well.
const ref = getWaiverImpactRef({ startDate: ..., endDate: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getWaiverImpactRef(dataConnect, getWaiverImpactVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.remittanceWaivers);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.remittanceWaivers);
});
```

## GetAssetUtilization
You can execute the `GetAssetUtilization` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect/index.d.ts](./index.d.ts):
```typescript
getAssetUtilization(options?: ExecuteQueryOptions): QueryPromise<GetAssetUtilizationData, undefined>;

interface GetAssetUtilizationRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<GetAssetUtilizationData, undefined>;
}
export const getAssetUtilizationRef: GetAssetUtilizationRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getAssetUtilization(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<GetAssetUtilizationData, undefined>;

interface GetAssetUtilizationRef {
  ...
  (dc: DataConnect): QueryRef<GetAssetUtilizationData, undefined>;
}
export const getAssetUtilizationRef: GetAssetUtilizationRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getAssetUtilizationRef:
```typescript
const name = getAssetUtilizationRef.operationName;
console.log(name);
```

### Variables
The `GetAssetUtilization` query has no variables.
### Return Type
Recall that executing the `GetAssetUtilization` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetAssetUtilizationData`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface GetAssetUtilizationData {
  rickshaws: ({
    plateNumber: string;
    model?: string | null;
    status: string;
    initialMileage?: number | null;
  } & Rickshaw_Key)[];
  assignments: ({
    id: UUIDString;
    startDate: DateString;
    endDate?: DateString | null;
    rickshaw: {
      plateNumber: string;
    } & Rickshaw_Key;
    operator: {
      name: string;
    };
  } & Assignment_Key)[];
}
```
### Using `GetAssetUtilization`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getAssetUtilization } from '@dataconnect/generated';


// Call the `getAssetUtilization()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getAssetUtilization();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getAssetUtilization(dataConnect);

console.log(data.rickshaws);
console.log(data.assignments);

// Or, you can use the `Promise` API.
getAssetUtilization().then((response) => {
  const data = response.data;
  console.log(data.rickshaws);
  console.log(data.assignments);
});
```

### Using `GetAssetUtilization`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getAssetUtilizationRef } from '@dataconnect/generated';


// Call the `getAssetUtilizationRef()` function to get a reference to the query.
const ref = getAssetUtilizationRef();

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getAssetUtilizationRef(dataConnect);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.rickshaws);
console.log(data.assignments);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.rickshaws);
  console.log(data.assignments);
});
```

## GetServiceHistory
You can execute the `GetServiceHistory` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect/index.d.ts](./index.d.ts):
```typescript
getServiceHistory(vars?: GetServiceHistoryVariables, options?: ExecuteQueryOptions): QueryPromise<GetServiceHistoryData, GetServiceHistoryVariables>;

interface GetServiceHistoryRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars?: GetServiceHistoryVariables): QueryRef<GetServiceHistoryData, GetServiceHistoryVariables>;
}
export const getServiceHistoryRef: GetServiceHistoryRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getServiceHistory(dc: DataConnect, vars?: GetServiceHistoryVariables, options?: ExecuteQueryOptions): QueryPromise<GetServiceHistoryData, GetServiceHistoryVariables>;

interface GetServiceHistoryRef {
  ...
  (dc: DataConnect, vars?: GetServiceHistoryVariables): QueryRef<GetServiceHistoryData, GetServiceHistoryVariables>;
}
export const getServiceHistoryRef: GetServiceHistoryRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getServiceHistoryRef:
```typescript
const name = getServiceHistoryRef.operationName;
console.log(name);
```

### Variables
The `GetServiceHistory` query has an optional argument of type `GetServiceHistoryVariables`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface GetServiceHistoryVariables {
  plateNumber?: string | null;
}
```
### Return Type
Recall that executing the `GetServiceHistory` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetServiceHistoryData`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface GetServiceHistoryData {
  serviceRecords: ({
    serviceType: string;
    description: string;
    mileageAtService: number;
    cost: number;
    serviceDate: DateString;
    mechanicName?: string | null;
    rickshaw: {
      plateNumber: string;
    } & Rickshaw_Key;
  })[];
}
```
### Using `GetServiceHistory`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getServiceHistory, GetServiceHistoryVariables } from '@dataconnect/generated';

// The `GetServiceHistory` query has an optional argument of type `GetServiceHistoryVariables`:
const getServiceHistoryVars: GetServiceHistoryVariables = {
  plateNumber: ..., // optional
};

// Call the `getServiceHistory()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getServiceHistory(getServiceHistoryVars);
// Variables can be defined inline as well.
const { data } = await getServiceHistory({ plateNumber: ..., });
// Since all variables are optional for this query, you can omit the `GetServiceHistoryVariables` argument.
const { data } = await getServiceHistory();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getServiceHistory(dataConnect, getServiceHistoryVars);

console.log(data.serviceRecords);

// Or, you can use the `Promise` API.
getServiceHistory(getServiceHistoryVars).then((response) => {
  const data = response.data;
  console.log(data.serviceRecords);
});
```

### Using `GetServiceHistory`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getServiceHistoryRef, GetServiceHistoryVariables } from '@dataconnect/generated';

// The `GetServiceHistory` query has an optional argument of type `GetServiceHistoryVariables`:
const getServiceHistoryVars: GetServiceHistoryVariables = {
  plateNumber: ..., // optional
};

// Call the `getServiceHistoryRef()` function to get a reference to the query.
const ref = getServiceHistoryRef(getServiceHistoryVars);
// Variables can be defined inline as well.
const ref = getServiceHistoryRef({ plateNumber: ..., });
// Since all variables are optional for this query, you can omit the `GetServiceHistoryVariables` argument.
const ref = getServiceHistoryRef();

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getServiceHistoryRef(dataConnect, getServiceHistoryVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.serviceRecords);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.serviceRecords);
});
```

## GetIncidentAnalysis
You can execute the `GetIncidentAnalysis` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect/index.d.ts](./index.d.ts):
```typescript
getIncidentAnalysis(vars?: GetIncidentAnalysisVariables, options?: ExecuteQueryOptions): QueryPromise<GetIncidentAnalysisData, GetIncidentAnalysisVariables>;

interface GetIncidentAnalysisRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars?: GetIncidentAnalysisVariables): QueryRef<GetIncidentAnalysisData, GetIncidentAnalysisVariables>;
}
export const getIncidentAnalysisRef: GetIncidentAnalysisRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getIncidentAnalysis(dc: DataConnect, vars?: GetIncidentAnalysisVariables, options?: ExecuteQueryOptions): QueryPromise<GetIncidentAnalysisData, GetIncidentAnalysisVariables>;

interface GetIncidentAnalysisRef {
  ...
  (dc: DataConnect, vars?: GetIncidentAnalysisVariables): QueryRef<GetIncidentAnalysisData, GetIncidentAnalysisVariables>;
}
export const getIncidentAnalysisRef: GetIncidentAnalysisRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getIncidentAnalysisRef:
```typescript
const name = getIncidentAnalysisRef.operationName;
console.log(name);
```

### Variables
The `GetIncidentAnalysis` query has an optional argument of type `GetIncidentAnalysisVariables`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface GetIncidentAnalysisVariables {
  isResolved?: boolean | null;
}
```
### Return Type
Recall that executing the `GetIncidentAnalysis` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetIncidentAnalysisData`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface GetIncidentAnalysisData {
  incidents: ({
    type: string;
    description: string;
    isResolved: boolean;
    incidentDate: DateString;
    location?: string | null;
    costIncurred?: number | null;
    rickshaw: {
      plateNumber: string;
      model?: string | null;
    } & Rickshaw_Key;
    operator?: {
      name: string;
    };
  })[];
}
```
### Using `GetIncidentAnalysis`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getIncidentAnalysis, GetIncidentAnalysisVariables } from '@dataconnect/generated';

// The `GetIncidentAnalysis` query has an optional argument of type `GetIncidentAnalysisVariables`:
const getIncidentAnalysisVars: GetIncidentAnalysisVariables = {
  isResolved: ..., // optional
};

// Call the `getIncidentAnalysis()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getIncidentAnalysis(getIncidentAnalysisVars);
// Variables can be defined inline as well.
const { data } = await getIncidentAnalysis({ isResolved: ..., });
// Since all variables are optional for this query, you can omit the `GetIncidentAnalysisVariables` argument.
const { data } = await getIncidentAnalysis();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getIncidentAnalysis(dataConnect, getIncidentAnalysisVars);

console.log(data.incidents);

// Or, you can use the `Promise` API.
getIncidentAnalysis(getIncidentAnalysisVars).then((response) => {
  const data = response.data;
  console.log(data.incidents);
});
```

### Using `GetIncidentAnalysis`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getIncidentAnalysisRef, GetIncidentAnalysisVariables } from '@dataconnect/generated';

// The `GetIncidentAnalysis` query has an optional argument of type `GetIncidentAnalysisVariables`:
const getIncidentAnalysisVars: GetIncidentAnalysisVariables = {
  isResolved: ..., // optional
};

// Call the `getIncidentAnalysisRef()` function to get a reference to the query.
const ref = getIncidentAnalysisRef(getIncidentAnalysisVars);
// Variables can be defined inline as well.
const ref = getIncidentAnalysisRef({ isResolved: ..., });
// Since all variables are optional for this query, you can omit the `GetIncidentAnalysisVariables` argument.
const ref = getIncidentAnalysisRef();

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getIncidentAnalysisRef(dataConnect, getIncidentAnalysisVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.incidents);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.incidents);
});
```

## GetAssignmentHistory
You can execute the `GetAssignmentHistory` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect/index.d.ts](./index.d.ts):
```typescript
getAssignmentHistory(options?: ExecuteQueryOptions): QueryPromise<GetAssignmentHistoryData, undefined>;

interface GetAssignmentHistoryRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<GetAssignmentHistoryData, undefined>;
}
export const getAssignmentHistoryRef: GetAssignmentHistoryRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getAssignmentHistory(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<GetAssignmentHistoryData, undefined>;

interface GetAssignmentHistoryRef {
  ...
  (dc: DataConnect): QueryRef<GetAssignmentHistoryData, undefined>;
}
export const getAssignmentHistoryRef: GetAssignmentHistoryRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getAssignmentHistoryRef:
```typescript
const name = getAssignmentHistoryRef.operationName;
console.log(name);
```

### Variables
The `GetAssignmentHistory` query has no variables.
### Return Type
Recall that executing the `GetAssignmentHistory` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetAssignmentHistoryData`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface GetAssignmentHistoryData {
  assignments: ({
    id: UUIDString;
    startDate: DateString;
    endDate?: DateString | null;
    operator: {
      operatorId: string;
      name: string;
      phoneNumber?: string | null;
      isActive: boolean;
    };
    rickshaw: {
      plateNumber: string;
      model?: string | null;
    } & Rickshaw_Key;
  } & Assignment_Key)[];
}
```
### Using `GetAssignmentHistory`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getAssignmentHistory } from '@dataconnect/generated';


// Call the `getAssignmentHistory()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getAssignmentHistory();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getAssignmentHistory(dataConnect);

console.log(data.assignments);

// Or, you can use the `Promise` API.
getAssignmentHistory().then((response) => {
  const data = response.data;
  console.log(data.assignments);
});
```

### Using `GetAssignmentHistory`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getAssignmentHistoryRef } from '@dataconnect/generated';


// Call the `getAssignmentHistoryRef()` function to get a reference to the query.
const ref = getAssignmentHistoryRef();

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getAssignmentHistoryRef(dataConnect);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.assignments);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.assignments);
});
```

## GetInsuranceRisk
You can execute the `GetInsuranceRisk` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect/index.d.ts](./index.d.ts):
```typescript
getInsuranceRisk(vars: GetInsuranceRiskVariables, options?: ExecuteQueryOptions): QueryPromise<GetInsuranceRiskData, GetInsuranceRiskVariables>;

interface GetInsuranceRiskRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetInsuranceRiskVariables): QueryRef<GetInsuranceRiskData, GetInsuranceRiskVariables>;
}
export const getInsuranceRiskRef: GetInsuranceRiskRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getInsuranceRisk(dc: DataConnect, vars: GetInsuranceRiskVariables, options?: ExecuteQueryOptions): QueryPromise<GetInsuranceRiskData, GetInsuranceRiskVariables>;

interface GetInsuranceRiskRef {
  ...
  (dc: DataConnect, vars: GetInsuranceRiskVariables): QueryRef<GetInsuranceRiskData, GetInsuranceRiskVariables>;
}
export const getInsuranceRiskRef: GetInsuranceRiskRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getInsuranceRiskRef:
```typescript
const name = getInsuranceRiskRef.operationName;
console.log(name);
```

### Variables
The `GetInsuranceRisk` query requires an argument of type `GetInsuranceRiskVariables`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface GetInsuranceRiskVariables {
  expiryThreshold: DateString;
}
```
### Return Type
Recall that executing the `GetInsuranceRisk` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetInsuranceRiskData`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface GetInsuranceRiskData {
  insuranceCovers: ({
    insuranceCompany: string;
    insurancePolicy: string;
    cost: number;
    startDate: DateString;
    insuranceExpiry: DateString;
    rickshaw: {
      plateNumber: string;
      model?: string | null;
    } & Rickshaw_Key;
  })[];
}
```
### Using `GetInsuranceRisk`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getInsuranceRisk, GetInsuranceRiskVariables } from '@dataconnect/generated';

// The `GetInsuranceRisk` query requires an argument of type `GetInsuranceRiskVariables`:
const getInsuranceRiskVars: GetInsuranceRiskVariables = {
  expiryThreshold: ..., 
};

// Call the `getInsuranceRisk()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getInsuranceRisk(getInsuranceRiskVars);
// Variables can be defined inline as well.
const { data } = await getInsuranceRisk({ expiryThreshold: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getInsuranceRisk(dataConnect, getInsuranceRiskVars);

console.log(data.insuranceCovers);

// Or, you can use the `Promise` API.
getInsuranceRisk(getInsuranceRiskVars).then((response) => {
  const data = response.data;
  console.log(data.insuranceCovers);
});
```

### Using `GetInsuranceRisk`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getInsuranceRiskRef, GetInsuranceRiskVariables } from '@dataconnect/generated';

// The `GetInsuranceRisk` query requires an argument of type `GetInsuranceRiskVariables`:
const getInsuranceRiskVars: GetInsuranceRiskVariables = {
  expiryThreshold: ..., 
};

// Call the `getInsuranceRiskRef()` function to get a reference to the query.
const ref = getInsuranceRiskRef(getInsuranceRiskVars);
// Variables can be defined inline as well.
const ref = getInsuranceRiskRef({ expiryThreshold: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getInsuranceRiskRef(dataConnect, getInsuranceRiskVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.insuranceCovers);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.insuranceCovers);
});
```

## GetAssignmentHistoryForOperator
You can execute the `GetAssignmentHistoryForOperator` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect/index.d.ts](./index.d.ts):
```typescript
getAssignmentHistoryForOperator(vars: GetAssignmentHistoryForOperatorVariables, options?: ExecuteQueryOptions): QueryPromise<GetAssignmentHistoryForOperatorData, GetAssignmentHistoryForOperatorVariables>;

interface GetAssignmentHistoryForOperatorRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetAssignmentHistoryForOperatorVariables): QueryRef<GetAssignmentHistoryForOperatorData, GetAssignmentHistoryForOperatorVariables>;
}
export const getAssignmentHistoryForOperatorRef: GetAssignmentHistoryForOperatorRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getAssignmentHistoryForOperator(dc: DataConnect, vars: GetAssignmentHistoryForOperatorVariables, options?: ExecuteQueryOptions): QueryPromise<GetAssignmentHistoryForOperatorData, GetAssignmentHistoryForOperatorVariables>;

interface GetAssignmentHistoryForOperatorRef {
  ...
  (dc: DataConnect, vars: GetAssignmentHistoryForOperatorVariables): QueryRef<GetAssignmentHistoryForOperatorData, GetAssignmentHistoryForOperatorVariables>;
}
export const getAssignmentHistoryForOperatorRef: GetAssignmentHistoryForOperatorRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getAssignmentHistoryForOperatorRef:
```typescript
const name = getAssignmentHistoryForOperatorRef.operationName;
console.log(name);
```

### Variables
The `GetAssignmentHistoryForOperator` query requires an argument of type `GetAssignmentHistoryForOperatorVariables`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface GetAssignmentHistoryForOperatorVariables {
  operatorId: UUIDString;
}
```
### Return Type
Recall that executing the `GetAssignmentHistoryForOperator` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetAssignmentHistoryForOperatorData`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface GetAssignmentHistoryForOperatorData {
  assignments: ({
    id: UUIDString;
    startDate: DateString;
    endDate?: DateString | null;
    rickshaw: {
      plateNumber: string;
      model?: string | null;
      status: string;
    } & Rickshaw_Key;
  } & Assignment_Key)[];
}
```
### Using `GetAssignmentHistoryForOperator`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getAssignmentHistoryForOperator, GetAssignmentHistoryForOperatorVariables } from '@dataconnect/generated';

// The `GetAssignmentHistoryForOperator` query requires an argument of type `GetAssignmentHistoryForOperatorVariables`:
const getAssignmentHistoryForOperatorVars: GetAssignmentHistoryForOperatorVariables = {
  operatorId: ..., 
};

// Call the `getAssignmentHistoryForOperator()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getAssignmentHistoryForOperator(getAssignmentHistoryForOperatorVars);
// Variables can be defined inline as well.
const { data } = await getAssignmentHistoryForOperator({ operatorId: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getAssignmentHistoryForOperator(dataConnect, getAssignmentHistoryForOperatorVars);

console.log(data.assignments);

// Or, you can use the `Promise` API.
getAssignmentHistoryForOperator(getAssignmentHistoryForOperatorVars).then((response) => {
  const data = response.data;
  console.log(data.assignments);
});
```

### Using `GetAssignmentHistoryForOperator`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getAssignmentHistoryForOperatorRef, GetAssignmentHistoryForOperatorVariables } from '@dataconnect/generated';

// The `GetAssignmentHistoryForOperator` query requires an argument of type `GetAssignmentHistoryForOperatorVariables`:
const getAssignmentHistoryForOperatorVars: GetAssignmentHistoryForOperatorVariables = {
  operatorId: ..., 
};

// Call the `getAssignmentHistoryForOperatorRef()` function to get a reference to the query.
const ref = getAssignmentHistoryForOperatorRef(getAssignmentHistoryForOperatorVars);
// Variables can be defined inline as well.
const ref = getAssignmentHistoryForOperatorRef({ operatorId: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getAssignmentHistoryForOperatorRef(dataConnect, getAssignmentHistoryForOperatorVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.assignments);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.assignments);
});
```

## GetLicenseRisk
You can execute the `GetLicenseRisk` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect/index.d.ts](./index.d.ts):
```typescript
getLicenseRisk(vars: GetLicenseRiskVariables, options?: ExecuteQueryOptions): QueryPromise<GetLicenseRiskData, GetLicenseRiskVariables>;

interface GetLicenseRiskRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetLicenseRiskVariables): QueryRef<GetLicenseRiskData, GetLicenseRiskVariables>;
}
export const getLicenseRiskRef: GetLicenseRiskRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getLicenseRisk(dc: DataConnect, vars: GetLicenseRiskVariables, options?: ExecuteQueryOptions): QueryPromise<GetLicenseRiskData, GetLicenseRiskVariables>;

interface GetLicenseRiskRef {
  ...
  (dc: DataConnect, vars: GetLicenseRiskVariables): QueryRef<GetLicenseRiskData, GetLicenseRiskVariables>;
}
export const getLicenseRiskRef: GetLicenseRiskRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getLicenseRiskRef:
```typescript
const name = getLicenseRiskRef.operationName;
console.log(name);
```

### Variables
The `GetLicenseRisk` query requires an argument of type `GetLicenseRiskVariables`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface GetLicenseRiskVariables {
  expiryThreshold: DateString;
}
```
### Return Type
Recall that executing the `GetLicenseRisk` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetLicenseRiskData`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface GetLicenseRiskData {
  operators: ({
    operatorId: string;
    name: string;
    licenseNumber: string;
    licenseExpiry: DateString;
    phoneNumber?: string | null;
  })[];
}
```
### Using `GetLicenseRisk`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getLicenseRisk, GetLicenseRiskVariables } from '@dataconnect/generated';

// The `GetLicenseRisk` query requires an argument of type `GetLicenseRiskVariables`:
const getLicenseRiskVars: GetLicenseRiskVariables = {
  expiryThreshold: ..., 
};

// Call the `getLicenseRisk()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getLicenseRisk(getLicenseRiskVars);
// Variables can be defined inline as well.
const { data } = await getLicenseRisk({ expiryThreshold: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getLicenseRisk(dataConnect, getLicenseRiskVars);

console.log(data.operators);

// Or, you can use the `Promise` API.
getLicenseRisk(getLicenseRiskVars).then((response) => {
  const data = response.data;
  console.log(data.operators);
});
```

### Using `GetLicenseRisk`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getLicenseRiskRef, GetLicenseRiskVariables } from '@dataconnect/generated';

// The `GetLicenseRisk` query requires an argument of type `GetLicenseRiskVariables`:
const getLicenseRiskVars: GetLicenseRiskVariables = {
  expiryThreshold: ..., 
};

// Call the `getLicenseRiskRef()` function to get a reference to the query.
const ref = getLicenseRiskRef(getLicenseRiskVars);
// Variables can be defined inline as well.
const ref = getLicenseRiskRef({ expiryThreshold: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getLicenseRiskRef(dataConnect, getLicenseRiskVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.operators);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.operators);
});
```

# Mutations

There are two ways to execute a Data Connect Mutation using the generated Web SDK:
- Using a Mutation Reference function, which returns a `MutationRef`
  - The `MutationRef` can be used as an argument to `executeMutation()`, which will execute the Mutation and return a `MutationPromise`
- Using an action shortcut function, which returns a `MutationPromise`
  - Calling the action shortcut function will execute the Mutation and return a `MutationPromise`

The following is true for both the action shortcut function and the `MutationRef` function:
- The `MutationPromise` returned will resolve to the result of the Mutation once it has finished executing
- If the Mutation accepts arguments, both the action shortcut function and the `MutationRef` function accept a single argument: an object that contains all the required variables (and the optional variables) for the Mutation
- Both functions can be called with or without passing in a `DataConnect` instance as an argument. If no `DataConnect` argument is passed in, then the generated SDK will call `getDataConnect(connectorConfig)` behind the scenes for you.

Below are examples of how to use the `default` connector's generated functions to execute each mutation. You can also follow the examples from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#using-mutations).

## CreateUser
You can execute the `CreateUser` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect/index.d.ts](./index.d.ts):
```typescript
createUser(vars: CreateUserVariables): MutationPromise<CreateUserData, CreateUserVariables>;

interface CreateUserRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateUserVariables): MutationRef<CreateUserData, CreateUserVariables>;
}
export const createUserRef: CreateUserRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createUser(dc: DataConnect, vars: CreateUserVariables): MutationPromise<CreateUserData, CreateUserVariables>;

interface CreateUserRef {
  ...
  (dc: DataConnect, vars: CreateUserVariables): MutationRef<CreateUserData, CreateUserVariables>;
}
export const createUserRef: CreateUserRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createUserRef:
```typescript
const name = createUserRef.operationName;
console.log(name);
```

### Variables
The `CreateUser` mutation requires an argument of type `CreateUserVariables`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface CreateUserVariables {
  name: string;
  email: string;
  passwordHash: string;
  role: string;
}
```
### Return Type
Recall that executing the `CreateUser` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreateUserData`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreateUserData {
  user_insert: User_Key;
}
```
### Using `CreateUser`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createUser, CreateUserVariables } from '@dataconnect/generated';

// The `CreateUser` mutation requires an argument of type `CreateUserVariables`:
const createUserVars: CreateUserVariables = {
  name: ..., 
  email: ..., 
  passwordHash: ..., 
  role: ..., 
};

// Call the `createUser()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createUser(createUserVars);
// Variables can be defined inline as well.
const { data } = await createUser({ name: ..., email: ..., passwordHash: ..., role: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createUser(dataConnect, createUserVars);

console.log(data.user_insert);

// Or, you can use the `Promise` API.
createUser(createUserVars).then((response) => {
  const data = response.data;
  console.log(data.user_insert);
});
```

### Using `CreateUser`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createUserRef, CreateUserVariables } from '@dataconnect/generated';

// The `CreateUser` mutation requires an argument of type `CreateUserVariables`:
const createUserVars: CreateUserVariables = {
  name: ..., 
  email: ..., 
  passwordHash: ..., 
  role: ..., 
};

// Call the `createUserRef()` function to get a reference to the mutation.
const ref = createUserRef(createUserVars);
// Variables can be defined inline as well.
const ref = createUserRef({ name: ..., email: ..., passwordHash: ..., role: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createUserRef(dataConnect, createUserVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.user_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.user_insert);
});
```

## UpdateUser
You can execute the `UpdateUser` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect/index.d.ts](./index.d.ts):
```typescript
updateUser(vars: UpdateUserVariables): MutationPromise<UpdateUserData, UpdateUserVariables>;

interface UpdateUserRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateUserVariables): MutationRef<UpdateUserData, UpdateUserVariables>;
}
export const updateUserRef: UpdateUserRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
updateUser(dc: DataConnect, vars: UpdateUserVariables): MutationPromise<UpdateUserData, UpdateUserVariables>;

interface UpdateUserRef {
  ...
  (dc: DataConnect, vars: UpdateUserVariables): MutationRef<UpdateUserData, UpdateUserVariables>;
}
export const updateUserRef: UpdateUserRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the updateUserRef:
```typescript
const name = updateUserRef.operationName;
console.log(name);
```

### Variables
The `UpdateUser` mutation requires an argument of type `UpdateUserVariables`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface UpdateUserVariables {
  id: UUIDString;
  name?: string | null;
  email?: string | null;
  role?: string | null;
}
```
### Return Type
Recall that executing the `UpdateUser` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `UpdateUserData`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface UpdateUserData {
  user_update?: User_Key | null;
}
```
### Using `UpdateUser`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, updateUser, UpdateUserVariables } from '@dataconnect/generated';

// The `UpdateUser` mutation requires an argument of type `UpdateUserVariables`:
const updateUserVars: UpdateUserVariables = {
  id: ..., 
  name: ..., // optional
  email: ..., // optional
  role: ..., // optional
};

// Call the `updateUser()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await updateUser(updateUserVars);
// Variables can be defined inline as well.
const { data } = await updateUser({ id: ..., name: ..., email: ..., role: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await updateUser(dataConnect, updateUserVars);

console.log(data.user_update);

// Or, you can use the `Promise` API.
updateUser(updateUserVars).then((response) => {
  const data = response.data;
  console.log(data.user_update);
});
```

### Using `UpdateUser`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, updateUserRef, UpdateUserVariables } from '@dataconnect/generated';

// The `UpdateUser` mutation requires an argument of type `UpdateUserVariables`:
const updateUserVars: UpdateUserVariables = {
  id: ..., 
  name: ..., // optional
  email: ..., // optional
  role: ..., // optional
};

// Call the `updateUserRef()` function to get a reference to the mutation.
const ref = updateUserRef(updateUserVars);
// Variables can be defined inline as well.
const ref = updateUserRef({ id: ..., name: ..., email: ..., role: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = updateUserRef(dataConnect, updateUserVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.user_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.user_update);
});
```

## UpdateUserPassword
You can execute the `UpdateUserPassword` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect/index.d.ts](./index.d.ts):
```typescript
updateUserPassword(vars: UpdateUserPasswordVariables): MutationPromise<UpdateUserPasswordData, UpdateUserPasswordVariables>;

interface UpdateUserPasswordRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateUserPasswordVariables): MutationRef<UpdateUserPasswordData, UpdateUserPasswordVariables>;
}
export const updateUserPasswordRef: UpdateUserPasswordRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
updateUserPassword(dc: DataConnect, vars: UpdateUserPasswordVariables): MutationPromise<UpdateUserPasswordData, UpdateUserPasswordVariables>;

interface UpdateUserPasswordRef {
  ...
  (dc: DataConnect, vars: UpdateUserPasswordVariables): MutationRef<UpdateUserPasswordData, UpdateUserPasswordVariables>;
}
export const updateUserPasswordRef: UpdateUserPasswordRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the updateUserPasswordRef:
```typescript
const name = updateUserPasswordRef.operationName;
console.log(name);
```

### Variables
The `UpdateUserPassword` mutation requires an argument of type `UpdateUserPasswordVariables`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface UpdateUserPasswordVariables {
  id: UUIDString;
  passwordHash: string;
}
```
### Return Type
Recall that executing the `UpdateUserPassword` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `UpdateUserPasswordData`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface UpdateUserPasswordData {
  user_update?: User_Key | null;
}
```
### Using `UpdateUserPassword`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, updateUserPassword, UpdateUserPasswordVariables } from '@dataconnect/generated';

// The `UpdateUserPassword` mutation requires an argument of type `UpdateUserPasswordVariables`:
const updateUserPasswordVars: UpdateUserPasswordVariables = {
  id: ..., 
  passwordHash: ..., 
};

// Call the `updateUserPassword()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await updateUserPassword(updateUserPasswordVars);
// Variables can be defined inline as well.
const { data } = await updateUserPassword({ id: ..., passwordHash: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await updateUserPassword(dataConnect, updateUserPasswordVars);

console.log(data.user_update);

// Or, you can use the `Promise` API.
updateUserPassword(updateUserPasswordVars).then((response) => {
  const data = response.data;
  console.log(data.user_update);
});
```

### Using `UpdateUserPassword`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, updateUserPasswordRef, UpdateUserPasswordVariables } from '@dataconnect/generated';

// The `UpdateUserPassword` mutation requires an argument of type `UpdateUserPasswordVariables`:
const updateUserPasswordVars: UpdateUserPasswordVariables = {
  id: ..., 
  passwordHash: ..., 
};

// Call the `updateUserPasswordRef()` function to get a reference to the mutation.
const ref = updateUserPasswordRef(updateUserPasswordVars);
// Variables can be defined inline as well.
const ref = updateUserPasswordRef({ id: ..., passwordHash: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = updateUserPasswordRef(dataConnect, updateUserPasswordVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.user_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.user_update);
});
```

## UpdateUserLastLogin
You can execute the `UpdateUserLastLogin` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect/index.d.ts](./index.d.ts):
```typescript
updateUserLastLogin(vars: UpdateUserLastLoginVariables): MutationPromise<UpdateUserLastLoginData, UpdateUserLastLoginVariables>;

interface UpdateUserLastLoginRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateUserLastLoginVariables): MutationRef<UpdateUserLastLoginData, UpdateUserLastLoginVariables>;
}
export const updateUserLastLoginRef: UpdateUserLastLoginRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
updateUserLastLogin(dc: DataConnect, vars: UpdateUserLastLoginVariables): MutationPromise<UpdateUserLastLoginData, UpdateUserLastLoginVariables>;

interface UpdateUserLastLoginRef {
  ...
  (dc: DataConnect, vars: UpdateUserLastLoginVariables): MutationRef<UpdateUserLastLoginData, UpdateUserLastLoginVariables>;
}
export const updateUserLastLoginRef: UpdateUserLastLoginRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the updateUserLastLoginRef:
```typescript
const name = updateUserLastLoginRef.operationName;
console.log(name);
```

### Variables
The `UpdateUserLastLogin` mutation requires an argument of type `UpdateUserLastLoginVariables`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface UpdateUserLastLoginVariables {
  id: UUIDString;
  lastLogin: TimestampString;
}
```
### Return Type
Recall that executing the `UpdateUserLastLogin` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `UpdateUserLastLoginData`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface UpdateUserLastLoginData {
  user_update?: User_Key | null;
}
```
### Using `UpdateUserLastLogin`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, updateUserLastLogin, UpdateUserLastLoginVariables } from '@dataconnect/generated';

// The `UpdateUserLastLogin` mutation requires an argument of type `UpdateUserLastLoginVariables`:
const updateUserLastLoginVars: UpdateUserLastLoginVariables = {
  id: ..., 
  lastLogin: ..., 
};

// Call the `updateUserLastLogin()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await updateUserLastLogin(updateUserLastLoginVars);
// Variables can be defined inline as well.
const { data } = await updateUserLastLogin({ id: ..., lastLogin: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await updateUserLastLogin(dataConnect, updateUserLastLoginVars);

console.log(data.user_update);

// Or, you can use the `Promise` API.
updateUserLastLogin(updateUserLastLoginVars).then((response) => {
  const data = response.data;
  console.log(data.user_update);
});
```

### Using `UpdateUserLastLogin`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, updateUserLastLoginRef, UpdateUserLastLoginVariables } from '@dataconnect/generated';

// The `UpdateUserLastLogin` mutation requires an argument of type `UpdateUserLastLoginVariables`:
const updateUserLastLoginVars: UpdateUserLastLoginVariables = {
  id: ..., 
  lastLogin: ..., 
};

// Call the `updateUserLastLoginRef()` function to get a reference to the mutation.
const ref = updateUserLastLoginRef(updateUserLastLoginVars);
// Variables can be defined inline as well.
const ref = updateUserLastLoginRef({ id: ..., lastLogin: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = updateUserLastLoginRef(dataConnect, updateUserLastLoginVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.user_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.user_update);
});
```

## DeactivateUser
You can execute the `DeactivateUser` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect/index.d.ts](./index.d.ts):
```typescript
deactivateUser(vars: DeactivateUserVariables): MutationPromise<DeactivateUserData, DeactivateUserVariables>;

interface DeactivateUserRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeactivateUserVariables): MutationRef<DeactivateUserData, DeactivateUserVariables>;
}
export const deactivateUserRef: DeactivateUserRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
deactivateUser(dc: DataConnect, vars: DeactivateUserVariables): MutationPromise<DeactivateUserData, DeactivateUserVariables>;

interface DeactivateUserRef {
  ...
  (dc: DataConnect, vars: DeactivateUserVariables): MutationRef<DeactivateUserData, DeactivateUserVariables>;
}
export const deactivateUserRef: DeactivateUserRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the deactivateUserRef:
```typescript
const name = deactivateUserRef.operationName;
console.log(name);
```

### Variables
The `DeactivateUser` mutation requires an argument of type `DeactivateUserVariables`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface DeactivateUserVariables {
  id: UUIDString;
}
```
### Return Type
Recall that executing the `DeactivateUser` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `DeactivateUserData`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface DeactivateUserData {
  user_update?: User_Key | null;
}
```
### Using `DeactivateUser`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, deactivateUser, DeactivateUserVariables } from '@dataconnect/generated';

// The `DeactivateUser` mutation requires an argument of type `DeactivateUserVariables`:
const deactivateUserVars: DeactivateUserVariables = {
  id: ..., 
};

// Call the `deactivateUser()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await deactivateUser(deactivateUserVars);
// Variables can be defined inline as well.
const { data } = await deactivateUser({ id: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await deactivateUser(dataConnect, deactivateUserVars);

console.log(data.user_update);

// Or, you can use the `Promise` API.
deactivateUser(deactivateUserVars).then((response) => {
  const data = response.data;
  console.log(data.user_update);
});
```

### Using `DeactivateUser`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, deactivateUserRef, DeactivateUserVariables } from '@dataconnect/generated';

// The `DeactivateUser` mutation requires an argument of type `DeactivateUserVariables`:
const deactivateUserVars: DeactivateUserVariables = {
  id: ..., 
};

// Call the `deactivateUserRef()` function to get a reference to the mutation.
const ref = deactivateUserRef(deactivateUserVars);
// Variables can be defined inline as well.
const ref = deactivateUserRef({ id: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = deactivateUserRef(dataConnect, deactivateUserVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.user_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.user_update);
});
```

## ReactivateUser
You can execute the `ReactivateUser` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect/index.d.ts](./index.d.ts):
```typescript
reactivateUser(vars: ReactivateUserVariables): MutationPromise<ReactivateUserData, ReactivateUserVariables>;

interface ReactivateUserRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: ReactivateUserVariables): MutationRef<ReactivateUserData, ReactivateUserVariables>;
}
export const reactivateUserRef: ReactivateUserRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
reactivateUser(dc: DataConnect, vars: ReactivateUserVariables): MutationPromise<ReactivateUserData, ReactivateUserVariables>;

interface ReactivateUserRef {
  ...
  (dc: DataConnect, vars: ReactivateUserVariables): MutationRef<ReactivateUserData, ReactivateUserVariables>;
}
export const reactivateUserRef: ReactivateUserRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the reactivateUserRef:
```typescript
const name = reactivateUserRef.operationName;
console.log(name);
```

### Variables
The `ReactivateUser` mutation requires an argument of type `ReactivateUserVariables`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface ReactivateUserVariables {
  id: UUIDString;
}
```
### Return Type
Recall that executing the `ReactivateUser` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `ReactivateUserData`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface ReactivateUserData {
  user_update?: User_Key | null;
}
```
### Using `ReactivateUser`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, reactivateUser, ReactivateUserVariables } from '@dataconnect/generated';

// The `ReactivateUser` mutation requires an argument of type `ReactivateUserVariables`:
const reactivateUserVars: ReactivateUserVariables = {
  id: ..., 
};

// Call the `reactivateUser()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await reactivateUser(reactivateUserVars);
// Variables can be defined inline as well.
const { data } = await reactivateUser({ id: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await reactivateUser(dataConnect, reactivateUserVars);

console.log(data.user_update);

// Or, you can use the `Promise` API.
reactivateUser(reactivateUserVars).then((response) => {
  const data = response.data;
  console.log(data.user_update);
});
```

### Using `ReactivateUser`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, reactivateUserRef, ReactivateUserVariables } from '@dataconnect/generated';

// The `ReactivateUser` mutation requires an argument of type `ReactivateUserVariables`:
const reactivateUserVars: ReactivateUserVariables = {
  id: ..., 
};

// Call the `reactivateUserRef()` function to get a reference to the mutation.
const ref = reactivateUserRef(reactivateUserVars);
// Variables can be defined inline as well.
const ref = reactivateUserRef({ id: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = reactivateUserRef(dataConnect, reactivateUserVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.user_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.user_update);
});
```

## DeleteUser
You can execute the `DeleteUser` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect/index.d.ts](./index.d.ts):
```typescript
deleteUser(vars: DeleteUserVariables): MutationPromise<DeleteUserData, DeleteUserVariables>;

interface DeleteUserRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteUserVariables): MutationRef<DeleteUserData, DeleteUserVariables>;
}
export const deleteUserRef: DeleteUserRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
deleteUser(dc: DataConnect, vars: DeleteUserVariables): MutationPromise<DeleteUserData, DeleteUserVariables>;

interface DeleteUserRef {
  ...
  (dc: DataConnect, vars: DeleteUserVariables): MutationRef<DeleteUserData, DeleteUserVariables>;
}
export const deleteUserRef: DeleteUserRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the deleteUserRef:
```typescript
const name = deleteUserRef.operationName;
console.log(name);
```

### Variables
The `DeleteUser` mutation requires an argument of type `DeleteUserVariables`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface DeleteUserVariables {
  id: UUIDString;
}
```
### Return Type
Recall that executing the `DeleteUser` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `DeleteUserData`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface DeleteUserData {
  user_delete?: User_Key | null;
}
```
### Using `DeleteUser`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, deleteUser, DeleteUserVariables } from '@dataconnect/generated';

// The `DeleteUser` mutation requires an argument of type `DeleteUserVariables`:
const deleteUserVars: DeleteUserVariables = {
  id: ..., 
};

// Call the `deleteUser()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await deleteUser(deleteUserVars);
// Variables can be defined inline as well.
const { data } = await deleteUser({ id: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await deleteUser(dataConnect, deleteUserVars);

console.log(data.user_delete);

// Or, you can use the `Promise` API.
deleteUser(deleteUserVars).then((response) => {
  const data = response.data;
  console.log(data.user_delete);
});
```

### Using `DeleteUser`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, deleteUserRef, DeleteUserVariables } from '@dataconnect/generated';

// The `DeleteUser` mutation requires an argument of type `DeleteUserVariables`:
const deleteUserVars: DeleteUserVariables = {
  id: ..., 
};

// Call the `deleteUserRef()` function to get a reference to the mutation.
const ref = deleteUserRef(deleteUserVars);
// Variables can be defined inline as well.
const ref = deleteUserRef({ id: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = deleteUserRef(dataConnect, deleteUserVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.user_delete);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.user_delete);
});
```

## CreateRickshaw
You can execute the `CreateRickshaw` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect/index.d.ts](./index.d.ts):
```typescript
createRickshaw(vars: CreateRickshawVariables): MutationPromise<CreateRickshawData, CreateRickshawVariables>;

interface CreateRickshawRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateRickshawVariables): MutationRef<CreateRickshawData, CreateRickshawVariables>;
}
export const createRickshawRef: CreateRickshawRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createRickshaw(dc: DataConnect, vars: CreateRickshawVariables): MutationPromise<CreateRickshawData, CreateRickshawVariables>;

interface CreateRickshawRef {
  ...
  (dc: DataConnect, vars: CreateRickshawVariables): MutationRef<CreateRickshawData, CreateRickshawVariables>;
}
export const createRickshawRef: CreateRickshawRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createRickshawRef:
```typescript
const name = createRickshawRef.operationName;
console.log(name);
```

### Variables
The `CreateRickshaw` mutation requires an argument of type `CreateRickshawVariables`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface CreateRickshawVariables {
  plateNumber: string;
  chassisNumber: string;
  logbookNumber: string;
  color?: string | null;
  model?: string | null;
  status: string;
  imageUrl?: string | null;
  purchaseDate?: DateString | null;
  purchasePrice?: number | null;
  vendor?: string | null;
  initialMileage?: number | null;
  purchaseDocumentUrl?: string | null;
}
```
### Return Type
Recall that executing the `CreateRickshaw` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreateRickshawData`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreateRickshawData {
  rickshaw_insert: Rickshaw_Key;
}
```
### Using `CreateRickshaw`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createRickshaw, CreateRickshawVariables } from '@dataconnect/generated';

// The `CreateRickshaw` mutation requires an argument of type `CreateRickshawVariables`:
const createRickshawVars: CreateRickshawVariables = {
  plateNumber: ..., 
  chassisNumber: ..., 
  logbookNumber: ..., 
  color: ..., // optional
  model: ..., // optional
  status: ..., 
  imageUrl: ..., // optional
  purchaseDate: ..., // optional
  purchasePrice: ..., // optional
  vendor: ..., // optional
  initialMileage: ..., // optional
  purchaseDocumentUrl: ..., // optional
};

// Call the `createRickshaw()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createRickshaw(createRickshawVars);
// Variables can be defined inline as well.
const { data } = await createRickshaw({ plateNumber: ..., chassisNumber: ..., logbookNumber: ..., color: ..., model: ..., status: ..., imageUrl: ..., purchaseDate: ..., purchasePrice: ..., vendor: ..., initialMileage: ..., purchaseDocumentUrl: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createRickshaw(dataConnect, createRickshawVars);

console.log(data.rickshaw_insert);

// Or, you can use the `Promise` API.
createRickshaw(createRickshawVars).then((response) => {
  const data = response.data;
  console.log(data.rickshaw_insert);
});
```

### Using `CreateRickshaw`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createRickshawRef, CreateRickshawVariables } from '@dataconnect/generated';

// The `CreateRickshaw` mutation requires an argument of type `CreateRickshawVariables`:
const createRickshawVars: CreateRickshawVariables = {
  plateNumber: ..., 
  chassisNumber: ..., 
  logbookNumber: ..., 
  color: ..., // optional
  model: ..., // optional
  status: ..., 
  imageUrl: ..., // optional
  purchaseDate: ..., // optional
  purchasePrice: ..., // optional
  vendor: ..., // optional
  initialMileage: ..., // optional
  purchaseDocumentUrl: ..., // optional
};

// Call the `createRickshawRef()` function to get a reference to the mutation.
const ref = createRickshawRef(createRickshawVars);
// Variables can be defined inline as well.
const ref = createRickshawRef({ plateNumber: ..., chassisNumber: ..., logbookNumber: ..., color: ..., model: ..., status: ..., imageUrl: ..., purchaseDate: ..., purchasePrice: ..., vendor: ..., initialMileage: ..., purchaseDocumentUrl: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createRickshawRef(dataConnect, createRickshawVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.rickshaw_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.rickshaw_insert);
});
```

## CreateRickshawWithDetails
You can execute the `CreateRickshawWithDetails` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect/index.d.ts](./index.d.ts):
```typescript
createRickshawWithDetails(vars: CreateRickshawWithDetailsVariables): MutationPromise<CreateRickshawWithDetailsData, CreateRickshawWithDetailsVariables>;

interface CreateRickshawWithDetailsRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateRickshawWithDetailsVariables): MutationRef<CreateRickshawWithDetailsData, CreateRickshawWithDetailsVariables>;
}
export const createRickshawWithDetailsRef: CreateRickshawWithDetailsRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createRickshawWithDetails(dc: DataConnect, vars: CreateRickshawWithDetailsVariables): MutationPromise<CreateRickshawWithDetailsData, CreateRickshawWithDetailsVariables>;

interface CreateRickshawWithDetailsRef {
  ...
  (dc: DataConnect, vars: CreateRickshawWithDetailsVariables): MutationRef<CreateRickshawWithDetailsData, CreateRickshawWithDetailsVariables>;
}
export const createRickshawWithDetailsRef: CreateRickshawWithDetailsRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createRickshawWithDetailsRef:
```typescript
const name = createRickshawWithDetailsRef.operationName;
console.log(name);
```

### Variables
The `CreateRickshawWithDetails` mutation requires an argument of type `CreateRickshawWithDetailsVariables`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface CreateRickshawWithDetailsVariables {
  plateNumber: string;
  chassisNumber: string;
  logbookNumber: string;
  model?: string | null;
  color?: string | null;
  status: string;
  imageUrl?: string | null;
  vendor?: string | null;
  purchasePrice?: number | null;
  purchaseDocumentUrl?: string | null;
  insuranceCompany: string;
  insurancePolicy: string;
  cost: number;
  startDate: DateString;
  insuranceExpiry: DateString;
  insuranceDocumentUrl?: string | null;
}
```
### Return Type
Recall that executing the `CreateRickshawWithDetails` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreateRickshawWithDetailsData`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreateRickshawWithDetailsData {
  rickshaw_insert: Rickshaw_Key;
  insuranceCover_insert: InsuranceCover_Key;
}
```
### Using `CreateRickshawWithDetails`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createRickshawWithDetails, CreateRickshawWithDetailsVariables } from '@dataconnect/generated';

// The `CreateRickshawWithDetails` mutation requires an argument of type `CreateRickshawWithDetailsVariables`:
const createRickshawWithDetailsVars: CreateRickshawWithDetailsVariables = {
  plateNumber: ..., 
  chassisNumber: ..., 
  logbookNumber: ..., 
  model: ..., // optional
  color: ..., // optional
  status: ..., 
  imageUrl: ..., // optional
  vendor: ..., // optional
  purchasePrice: ..., // optional
  purchaseDocumentUrl: ..., // optional
  insuranceCompany: ..., 
  insurancePolicy: ..., 
  cost: ..., 
  startDate: ..., 
  insuranceExpiry: ..., 
  insuranceDocumentUrl: ..., // optional
};

// Call the `createRickshawWithDetails()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createRickshawWithDetails(createRickshawWithDetailsVars);
// Variables can be defined inline as well.
const { data } = await createRickshawWithDetails({ plateNumber: ..., chassisNumber: ..., logbookNumber: ..., model: ..., color: ..., status: ..., imageUrl: ..., vendor: ..., purchasePrice: ..., purchaseDocumentUrl: ..., insuranceCompany: ..., insurancePolicy: ..., cost: ..., startDate: ..., insuranceExpiry: ..., insuranceDocumentUrl: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createRickshawWithDetails(dataConnect, createRickshawWithDetailsVars);

console.log(data.rickshaw_insert);
console.log(data.insuranceCover_insert);

// Or, you can use the `Promise` API.
createRickshawWithDetails(createRickshawWithDetailsVars).then((response) => {
  const data = response.data;
  console.log(data.rickshaw_insert);
  console.log(data.insuranceCover_insert);
});
```

### Using `CreateRickshawWithDetails`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createRickshawWithDetailsRef, CreateRickshawWithDetailsVariables } from '@dataconnect/generated';

// The `CreateRickshawWithDetails` mutation requires an argument of type `CreateRickshawWithDetailsVariables`:
const createRickshawWithDetailsVars: CreateRickshawWithDetailsVariables = {
  plateNumber: ..., 
  chassisNumber: ..., 
  logbookNumber: ..., 
  model: ..., // optional
  color: ..., // optional
  status: ..., 
  imageUrl: ..., // optional
  vendor: ..., // optional
  purchasePrice: ..., // optional
  purchaseDocumentUrl: ..., // optional
  insuranceCompany: ..., 
  insurancePolicy: ..., 
  cost: ..., 
  startDate: ..., 
  insuranceExpiry: ..., 
  insuranceDocumentUrl: ..., // optional
};

// Call the `createRickshawWithDetailsRef()` function to get a reference to the mutation.
const ref = createRickshawWithDetailsRef(createRickshawWithDetailsVars);
// Variables can be defined inline as well.
const ref = createRickshawWithDetailsRef({ plateNumber: ..., chassisNumber: ..., logbookNumber: ..., model: ..., color: ..., status: ..., imageUrl: ..., vendor: ..., purchasePrice: ..., purchaseDocumentUrl: ..., insuranceCompany: ..., insurancePolicy: ..., cost: ..., startDate: ..., insuranceExpiry: ..., insuranceDocumentUrl: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createRickshawWithDetailsRef(dataConnect, createRickshawWithDetailsVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.rickshaw_insert);
console.log(data.insuranceCover_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.rickshaw_insert);
  console.log(data.insuranceCover_insert);
});
```

## CreateRickshawWithInsurance
You can execute the `CreateRickshawWithInsurance` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect/index.d.ts](./index.d.ts):
```typescript
createRickshawWithInsurance(vars: CreateRickshawWithInsuranceVariables): MutationPromise<CreateRickshawWithInsuranceData, CreateRickshawWithInsuranceVariables>;

interface CreateRickshawWithInsuranceRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateRickshawWithInsuranceVariables): MutationRef<CreateRickshawWithInsuranceData, CreateRickshawWithInsuranceVariables>;
}
export const createRickshawWithInsuranceRef: CreateRickshawWithInsuranceRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createRickshawWithInsurance(dc: DataConnect, vars: CreateRickshawWithInsuranceVariables): MutationPromise<CreateRickshawWithInsuranceData, CreateRickshawWithInsuranceVariables>;

interface CreateRickshawWithInsuranceRef {
  ...
  (dc: DataConnect, vars: CreateRickshawWithInsuranceVariables): MutationRef<CreateRickshawWithInsuranceData, CreateRickshawWithInsuranceVariables>;
}
export const createRickshawWithInsuranceRef: CreateRickshawWithInsuranceRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createRickshawWithInsuranceRef:
```typescript
const name = createRickshawWithInsuranceRef.operationName;
console.log(name);
```

### Variables
The `CreateRickshawWithInsurance` mutation requires an argument of type `CreateRickshawWithInsuranceVariables`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface CreateRickshawWithInsuranceVariables {
  plateNumber: string;
  chassisNumber: string;
  logbookNumber: string;
  color?: string | null;
  model?: string | null;
  status: string;
  imageUrl?: string | null;
  insuranceCompany: string;
  insurancePolicy: string;
  cost: number;
  startDate: DateString;
  insuranceExpiry: DateString;
  insuranceDocumentUrl?: string | null;
}
```
### Return Type
Recall that executing the `CreateRickshawWithInsurance` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreateRickshawWithInsuranceData`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreateRickshawWithInsuranceData {
  rickshaw_insert: Rickshaw_Key;
  insuranceCover_insert: InsuranceCover_Key;
}
```
### Using `CreateRickshawWithInsurance`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createRickshawWithInsurance, CreateRickshawWithInsuranceVariables } from '@dataconnect/generated';

// The `CreateRickshawWithInsurance` mutation requires an argument of type `CreateRickshawWithInsuranceVariables`:
const createRickshawWithInsuranceVars: CreateRickshawWithInsuranceVariables = {
  plateNumber: ..., 
  chassisNumber: ..., 
  logbookNumber: ..., 
  color: ..., // optional
  model: ..., // optional
  status: ..., 
  imageUrl: ..., // optional
  insuranceCompany: ..., 
  insurancePolicy: ..., 
  cost: ..., 
  startDate: ..., 
  insuranceExpiry: ..., 
  insuranceDocumentUrl: ..., // optional
};

// Call the `createRickshawWithInsurance()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createRickshawWithInsurance(createRickshawWithInsuranceVars);
// Variables can be defined inline as well.
const { data } = await createRickshawWithInsurance({ plateNumber: ..., chassisNumber: ..., logbookNumber: ..., color: ..., model: ..., status: ..., imageUrl: ..., insuranceCompany: ..., insurancePolicy: ..., cost: ..., startDate: ..., insuranceExpiry: ..., insuranceDocumentUrl: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createRickshawWithInsurance(dataConnect, createRickshawWithInsuranceVars);

console.log(data.rickshaw_insert);
console.log(data.insuranceCover_insert);

// Or, you can use the `Promise` API.
createRickshawWithInsurance(createRickshawWithInsuranceVars).then((response) => {
  const data = response.data;
  console.log(data.rickshaw_insert);
  console.log(data.insuranceCover_insert);
});
```

### Using `CreateRickshawWithInsurance`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createRickshawWithInsuranceRef, CreateRickshawWithInsuranceVariables } from '@dataconnect/generated';

// The `CreateRickshawWithInsurance` mutation requires an argument of type `CreateRickshawWithInsuranceVariables`:
const createRickshawWithInsuranceVars: CreateRickshawWithInsuranceVariables = {
  plateNumber: ..., 
  chassisNumber: ..., 
  logbookNumber: ..., 
  color: ..., // optional
  model: ..., // optional
  status: ..., 
  imageUrl: ..., // optional
  insuranceCompany: ..., 
  insurancePolicy: ..., 
  cost: ..., 
  startDate: ..., 
  insuranceExpiry: ..., 
  insuranceDocumentUrl: ..., // optional
};

// Call the `createRickshawWithInsuranceRef()` function to get a reference to the mutation.
const ref = createRickshawWithInsuranceRef(createRickshawWithInsuranceVars);
// Variables can be defined inline as well.
const ref = createRickshawWithInsuranceRef({ plateNumber: ..., chassisNumber: ..., logbookNumber: ..., color: ..., model: ..., status: ..., imageUrl: ..., insuranceCompany: ..., insurancePolicy: ..., cost: ..., startDate: ..., insuranceExpiry: ..., insuranceDocumentUrl: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createRickshawWithInsuranceRef(dataConnect, createRickshawWithInsuranceVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.rickshaw_insert);
console.log(data.insuranceCover_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.rickshaw_insert);
  console.log(data.insuranceCover_insert);
});
```

## UpdateRickshaw
You can execute the `UpdateRickshaw` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect/index.d.ts](./index.d.ts):
```typescript
updateRickshaw(vars: UpdateRickshawVariables): MutationPromise<UpdateRickshawData, UpdateRickshawVariables>;

interface UpdateRickshawRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateRickshawVariables): MutationRef<UpdateRickshawData, UpdateRickshawVariables>;
}
export const updateRickshawRef: UpdateRickshawRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
updateRickshaw(dc: DataConnect, vars: UpdateRickshawVariables): MutationPromise<UpdateRickshawData, UpdateRickshawVariables>;

interface UpdateRickshawRef {
  ...
  (dc: DataConnect, vars: UpdateRickshawVariables): MutationRef<UpdateRickshawData, UpdateRickshawVariables>;
}
export const updateRickshawRef: UpdateRickshawRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the updateRickshawRef:
```typescript
const name = updateRickshawRef.operationName;
console.log(name);
```

### Variables
The `UpdateRickshaw` mutation requires an argument of type `UpdateRickshawVariables`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface UpdateRickshawVariables {
  plateNumber: string;
  color?: string | null;
  model?: string | null;
  imageUrl?: string | null;
  purchaseDocumentUrl?: string | null;
  vendor?: string | null;
  purchaseDate?: DateString | null;
  purchasePrice?: number | null;
}
```
### Return Type
Recall that executing the `UpdateRickshaw` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `UpdateRickshawData`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface UpdateRickshawData {
  rickshaw_update?: Rickshaw_Key | null;
}
```
### Using `UpdateRickshaw`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, updateRickshaw, UpdateRickshawVariables } from '@dataconnect/generated';

// The `UpdateRickshaw` mutation requires an argument of type `UpdateRickshawVariables`:
const updateRickshawVars: UpdateRickshawVariables = {
  plateNumber: ..., 
  color: ..., // optional
  model: ..., // optional
  imageUrl: ..., // optional
  purchaseDocumentUrl: ..., // optional
  vendor: ..., // optional
  purchaseDate: ..., // optional
  purchasePrice: ..., // optional
};

// Call the `updateRickshaw()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await updateRickshaw(updateRickshawVars);
// Variables can be defined inline as well.
const { data } = await updateRickshaw({ plateNumber: ..., color: ..., model: ..., imageUrl: ..., purchaseDocumentUrl: ..., vendor: ..., purchaseDate: ..., purchasePrice: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await updateRickshaw(dataConnect, updateRickshawVars);

console.log(data.rickshaw_update);

// Or, you can use the `Promise` API.
updateRickshaw(updateRickshawVars).then((response) => {
  const data = response.data;
  console.log(data.rickshaw_update);
});
```

### Using `UpdateRickshaw`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, updateRickshawRef, UpdateRickshawVariables } from '@dataconnect/generated';

// The `UpdateRickshaw` mutation requires an argument of type `UpdateRickshawVariables`:
const updateRickshawVars: UpdateRickshawVariables = {
  plateNumber: ..., 
  color: ..., // optional
  model: ..., // optional
  imageUrl: ..., // optional
  purchaseDocumentUrl: ..., // optional
  vendor: ..., // optional
  purchaseDate: ..., // optional
  purchasePrice: ..., // optional
};

// Call the `updateRickshawRef()` function to get a reference to the mutation.
const ref = updateRickshawRef(updateRickshawVars);
// Variables can be defined inline as well.
const ref = updateRickshawRef({ plateNumber: ..., color: ..., model: ..., imageUrl: ..., purchaseDocumentUrl: ..., vendor: ..., purchaseDate: ..., purchasePrice: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = updateRickshawRef(dataConnect, updateRickshawVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.rickshaw_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.rickshaw_update);
});
```

## UpdateRickshawStatus
You can execute the `UpdateRickshawStatus` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect/index.d.ts](./index.d.ts):
```typescript
updateRickshawStatus(vars: UpdateRickshawStatusVariables): MutationPromise<UpdateRickshawStatusData, UpdateRickshawStatusVariables>;

interface UpdateRickshawStatusRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateRickshawStatusVariables): MutationRef<UpdateRickshawStatusData, UpdateRickshawStatusVariables>;
}
export const updateRickshawStatusRef: UpdateRickshawStatusRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
updateRickshawStatus(dc: DataConnect, vars: UpdateRickshawStatusVariables): MutationPromise<UpdateRickshawStatusData, UpdateRickshawStatusVariables>;

interface UpdateRickshawStatusRef {
  ...
  (dc: DataConnect, vars: UpdateRickshawStatusVariables): MutationRef<UpdateRickshawStatusData, UpdateRickshawStatusVariables>;
}
export const updateRickshawStatusRef: UpdateRickshawStatusRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the updateRickshawStatusRef:
```typescript
const name = updateRickshawStatusRef.operationName;
console.log(name);
```

### Variables
The `UpdateRickshawStatus` mutation requires an argument of type `UpdateRickshawStatusVariables`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface UpdateRickshawStatusVariables {
  plateNumber: string;
  status: string;
}
```
### Return Type
Recall that executing the `UpdateRickshawStatus` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `UpdateRickshawStatusData`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface UpdateRickshawStatusData {
  rickshaw_update?: Rickshaw_Key | null;
}
```
### Using `UpdateRickshawStatus`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, updateRickshawStatus, UpdateRickshawStatusVariables } from '@dataconnect/generated';

// The `UpdateRickshawStatus` mutation requires an argument of type `UpdateRickshawStatusVariables`:
const updateRickshawStatusVars: UpdateRickshawStatusVariables = {
  plateNumber: ..., 
  status: ..., 
};

// Call the `updateRickshawStatus()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await updateRickshawStatus(updateRickshawStatusVars);
// Variables can be defined inline as well.
const { data } = await updateRickshawStatus({ plateNumber: ..., status: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await updateRickshawStatus(dataConnect, updateRickshawStatusVars);

console.log(data.rickshaw_update);

// Or, you can use the `Promise` API.
updateRickshawStatus(updateRickshawStatusVars).then((response) => {
  const data = response.data;
  console.log(data.rickshaw_update);
});
```

### Using `UpdateRickshawStatus`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, updateRickshawStatusRef, UpdateRickshawStatusVariables } from '@dataconnect/generated';

// The `UpdateRickshawStatus` mutation requires an argument of type `UpdateRickshawStatusVariables`:
const updateRickshawStatusVars: UpdateRickshawStatusVariables = {
  plateNumber: ..., 
  status: ..., 
};

// Call the `updateRickshawStatusRef()` function to get a reference to the mutation.
const ref = updateRickshawStatusRef(updateRickshawStatusVars);
// Variables can be defined inline as well.
const ref = updateRickshawStatusRef({ plateNumber: ..., status: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = updateRickshawStatusRef(dataConnect, updateRickshawStatusVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.rickshaw_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.rickshaw_update);
});
```

## UpdateRickshawImage
You can execute the `UpdateRickshawImage` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect/index.d.ts](./index.d.ts):
```typescript
updateRickshawImage(vars: UpdateRickshawImageVariables): MutationPromise<UpdateRickshawImageData, UpdateRickshawImageVariables>;

interface UpdateRickshawImageRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateRickshawImageVariables): MutationRef<UpdateRickshawImageData, UpdateRickshawImageVariables>;
}
export const updateRickshawImageRef: UpdateRickshawImageRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
updateRickshawImage(dc: DataConnect, vars: UpdateRickshawImageVariables): MutationPromise<UpdateRickshawImageData, UpdateRickshawImageVariables>;

interface UpdateRickshawImageRef {
  ...
  (dc: DataConnect, vars: UpdateRickshawImageVariables): MutationRef<UpdateRickshawImageData, UpdateRickshawImageVariables>;
}
export const updateRickshawImageRef: UpdateRickshawImageRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the updateRickshawImageRef:
```typescript
const name = updateRickshawImageRef.operationName;
console.log(name);
```

### Variables
The `UpdateRickshawImage` mutation requires an argument of type `UpdateRickshawImageVariables`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface UpdateRickshawImageVariables {
  plateNumber: string;
  imageUrl: string;
}
```
### Return Type
Recall that executing the `UpdateRickshawImage` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `UpdateRickshawImageData`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface UpdateRickshawImageData {
  rickshaw_update?: Rickshaw_Key | null;
}
```
### Using `UpdateRickshawImage`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, updateRickshawImage, UpdateRickshawImageVariables } from '@dataconnect/generated';

// The `UpdateRickshawImage` mutation requires an argument of type `UpdateRickshawImageVariables`:
const updateRickshawImageVars: UpdateRickshawImageVariables = {
  plateNumber: ..., 
  imageUrl: ..., 
};

// Call the `updateRickshawImage()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await updateRickshawImage(updateRickshawImageVars);
// Variables can be defined inline as well.
const { data } = await updateRickshawImage({ plateNumber: ..., imageUrl: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await updateRickshawImage(dataConnect, updateRickshawImageVars);

console.log(data.rickshaw_update);

// Or, you can use the `Promise` API.
updateRickshawImage(updateRickshawImageVars).then((response) => {
  const data = response.data;
  console.log(data.rickshaw_update);
});
```

### Using `UpdateRickshawImage`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, updateRickshawImageRef, UpdateRickshawImageVariables } from '@dataconnect/generated';

// The `UpdateRickshawImage` mutation requires an argument of type `UpdateRickshawImageVariables`:
const updateRickshawImageVars: UpdateRickshawImageVariables = {
  plateNumber: ..., 
  imageUrl: ..., 
};

// Call the `updateRickshawImageRef()` function to get a reference to the mutation.
const ref = updateRickshawImageRef(updateRickshawImageVars);
// Variables can be defined inline as well.
const ref = updateRickshawImageRef({ plateNumber: ..., imageUrl: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = updateRickshawImageRef(dataConnect, updateRickshawImageVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.rickshaw_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.rickshaw_update);
});
```

## UpdateRickshawDocument
You can execute the `UpdateRickshawDocument` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect/index.d.ts](./index.d.ts):
```typescript
updateRickshawDocument(vars: UpdateRickshawDocumentVariables): MutationPromise<UpdateRickshawDocumentData, UpdateRickshawDocumentVariables>;

interface UpdateRickshawDocumentRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateRickshawDocumentVariables): MutationRef<UpdateRickshawDocumentData, UpdateRickshawDocumentVariables>;
}
export const updateRickshawDocumentRef: UpdateRickshawDocumentRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
updateRickshawDocument(dc: DataConnect, vars: UpdateRickshawDocumentVariables): MutationPromise<UpdateRickshawDocumentData, UpdateRickshawDocumentVariables>;

interface UpdateRickshawDocumentRef {
  ...
  (dc: DataConnect, vars: UpdateRickshawDocumentVariables): MutationRef<UpdateRickshawDocumentData, UpdateRickshawDocumentVariables>;
}
export const updateRickshawDocumentRef: UpdateRickshawDocumentRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the updateRickshawDocumentRef:
```typescript
const name = updateRickshawDocumentRef.operationName;
console.log(name);
```

### Variables
The `UpdateRickshawDocument` mutation requires an argument of type `UpdateRickshawDocumentVariables`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface UpdateRickshawDocumentVariables {
  plateNumber: string;
  purchaseDocumentUrl: string;
}
```
### Return Type
Recall that executing the `UpdateRickshawDocument` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `UpdateRickshawDocumentData`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface UpdateRickshawDocumentData {
  rickshaw_update?: Rickshaw_Key | null;
}
```
### Using `UpdateRickshawDocument`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, updateRickshawDocument, UpdateRickshawDocumentVariables } from '@dataconnect/generated';

// The `UpdateRickshawDocument` mutation requires an argument of type `UpdateRickshawDocumentVariables`:
const updateRickshawDocumentVars: UpdateRickshawDocumentVariables = {
  plateNumber: ..., 
  purchaseDocumentUrl: ..., 
};

// Call the `updateRickshawDocument()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await updateRickshawDocument(updateRickshawDocumentVars);
// Variables can be defined inline as well.
const { data } = await updateRickshawDocument({ plateNumber: ..., purchaseDocumentUrl: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await updateRickshawDocument(dataConnect, updateRickshawDocumentVars);

console.log(data.rickshaw_update);

// Or, you can use the `Promise` API.
updateRickshawDocument(updateRickshawDocumentVars).then((response) => {
  const data = response.data;
  console.log(data.rickshaw_update);
});
```

### Using `UpdateRickshawDocument`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, updateRickshawDocumentRef, UpdateRickshawDocumentVariables } from '@dataconnect/generated';

// The `UpdateRickshawDocument` mutation requires an argument of type `UpdateRickshawDocumentVariables`:
const updateRickshawDocumentVars: UpdateRickshawDocumentVariables = {
  plateNumber: ..., 
  purchaseDocumentUrl: ..., 
};

// Call the `updateRickshawDocumentRef()` function to get a reference to the mutation.
const ref = updateRickshawDocumentRef(updateRickshawDocumentVars);
// Variables can be defined inline as well.
const ref = updateRickshawDocumentRef({ plateNumber: ..., purchaseDocumentUrl: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = updateRickshawDocumentRef(dataConnect, updateRickshawDocumentVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.rickshaw_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.rickshaw_update);
});
```

## DeleteRickshaw
You can execute the `DeleteRickshaw` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect/index.d.ts](./index.d.ts):
```typescript
deleteRickshaw(vars: DeleteRickshawVariables): MutationPromise<DeleteRickshawData, DeleteRickshawVariables>;

interface DeleteRickshawRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteRickshawVariables): MutationRef<DeleteRickshawData, DeleteRickshawVariables>;
}
export const deleteRickshawRef: DeleteRickshawRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
deleteRickshaw(dc: DataConnect, vars: DeleteRickshawVariables): MutationPromise<DeleteRickshawData, DeleteRickshawVariables>;

interface DeleteRickshawRef {
  ...
  (dc: DataConnect, vars: DeleteRickshawVariables): MutationRef<DeleteRickshawData, DeleteRickshawVariables>;
}
export const deleteRickshawRef: DeleteRickshawRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the deleteRickshawRef:
```typescript
const name = deleteRickshawRef.operationName;
console.log(name);
```

### Variables
The `DeleteRickshaw` mutation requires an argument of type `DeleteRickshawVariables`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface DeleteRickshawVariables {
  plateNumber: string;
}
```
### Return Type
Recall that executing the `DeleteRickshaw` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `DeleteRickshawData`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface DeleteRickshawData {
  rickshaw_delete?: Rickshaw_Key | null;
}
```
### Using `DeleteRickshaw`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, deleteRickshaw, DeleteRickshawVariables } from '@dataconnect/generated';

// The `DeleteRickshaw` mutation requires an argument of type `DeleteRickshawVariables`:
const deleteRickshawVars: DeleteRickshawVariables = {
  plateNumber: ..., 
};

// Call the `deleteRickshaw()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await deleteRickshaw(deleteRickshawVars);
// Variables can be defined inline as well.
const { data } = await deleteRickshaw({ plateNumber: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await deleteRickshaw(dataConnect, deleteRickshawVars);

console.log(data.rickshaw_delete);

// Or, you can use the `Promise` API.
deleteRickshaw(deleteRickshawVars).then((response) => {
  const data = response.data;
  console.log(data.rickshaw_delete);
});
```

### Using `DeleteRickshaw`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, deleteRickshawRef, DeleteRickshawVariables } from '@dataconnect/generated';

// The `DeleteRickshaw` mutation requires an argument of type `DeleteRickshawVariables`:
const deleteRickshawVars: DeleteRickshawVariables = {
  plateNumber: ..., 
};

// Call the `deleteRickshawRef()` function to get a reference to the mutation.
const ref = deleteRickshawRef(deleteRickshawVars);
// Variables can be defined inline as well.
const ref = deleteRickshawRef({ plateNumber: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = deleteRickshawRef(dataConnect, deleteRickshawVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.rickshaw_delete);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.rickshaw_delete);
});
```

## CreateHoliday
You can execute the `CreateHoliday` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect/index.d.ts](./index.d.ts):
```typescript
createHoliday(vars: CreateHolidayVariables): MutationPromise<CreateHolidayData, CreateHolidayVariables>;

interface CreateHolidayRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateHolidayVariables): MutationRef<CreateHolidayData, CreateHolidayVariables>;
}
export const createHolidayRef: CreateHolidayRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createHoliday(dc: DataConnect, vars: CreateHolidayVariables): MutationPromise<CreateHolidayData, CreateHolidayVariables>;

interface CreateHolidayRef {
  ...
  (dc: DataConnect, vars: CreateHolidayVariables): MutationRef<CreateHolidayData, CreateHolidayVariables>;
}
export const createHolidayRef: CreateHolidayRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createHolidayRef:
```typescript
const name = createHolidayRef.operationName;
console.log(name);
```

### Variables
The `CreateHoliday` mutation requires an argument of type `CreateHolidayVariables`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface CreateHolidayVariables {
  date: DateString;
  name: string;
  description?: string | null;
  isRecurringAnnually?: boolean | null;
}
```
### Return Type
Recall that executing the `CreateHoliday` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreateHolidayData`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreateHolidayData {
  holiday_insert: Holiday_Key;
}
```
### Using `CreateHoliday`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createHoliday, CreateHolidayVariables } from '@dataconnect/generated';

// The `CreateHoliday` mutation requires an argument of type `CreateHolidayVariables`:
const createHolidayVars: CreateHolidayVariables = {
  date: ..., 
  name: ..., 
  description: ..., // optional
  isRecurringAnnually: ..., // optional
};

// Call the `createHoliday()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createHoliday(createHolidayVars);
// Variables can be defined inline as well.
const { data } = await createHoliday({ date: ..., name: ..., description: ..., isRecurringAnnually: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createHoliday(dataConnect, createHolidayVars);

console.log(data.holiday_insert);

// Or, you can use the `Promise` API.
createHoliday(createHolidayVars).then((response) => {
  const data = response.data;
  console.log(data.holiday_insert);
});
```

### Using `CreateHoliday`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createHolidayRef, CreateHolidayVariables } from '@dataconnect/generated';

// The `CreateHoliday` mutation requires an argument of type `CreateHolidayVariables`:
const createHolidayVars: CreateHolidayVariables = {
  date: ..., 
  name: ..., 
  description: ..., // optional
  isRecurringAnnually: ..., // optional
};

// Call the `createHolidayRef()` function to get a reference to the mutation.
const ref = createHolidayRef(createHolidayVars);
// Variables can be defined inline as well.
const ref = createHolidayRef({ date: ..., name: ..., description: ..., isRecurringAnnually: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createHolidayRef(dataConnect, createHolidayVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.holiday_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.holiday_insert);
});
```

## UpdateHoliday
You can execute the `UpdateHoliday` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect/index.d.ts](./index.d.ts):
```typescript
updateHoliday(vars: UpdateHolidayVariables): MutationPromise<UpdateHolidayData, UpdateHolidayVariables>;

interface UpdateHolidayRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateHolidayVariables): MutationRef<UpdateHolidayData, UpdateHolidayVariables>;
}
export const updateHolidayRef: UpdateHolidayRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
updateHoliday(dc: DataConnect, vars: UpdateHolidayVariables): MutationPromise<UpdateHolidayData, UpdateHolidayVariables>;

interface UpdateHolidayRef {
  ...
  (dc: DataConnect, vars: UpdateHolidayVariables): MutationRef<UpdateHolidayData, UpdateHolidayVariables>;
}
export const updateHolidayRef: UpdateHolidayRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the updateHolidayRef:
```typescript
const name = updateHolidayRef.operationName;
console.log(name);
```

### Variables
The `UpdateHoliday` mutation requires an argument of type `UpdateHolidayVariables`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface UpdateHolidayVariables {
  date: DateString;
  name?: string | null;
  description?: string | null;
  isRecurringAnnually?: boolean | null;
}
```
### Return Type
Recall that executing the `UpdateHoliday` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `UpdateHolidayData`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface UpdateHolidayData {
  holiday_update?: Holiday_Key | null;
}
```
### Using `UpdateHoliday`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, updateHoliday, UpdateHolidayVariables } from '@dataconnect/generated';

// The `UpdateHoliday` mutation requires an argument of type `UpdateHolidayVariables`:
const updateHolidayVars: UpdateHolidayVariables = {
  date: ..., 
  name: ..., // optional
  description: ..., // optional
  isRecurringAnnually: ..., // optional
};

// Call the `updateHoliday()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await updateHoliday(updateHolidayVars);
// Variables can be defined inline as well.
const { data } = await updateHoliday({ date: ..., name: ..., description: ..., isRecurringAnnually: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await updateHoliday(dataConnect, updateHolidayVars);

console.log(data.holiday_update);

// Or, you can use the `Promise` API.
updateHoliday(updateHolidayVars).then((response) => {
  const data = response.data;
  console.log(data.holiday_update);
});
```

### Using `UpdateHoliday`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, updateHolidayRef, UpdateHolidayVariables } from '@dataconnect/generated';

// The `UpdateHoliday` mutation requires an argument of type `UpdateHolidayVariables`:
const updateHolidayVars: UpdateHolidayVariables = {
  date: ..., 
  name: ..., // optional
  description: ..., // optional
  isRecurringAnnually: ..., // optional
};

// Call the `updateHolidayRef()` function to get a reference to the mutation.
const ref = updateHolidayRef(updateHolidayVars);
// Variables can be defined inline as well.
const ref = updateHolidayRef({ date: ..., name: ..., description: ..., isRecurringAnnually: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = updateHolidayRef(dataConnect, updateHolidayVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.holiday_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.holiday_update);
});
```

## DeleteHoliday
You can execute the `DeleteHoliday` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect/index.d.ts](./index.d.ts):
```typescript
deleteHoliday(vars: DeleteHolidayVariables): MutationPromise<DeleteHolidayData, DeleteHolidayVariables>;

interface DeleteHolidayRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteHolidayVariables): MutationRef<DeleteHolidayData, DeleteHolidayVariables>;
}
export const deleteHolidayRef: DeleteHolidayRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
deleteHoliday(dc: DataConnect, vars: DeleteHolidayVariables): MutationPromise<DeleteHolidayData, DeleteHolidayVariables>;

interface DeleteHolidayRef {
  ...
  (dc: DataConnect, vars: DeleteHolidayVariables): MutationRef<DeleteHolidayData, DeleteHolidayVariables>;
}
export const deleteHolidayRef: DeleteHolidayRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the deleteHolidayRef:
```typescript
const name = deleteHolidayRef.operationName;
console.log(name);
```

### Variables
The `DeleteHoliday` mutation requires an argument of type `DeleteHolidayVariables`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface DeleteHolidayVariables {
  date: DateString;
}
```
### Return Type
Recall that executing the `DeleteHoliday` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `DeleteHolidayData`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface DeleteHolidayData {
  holiday_delete?: Holiday_Key | null;
}
```
### Using `DeleteHoliday`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, deleteHoliday, DeleteHolidayVariables } from '@dataconnect/generated';

// The `DeleteHoliday` mutation requires an argument of type `DeleteHolidayVariables`:
const deleteHolidayVars: DeleteHolidayVariables = {
  date: ..., 
};

// Call the `deleteHoliday()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await deleteHoliday(deleteHolidayVars);
// Variables can be defined inline as well.
const { data } = await deleteHoliday({ date: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await deleteHoliday(dataConnect, deleteHolidayVars);

console.log(data.holiday_delete);

// Or, you can use the `Promise` API.
deleteHoliday(deleteHolidayVars).then((response) => {
  const data = response.data;
  console.log(data.holiday_delete);
});
```

### Using `DeleteHoliday`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, deleteHolidayRef, DeleteHolidayVariables } from '@dataconnect/generated';

// The `DeleteHoliday` mutation requires an argument of type `DeleteHolidayVariables`:
const deleteHolidayVars: DeleteHolidayVariables = {
  date: ..., 
};

// Call the `deleteHolidayRef()` function to get a reference to the mutation.
const ref = deleteHolidayRef(deleteHolidayVars);
// Variables can be defined inline as well.
const ref = deleteHolidayRef({ date: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = deleteHolidayRef(dataConnect, deleteHolidayVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.holiday_delete);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.holiday_delete);
});
```

## CreateInsuranceCover
You can execute the `CreateInsuranceCover` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect/index.d.ts](./index.d.ts):
```typescript
createInsuranceCover(vars: CreateInsuranceCoverVariables): MutationPromise<CreateInsuranceCoverData, CreateInsuranceCoverVariables>;

interface CreateInsuranceCoverRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateInsuranceCoverVariables): MutationRef<CreateInsuranceCoverData, CreateInsuranceCoverVariables>;
}
export const createInsuranceCoverRef: CreateInsuranceCoverRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createInsuranceCover(dc: DataConnect, vars: CreateInsuranceCoverVariables): MutationPromise<CreateInsuranceCoverData, CreateInsuranceCoverVariables>;

interface CreateInsuranceCoverRef {
  ...
  (dc: DataConnect, vars: CreateInsuranceCoverVariables): MutationRef<CreateInsuranceCoverData, CreateInsuranceCoverVariables>;
}
export const createInsuranceCoverRef: CreateInsuranceCoverRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createInsuranceCoverRef:
```typescript
const name = createInsuranceCoverRef.operationName;
console.log(name);
```

### Variables
The `CreateInsuranceCover` mutation requires an argument of type `CreateInsuranceCoverVariables`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface CreateInsuranceCoverVariables {
  rickshawPlateNumber: string;
  insuranceCompany: string;
  insurancePolicy: string;
  cost: number;
  startDate: DateString;
  insuranceExpiry: DateString;
  insuranceDocumentUrl?: string | null;
}
```
### Return Type
Recall that executing the `CreateInsuranceCover` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreateInsuranceCoverData`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreateInsuranceCoverData {
  insuranceCover_insert: InsuranceCover_Key;
}
```
### Using `CreateInsuranceCover`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createInsuranceCover, CreateInsuranceCoverVariables } from '@dataconnect/generated';

// The `CreateInsuranceCover` mutation requires an argument of type `CreateInsuranceCoverVariables`:
const createInsuranceCoverVars: CreateInsuranceCoverVariables = {
  rickshawPlateNumber: ..., 
  insuranceCompany: ..., 
  insurancePolicy: ..., 
  cost: ..., 
  startDate: ..., 
  insuranceExpiry: ..., 
  insuranceDocumentUrl: ..., // optional
};

// Call the `createInsuranceCover()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createInsuranceCover(createInsuranceCoverVars);
// Variables can be defined inline as well.
const { data } = await createInsuranceCover({ rickshawPlateNumber: ..., insuranceCompany: ..., insurancePolicy: ..., cost: ..., startDate: ..., insuranceExpiry: ..., insuranceDocumentUrl: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createInsuranceCover(dataConnect, createInsuranceCoverVars);

console.log(data.insuranceCover_insert);

// Or, you can use the `Promise` API.
createInsuranceCover(createInsuranceCoverVars).then((response) => {
  const data = response.data;
  console.log(data.insuranceCover_insert);
});
```

### Using `CreateInsuranceCover`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createInsuranceCoverRef, CreateInsuranceCoverVariables } from '@dataconnect/generated';

// The `CreateInsuranceCover` mutation requires an argument of type `CreateInsuranceCoverVariables`:
const createInsuranceCoverVars: CreateInsuranceCoverVariables = {
  rickshawPlateNumber: ..., 
  insuranceCompany: ..., 
  insurancePolicy: ..., 
  cost: ..., 
  startDate: ..., 
  insuranceExpiry: ..., 
  insuranceDocumentUrl: ..., // optional
};

// Call the `createInsuranceCoverRef()` function to get a reference to the mutation.
const ref = createInsuranceCoverRef(createInsuranceCoverVars);
// Variables can be defined inline as well.
const ref = createInsuranceCoverRef({ rickshawPlateNumber: ..., insuranceCompany: ..., insurancePolicy: ..., cost: ..., startDate: ..., insuranceExpiry: ..., insuranceDocumentUrl: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createInsuranceCoverRef(dataConnect, createInsuranceCoverVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.insuranceCover_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.insuranceCover_insert);
});
```

## UpdateInsuranceCover
You can execute the `UpdateInsuranceCover` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect/index.d.ts](./index.d.ts):
```typescript
updateInsuranceCover(vars: UpdateInsuranceCoverVariables): MutationPromise<UpdateInsuranceCoverData, UpdateInsuranceCoverVariables>;

interface UpdateInsuranceCoverRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateInsuranceCoverVariables): MutationRef<UpdateInsuranceCoverData, UpdateInsuranceCoverVariables>;
}
export const updateInsuranceCoverRef: UpdateInsuranceCoverRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
updateInsuranceCover(dc: DataConnect, vars: UpdateInsuranceCoverVariables): MutationPromise<UpdateInsuranceCoverData, UpdateInsuranceCoverVariables>;

interface UpdateInsuranceCoverRef {
  ...
  (dc: DataConnect, vars: UpdateInsuranceCoverVariables): MutationRef<UpdateInsuranceCoverData, UpdateInsuranceCoverVariables>;
}
export const updateInsuranceCoverRef: UpdateInsuranceCoverRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the updateInsuranceCoverRef:
```typescript
const name = updateInsuranceCoverRef.operationName;
console.log(name);
```

### Variables
The `UpdateInsuranceCover` mutation requires an argument of type `UpdateInsuranceCoverVariables`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface UpdateInsuranceCoverVariables {
  id: UUIDString;
  insuranceCompany?: string | null;
  insurancePolicy?: string | null;
  cost?: number | null;
  startDate?: DateString | null;
  insuranceExpiry?: DateString | null;
  insuranceDocumentUrl?: string | null;
}
```
### Return Type
Recall that executing the `UpdateInsuranceCover` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `UpdateInsuranceCoverData`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface UpdateInsuranceCoverData {
  insuranceCover_update?: InsuranceCover_Key | null;
}
```
### Using `UpdateInsuranceCover`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, updateInsuranceCover, UpdateInsuranceCoverVariables } from '@dataconnect/generated';

// The `UpdateInsuranceCover` mutation requires an argument of type `UpdateInsuranceCoverVariables`:
const updateInsuranceCoverVars: UpdateInsuranceCoverVariables = {
  id: ..., 
  insuranceCompany: ..., // optional
  insurancePolicy: ..., // optional
  cost: ..., // optional
  startDate: ..., // optional
  insuranceExpiry: ..., // optional
  insuranceDocumentUrl: ..., // optional
};

// Call the `updateInsuranceCover()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await updateInsuranceCover(updateInsuranceCoverVars);
// Variables can be defined inline as well.
const { data } = await updateInsuranceCover({ id: ..., insuranceCompany: ..., insurancePolicy: ..., cost: ..., startDate: ..., insuranceExpiry: ..., insuranceDocumentUrl: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await updateInsuranceCover(dataConnect, updateInsuranceCoverVars);

console.log(data.insuranceCover_update);

// Or, you can use the `Promise` API.
updateInsuranceCover(updateInsuranceCoverVars).then((response) => {
  const data = response.data;
  console.log(data.insuranceCover_update);
});
```

### Using `UpdateInsuranceCover`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, updateInsuranceCoverRef, UpdateInsuranceCoverVariables } from '@dataconnect/generated';

// The `UpdateInsuranceCover` mutation requires an argument of type `UpdateInsuranceCoverVariables`:
const updateInsuranceCoverVars: UpdateInsuranceCoverVariables = {
  id: ..., 
  insuranceCompany: ..., // optional
  insurancePolicy: ..., // optional
  cost: ..., // optional
  startDate: ..., // optional
  insuranceExpiry: ..., // optional
  insuranceDocumentUrl: ..., // optional
};

// Call the `updateInsuranceCoverRef()` function to get a reference to the mutation.
const ref = updateInsuranceCoverRef(updateInsuranceCoverVars);
// Variables can be defined inline as well.
const ref = updateInsuranceCoverRef({ id: ..., insuranceCompany: ..., insurancePolicy: ..., cost: ..., startDate: ..., insuranceExpiry: ..., insuranceDocumentUrl: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = updateInsuranceCoverRef(dataConnect, updateInsuranceCoverVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.insuranceCover_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.insuranceCover_update);
});
```

## UpdateInsuranceCoverDocument
You can execute the `UpdateInsuranceCoverDocument` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect/index.d.ts](./index.d.ts):
```typescript
updateInsuranceCoverDocument(vars: UpdateInsuranceCoverDocumentVariables): MutationPromise<UpdateInsuranceCoverDocumentData, UpdateInsuranceCoverDocumentVariables>;

interface UpdateInsuranceCoverDocumentRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateInsuranceCoverDocumentVariables): MutationRef<UpdateInsuranceCoverDocumentData, UpdateInsuranceCoverDocumentVariables>;
}
export const updateInsuranceCoverDocumentRef: UpdateInsuranceCoverDocumentRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
updateInsuranceCoverDocument(dc: DataConnect, vars: UpdateInsuranceCoverDocumentVariables): MutationPromise<UpdateInsuranceCoverDocumentData, UpdateInsuranceCoverDocumentVariables>;

interface UpdateInsuranceCoverDocumentRef {
  ...
  (dc: DataConnect, vars: UpdateInsuranceCoverDocumentVariables): MutationRef<UpdateInsuranceCoverDocumentData, UpdateInsuranceCoverDocumentVariables>;
}
export const updateInsuranceCoverDocumentRef: UpdateInsuranceCoverDocumentRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the updateInsuranceCoverDocumentRef:
```typescript
const name = updateInsuranceCoverDocumentRef.operationName;
console.log(name);
```

### Variables
The `UpdateInsuranceCoverDocument` mutation requires an argument of type `UpdateInsuranceCoverDocumentVariables`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface UpdateInsuranceCoverDocumentVariables {
  id: UUIDString;
  insuranceDocumentUrl: string;
}
```
### Return Type
Recall that executing the `UpdateInsuranceCoverDocument` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `UpdateInsuranceCoverDocumentData`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface UpdateInsuranceCoverDocumentData {
  insuranceCover_update?: InsuranceCover_Key | null;
}
```
### Using `UpdateInsuranceCoverDocument`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, updateInsuranceCoverDocument, UpdateInsuranceCoverDocumentVariables } from '@dataconnect/generated';

// The `UpdateInsuranceCoverDocument` mutation requires an argument of type `UpdateInsuranceCoverDocumentVariables`:
const updateInsuranceCoverDocumentVars: UpdateInsuranceCoverDocumentVariables = {
  id: ..., 
  insuranceDocumentUrl: ..., 
};

// Call the `updateInsuranceCoverDocument()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await updateInsuranceCoverDocument(updateInsuranceCoverDocumentVars);
// Variables can be defined inline as well.
const { data } = await updateInsuranceCoverDocument({ id: ..., insuranceDocumentUrl: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await updateInsuranceCoverDocument(dataConnect, updateInsuranceCoverDocumentVars);

console.log(data.insuranceCover_update);

// Or, you can use the `Promise` API.
updateInsuranceCoverDocument(updateInsuranceCoverDocumentVars).then((response) => {
  const data = response.data;
  console.log(data.insuranceCover_update);
});
```

### Using `UpdateInsuranceCoverDocument`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, updateInsuranceCoverDocumentRef, UpdateInsuranceCoverDocumentVariables } from '@dataconnect/generated';

// The `UpdateInsuranceCoverDocument` mutation requires an argument of type `UpdateInsuranceCoverDocumentVariables`:
const updateInsuranceCoverDocumentVars: UpdateInsuranceCoverDocumentVariables = {
  id: ..., 
  insuranceDocumentUrl: ..., 
};

// Call the `updateInsuranceCoverDocumentRef()` function to get a reference to the mutation.
const ref = updateInsuranceCoverDocumentRef(updateInsuranceCoverDocumentVars);
// Variables can be defined inline as well.
const ref = updateInsuranceCoverDocumentRef({ id: ..., insuranceDocumentUrl: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = updateInsuranceCoverDocumentRef(dataConnect, updateInsuranceCoverDocumentVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.insuranceCover_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.insuranceCover_update);
});
```

## DeleteInsuranceCover
You can execute the `DeleteInsuranceCover` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect/index.d.ts](./index.d.ts):
```typescript
deleteInsuranceCover(vars: DeleteInsuranceCoverVariables): MutationPromise<DeleteInsuranceCoverData, DeleteInsuranceCoverVariables>;

interface DeleteInsuranceCoverRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteInsuranceCoverVariables): MutationRef<DeleteInsuranceCoverData, DeleteInsuranceCoverVariables>;
}
export const deleteInsuranceCoverRef: DeleteInsuranceCoverRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
deleteInsuranceCover(dc: DataConnect, vars: DeleteInsuranceCoverVariables): MutationPromise<DeleteInsuranceCoverData, DeleteInsuranceCoverVariables>;

interface DeleteInsuranceCoverRef {
  ...
  (dc: DataConnect, vars: DeleteInsuranceCoverVariables): MutationRef<DeleteInsuranceCoverData, DeleteInsuranceCoverVariables>;
}
export const deleteInsuranceCoverRef: DeleteInsuranceCoverRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the deleteInsuranceCoverRef:
```typescript
const name = deleteInsuranceCoverRef.operationName;
console.log(name);
```

### Variables
The `DeleteInsuranceCover` mutation requires an argument of type `DeleteInsuranceCoverVariables`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface DeleteInsuranceCoverVariables {
  id: UUIDString;
}
```
### Return Type
Recall that executing the `DeleteInsuranceCover` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `DeleteInsuranceCoverData`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface DeleteInsuranceCoverData {
  insuranceCover_delete?: InsuranceCover_Key | null;
}
```
### Using `DeleteInsuranceCover`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, deleteInsuranceCover, DeleteInsuranceCoverVariables } from '@dataconnect/generated';

// The `DeleteInsuranceCover` mutation requires an argument of type `DeleteInsuranceCoverVariables`:
const deleteInsuranceCoverVars: DeleteInsuranceCoverVariables = {
  id: ..., 
};

// Call the `deleteInsuranceCover()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await deleteInsuranceCover(deleteInsuranceCoverVars);
// Variables can be defined inline as well.
const { data } = await deleteInsuranceCover({ id: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await deleteInsuranceCover(dataConnect, deleteInsuranceCoverVars);

console.log(data.insuranceCover_delete);

// Or, you can use the `Promise` API.
deleteInsuranceCover(deleteInsuranceCoverVars).then((response) => {
  const data = response.data;
  console.log(data.insuranceCover_delete);
});
```

### Using `DeleteInsuranceCover`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, deleteInsuranceCoverRef, DeleteInsuranceCoverVariables } from '@dataconnect/generated';

// The `DeleteInsuranceCover` mutation requires an argument of type `DeleteInsuranceCoverVariables`:
const deleteInsuranceCoverVars: DeleteInsuranceCoverVariables = {
  id: ..., 
};

// Call the `deleteInsuranceCoverRef()` function to get a reference to the mutation.
const ref = deleteInsuranceCoverRef(deleteInsuranceCoverVars);
// Variables can be defined inline as well.
const ref = deleteInsuranceCoverRef({ id: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = deleteInsuranceCoverRef(dataConnect, deleteInsuranceCoverVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.insuranceCover_delete);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.insuranceCover_delete);
});
```

## CreateOperator
You can execute the `CreateOperator` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect/index.d.ts](./index.d.ts):
```typescript
createOperator(vars: CreateOperatorVariables): MutationPromise<CreateOperatorData, CreateOperatorVariables>;

interface CreateOperatorRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateOperatorVariables): MutationRef<CreateOperatorData, CreateOperatorVariables>;
}
export const createOperatorRef: CreateOperatorRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createOperator(dc: DataConnect, vars: CreateOperatorVariables): MutationPromise<CreateOperatorData, CreateOperatorVariables>;

interface CreateOperatorRef {
  ...
  (dc: DataConnect, vars: CreateOperatorVariables): MutationRef<CreateOperatorData, CreateOperatorVariables>;
}
export const createOperatorRef: CreateOperatorRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createOperatorRef:
```typescript
const name = createOperatorRef.operationName;
console.log(name);
```

### Variables
The `CreateOperator` mutation requires an argument of type `CreateOperatorVariables`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface CreateOperatorVariables {
  operatorId: string;
  name: string;
  licenseNumber: string;
  licenseExpiry: DateString;
  phoneNumber?: string | null;
  avatarUrl?: string | null;
  licenseDocumentUrl?: string | null;
}
```
### Return Type
Recall that executing the `CreateOperator` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreateOperatorData`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreateOperatorData {
  operator_insert: Operator_Key;
}
```
### Using `CreateOperator`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createOperator, CreateOperatorVariables } from '@dataconnect/generated';

// The `CreateOperator` mutation requires an argument of type `CreateOperatorVariables`:
const createOperatorVars: CreateOperatorVariables = {
  operatorId: ..., 
  name: ..., 
  licenseNumber: ..., 
  licenseExpiry: ..., 
  phoneNumber: ..., // optional
  avatarUrl: ..., // optional
  licenseDocumentUrl: ..., // optional
};

// Call the `createOperator()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createOperator(createOperatorVars);
// Variables can be defined inline as well.
const { data } = await createOperator({ operatorId: ..., name: ..., licenseNumber: ..., licenseExpiry: ..., phoneNumber: ..., avatarUrl: ..., licenseDocumentUrl: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createOperator(dataConnect, createOperatorVars);

console.log(data.operator_insert);

// Or, you can use the `Promise` API.
createOperator(createOperatorVars).then((response) => {
  const data = response.data;
  console.log(data.operator_insert);
});
```

### Using `CreateOperator`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createOperatorRef, CreateOperatorVariables } from '@dataconnect/generated';

// The `CreateOperator` mutation requires an argument of type `CreateOperatorVariables`:
const createOperatorVars: CreateOperatorVariables = {
  operatorId: ..., 
  name: ..., 
  licenseNumber: ..., 
  licenseExpiry: ..., 
  phoneNumber: ..., // optional
  avatarUrl: ..., // optional
  licenseDocumentUrl: ..., // optional
};

// Call the `createOperatorRef()` function to get a reference to the mutation.
const ref = createOperatorRef(createOperatorVars);
// Variables can be defined inline as well.
const ref = createOperatorRef({ operatorId: ..., name: ..., licenseNumber: ..., licenseExpiry: ..., phoneNumber: ..., avatarUrl: ..., licenseDocumentUrl: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createOperatorRef(dataConnect, createOperatorVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.operator_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.operator_insert);
});
```

## UpdateOperator
You can execute the `UpdateOperator` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect/index.d.ts](./index.d.ts):
```typescript
updateOperator(vars: UpdateOperatorVariables): MutationPromise<UpdateOperatorData, UpdateOperatorVariables>;

interface UpdateOperatorRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateOperatorVariables): MutationRef<UpdateOperatorData, UpdateOperatorVariables>;
}
export const updateOperatorRef: UpdateOperatorRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
updateOperator(dc: DataConnect, vars: UpdateOperatorVariables): MutationPromise<UpdateOperatorData, UpdateOperatorVariables>;

interface UpdateOperatorRef {
  ...
  (dc: DataConnect, vars: UpdateOperatorVariables): MutationRef<UpdateOperatorData, UpdateOperatorVariables>;
}
export const updateOperatorRef: UpdateOperatorRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the updateOperatorRef:
```typescript
const name = updateOperatorRef.operationName;
console.log(name);
```

### Variables
The `UpdateOperator` mutation requires an argument of type `UpdateOperatorVariables`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface UpdateOperatorVariables {
  id: UUIDString;
  name?: string | null;
  phoneNumber?: string | null;
  licenseNumber?: string | null;
  licenseExpiry?: DateString | null;
}
```
### Return Type
Recall that executing the `UpdateOperator` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `UpdateOperatorData`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface UpdateOperatorData {
  operator_update?: Operator_Key | null;
}
```
### Using `UpdateOperator`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, updateOperator, UpdateOperatorVariables } from '@dataconnect/generated';

// The `UpdateOperator` mutation requires an argument of type `UpdateOperatorVariables`:
const updateOperatorVars: UpdateOperatorVariables = {
  id: ..., 
  name: ..., // optional
  phoneNumber: ..., // optional
  licenseNumber: ..., // optional
  licenseExpiry: ..., // optional
};

// Call the `updateOperator()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await updateOperator(updateOperatorVars);
// Variables can be defined inline as well.
const { data } = await updateOperator({ id: ..., name: ..., phoneNumber: ..., licenseNumber: ..., licenseExpiry: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await updateOperator(dataConnect, updateOperatorVars);

console.log(data.operator_update);

// Or, you can use the `Promise` API.
updateOperator(updateOperatorVars).then((response) => {
  const data = response.data;
  console.log(data.operator_update);
});
```

### Using `UpdateOperator`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, updateOperatorRef, UpdateOperatorVariables } from '@dataconnect/generated';

// The `UpdateOperator` mutation requires an argument of type `UpdateOperatorVariables`:
const updateOperatorVars: UpdateOperatorVariables = {
  id: ..., 
  name: ..., // optional
  phoneNumber: ..., // optional
  licenseNumber: ..., // optional
  licenseExpiry: ..., // optional
};

// Call the `updateOperatorRef()` function to get a reference to the mutation.
const ref = updateOperatorRef(updateOperatorVars);
// Variables can be defined inline as well.
const ref = updateOperatorRef({ id: ..., name: ..., phoneNumber: ..., licenseNumber: ..., licenseExpiry: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = updateOperatorRef(dataConnect, updateOperatorVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.operator_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.operator_update);
});
```

## UpdateOperatorAvatar
You can execute the `UpdateOperatorAvatar` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect/index.d.ts](./index.d.ts):
```typescript
updateOperatorAvatar(vars: UpdateOperatorAvatarVariables): MutationPromise<UpdateOperatorAvatarData, UpdateOperatorAvatarVariables>;

interface UpdateOperatorAvatarRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateOperatorAvatarVariables): MutationRef<UpdateOperatorAvatarData, UpdateOperatorAvatarVariables>;
}
export const updateOperatorAvatarRef: UpdateOperatorAvatarRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
updateOperatorAvatar(dc: DataConnect, vars: UpdateOperatorAvatarVariables): MutationPromise<UpdateOperatorAvatarData, UpdateOperatorAvatarVariables>;

interface UpdateOperatorAvatarRef {
  ...
  (dc: DataConnect, vars: UpdateOperatorAvatarVariables): MutationRef<UpdateOperatorAvatarData, UpdateOperatorAvatarVariables>;
}
export const updateOperatorAvatarRef: UpdateOperatorAvatarRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the updateOperatorAvatarRef:
```typescript
const name = updateOperatorAvatarRef.operationName;
console.log(name);
```

### Variables
The `UpdateOperatorAvatar` mutation requires an argument of type `UpdateOperatorAvatarVariables`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface UpdateOperatorAvatarVariables {
  id: UUIDString;
  avatarUrl: string;
}
```
### Return Type
Recall that executing the `UpdateOperatorAvatar` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `UpdateOperatorAvatarData`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface UpdateOperatorAvatarData {
  operator_update?: Operator_Key | null;
}
```
### Using `UpdateOperatorAvatar`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, updateOperatorAvatar, UpdateOperatorAvatarVariables } from '@dataconnect/generated';

// The `UpdateOperatorAvatar` mutation requires an argument of type `UpdateOperatorAvatarVariables`:
const updateOperatorAvatarVars: UpdateOperatorAvatarVariables = {
  id: ..., 
  avatarUrl: ..., 
};

// Call the `updateOperatorAvatar()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await updateOperatorAvatar(updateOperatorAvatarVars);
// Variables can be defined inline as well.
const { data } = await updateOperatorAvatar({ id: ..., avatarUrl: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await updateOperatorAvatar(dataConnect, updateOperatorAvatarVars);

console.log(data.operator_update);

// Or, you can use the `Promise` API.
updateOperatorAvatar(updateOperatorAvatarVars).then((response) => {
  const data = response.data;
  console.log(data.operator_update);
});
```

### Using `UpdateOperatorAvatar`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, updateOperatorAvatarRef, UpdateOperatorAvatarVariables } from '@dataconnect/generated';

// The `UpdateOperatorAvatar` mutation requires an argument of type `UpdateOperatorAvatarVariables`:
const updateOperatorAvatarVars: UpdateOperatorAvatarVariables = {
  id: ..., 
  avatarUrl: ..., 
};

// Call the `updateOperatorAvatarRef()` function to get a reference to the mutation.
const ref = updateOperatorAvatarRef(updateOperatorAvatarVars);
// Variables can be defined inline as well.
const ref = updateOperatorAvatarRef({ id: ..., avatarUrl: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = updateOperatorAvatarRef(dataConnect, updateOperatorAvatarVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.operator_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.operator_update);
});
```

## UpdateOperatorLicenseDocument
You can execute the `UpdateOperatorLicenseDocument` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect/index.d.ts](./index.d.ts):
```typescript
updateOperatorLicenseDocument(vars: UpdateOperatorLicenseDocumentVariables): MutationPromise<UpdateOperatorLicenseDocumentData, UpdateOperatorLicenseDocumentVariables>;

interface UpdateOperatorLicenseDocumentRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateOperatorLicenseDocumentVariables): MutationRef<UpdateOperatorLicenseDocumentData, UpdateOperatorLicenseDocumentVariables>;
}
export const updateOperatorLicenseDocumentRef: UpdateOperatorLicenseDocumentRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
updateOperatorLicenseDocument(dc: DataConnect, vars: UpdateOperatorLicenseDocumentVariables): MutationPromise<UpdateOperatorLicenseDocumentData, UpdateOperatorLicenseDocumentVariables>;

interface UpdateOperatorLicenseDocumentRef {
  ...
  (dc: DataConnect, vars: UpdateOperatorLicenseDocumentVariables): MutationRef<UpdateOperatorLicenseDocumentData, UpdateOperatorLicenseDocumentVariables>;
}
export const updateOperatorLicenseDocumentRef: UpdateOperatorLicenseDocumentRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the updateOperatorLicenseDocumentRef:
```typescript
const name = updateOperatorLicenseDocumentRef.operationName;
console.log(name);
```

### Variables
The `UpdateOperatorLicenseDocument` mutation requires an argument of type `UpdateOperatorLicenseDocumentVariables`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface UpdateOperatorLicenseDocumentVariables {
  id: UUIDString;
  licenseDocumentUrl: string;
}
```
### Return Type
Recall that executing the `UpdateOperatorLicenseDocument` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `UpdateOperatorLicenseDocumentData`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface UpdateOperatorLicenseDocumentData {
  operator_update?: Operator_Key | null;
}
```
### Using `UpdateOperatorLicenseDocument`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, updateOperatorLicenseDocument, UpdateOperatorLicenseDocumentVariables } from '@dataconnect/generated';

// The `UpdateOperatorLicenseDocument` mutation requires an argument of type `UpdateOperatorLicenseDocumentVariables`:
const updateOperatorLicenseDocumentVars: UpdateOperatorLicenseDocumentVariables = {
  id: ..., 
  licenseDocumentUrl: ..., 
};

// Call the `updateOperatorLicenseDocument()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await updateOperatorLicenseDocument(updateOperatorLicenseDocumentVars);
// Variables can be defined inline as well.
const { data } = await updateOperatorLicenseDocument({ id: ..., licenseDocumentUrl: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await updateOperatorLicenseDocument(dataConnect, updateOperatorLicenseDocumentVars);

console.log(data.operator_update);

// Or, you can use the `Promise` API.
updateOperatorLicenseDocument(updateOperatorLicenseDocumentVars).then((response) => {
  const data = response.data;
  console.log(data.operator_update);
});
```

### Using `UpdateOperatorLicenseDocument`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, updateOperatorLicenseDocumentRef, UpdateOperatorLicenseDocumentVariables } from '@dataconnect/generated';

// The `UpdateOperatorLicenseDocument` mutation requires an argument of type `UpdateOperatorLicenseDocumentVariables`:
const updateOperatorLicenseDocumentVars: UpdateOperatorLicenseDocumentVariables = {
  id: ..., 
  licenseDocumentUrl: ..., 
};

// Call the `updateOperatorLicenseDocumentRef()` function to get a reference to the mutation.
const ref = updateOperatorLicenseDocumentRef(updateOperatorLicenseDocumentVars);
// Variables can be defined inline as well.
const ref = updateOperatorLicenseDocumentRef({ id: ..., licenseDocumentUrl: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = updateOperatorLicenseDocumentRef(dataConnect, updateOperatorLicenseDocumentVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.operator_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.operator_update);
});
```

## RenewOperatorLicense
You can execute the `RenewOperatorLicense` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect/index.d.ts](./index.d.ts):
```typescript
renewOperatorLicense(vars: RenewOperatorLicenseVariables): MutationPromise<RenewOperatorLicenseData, RenewOperatorLicenseVariables>;

interface RenewOperatorLicenseRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: RenewOperatorLicenseVariables): MutationRef<RenewOperatorLicenseData, RenewOperatorLicenseVariables>;
}
export const renewOperatorLicenseRef: RenewOperatorLicenseRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
renewOperatorLicense(dc: DataConnect, vars: RenewOperatorLicenseVariables): MutationPromise<RenewOperatorLicenseData, RenewOperatorLicenseVariables>;

interface RenewOperatorLicenseRef {
  ...
  (dc: DataConnect, vars: RenewOperatorLicenseVariables): MutationRef<RenewOperatorLicenseData, RenewOperatorLicenseVariables>;
}
export const renewOperatorLicenseRef: RenewOperatorLicenseRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the renewOperatorLicenseRef:
```typescript
const name = renewOperatorLicenseRef.operationName;
console.log(name);
```

### Variables
The `RenewOperatorLicense` mutation requires an argument of type `RenewOperatorLicenseVariables`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface RenewOperatorLicenseVariables {
  id: UUIDString;
  licenseNumber: string;
  licenseExpiry: DateString;
  licenseDocumentUrl?: string | null;
}
```
### Return Type
Recall that executing the `RenewOperatorLicense` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `RenewOperatorLicenseData`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface RenewOperatorLicenseData {
  operator_update?: Operator_Key | null;
}
```
### Using `RenewOperatorLicense`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, renewOperatorLicense, RenewOperatorLicenseVariables } from '@dataconnect/generated';

// The `RenewOperatorLicense` mutation requires an argument of type `RenewOperatorLicenseVariables`:
const renewOperatorLicenseVars: RenewOperatorLicenseVariables = {
  id: ..., 
  licenseNumber: ..., 
  licenseExpiry: ..., 
  licenseDocumentUrl: ..., // optional
};

// Call the `renewOperatorLicense()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await renewOperatorLicense(renewOperatorLicenseVars);
// Variables can be defined inline as well.
const { data } = await renewOperatorLicense({ id: ..., licenseNumber: ..., licenseExpiry: ..., licenseDocumentUrl: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await renewOperatorLicense(dataConnect, renewOperatorLicenseVars);

console.log(data.operator_update);

// Or, you can use the `Promise` API.
renewOperatorLicense(renewOperatorLicenseVars).then((response) => {
  const data = response.data;
  console.log(data.operator_update);
});
```

### Using `RenewOperatorLicense`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, renewOperatorLicenseRef, RenewOperatorLicenseVariables } from '@dataconnect/generated';

// The `RenewOperatorLicense` mutation requires an argument of type `RenewOperatorLicenseVariables`:
const renewOperatorLicenseVars: RenewOperatorLicenseVariables = {
  id: ..., 
  licenseNumber: ..., 
  licenseExpiry: ..., 
  licenseDocumentUrl: ..., // optional
};

// Call the `renewOperatorLicenseRef()` function to get a reference to the mutation.
const ref = renewOperatorLicenseRef(renewOperatorLicenseVars);
// Variables can be defined inline as well.
const ref = renewOperatorLicenseRef({ id: ..., licenseNumber: ..., licenseExpiry: ..., licenseDocumentUrl: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = renewOperatorLicenseRef(dataConnect, renewOperatorLicenseVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.operator_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.operator_update);
});
```

## DeactivateOperator
You can execute the `DeactivateOperator` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect/index.d.ts](./index.d.ts):
```typescript
deactivateOperator(vars: DeactivateOperatorVariables): MutationPromise<DeactivateOperatorData, DeactivateOperatorVariables>;

interface DeactivateOperatorRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeactivateOperatorVariables): MutationRef<DeactivateOperatorData, DeactivateOperatorVariables>;
}
export const deactivateOperatorRef: DeactivateOperatorRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
deactivateOperator(dc: DataConnect, vars: DeactivateOperatorVariables): MutationPromise<DeactivateOperatorData, DeactivateOperatorVariables>;

interface DeactivateOperatorRef {
  ...
  (dc: DataConnect, vars: DeactivateOperatorVariables): MutationRef<DeactivateOperatorData, DeactivateOperatorVariables>;
}
export const deactivateOperatorRef: DeactivateOperatorRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the deactivateOperatorRef:
```typescript
const name = deactivateOperatorRef.operationName;
console.log(name);
```

### Variables
The `DeactivateOperator` mutation requires an argument of type `DeactivateOperatorVariables`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface DeactivateOperatorVariables {
  id: UUIDString;
}
```
### Return Type
Recall that executing the `DeactivateOperator` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `DeactivateOperatorData`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface DeactivateOperatorData {
  operator_update?: Operator_Key | null;
}
```
### Using `DeactivateOperator`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, deactivateOperator, DeactivateOperatorVariables } from '@dataconnect/generated';

// The `DeactivateOperator` mutation requires an argument of type `DeactivateOperatorVariables`:
const deactivateOperatorVars: DeactivateOperatorVariables = {
  id: ..., 
};

// Call the `deactivateOperator()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await deactivateOperator(deactivateOperatorVars);
// Variables can be defined inline as well.
const { data } = await deactivateOperator({ id: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await deactivateOperator(dataConnect, deactivateOperatorVars);

console.log(data.operator_update);

// Or, you can use the `Promise` API.
deactivateOperator(deactivateOperatorVars).then((response) => {
  const data = response.data;
  console.log(data.operator_update);
});
```

### Using `DeactivateOperator`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, deactivateOperatorRef, DeactivateOperatorVariables } from '@dataconnect/generated';

// The `DeactivateOperator` mutation requires an argument of type `DeactivateOperatorVariables`:
const deactivateOperatorVars: DeactivateOperatorVariables = {
  id: ..., 
};

// Call the `deactivateOperatorRef()` function to get a reference to the mutation.
const ref = deactivateOperatorRef(deactivateOperatorVars);
// Variables can be defined inline as well.
const ref = deactivateOperatorRef({ id: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = deactivateOperatorRef(dataConnect, deactivateOperatorVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.operator_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.operator_update);
});
```

## ReactivateOperator
You can execute the `ReactivateOperator` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect/index.d.ts](./index.d.ts):
```typescript
reactivateOperator(vars: ReactivateOperatorVariables): MutationPromise<ReactivateOperatorData, ReactivateOperatorVariables>;

interface ReactivateOperatorRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: ReactivateOperatorVariables): MutationRef<ReactivateOperatorData, ReactivateOperatorVariables>;
}
export const reactivateOperatorRef: ReactivateOperatorRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
reactivateOperator(dc: DataConnect, vars: ReactivateOperatorVariables): MutationPromise<ReactivateOperatorData, ReactivateOperatorVariables>;

interface ReactivateOperatorRef {
  ...
  (dc: DataConnect, vars: ReactivateOperatorVariables): MutationRef<ReactivateOperatorData, ReactivateOperatorVariables>;
}
export const reactivateOperatorRef: ReactivateOperatorRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the reactivateOperatorRef:
```typescript
const name = reactivateOperatorRef.operationName;
console.log(name);
```

### Variables
The `ReactivateOperator` mutation requires an argument of type `ReactivateOperatorVariables`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface ReactivateOperatorVariables {
  id: UUIDString;
}
```
### Return Type
Recall that executing the `ReactivateOperator` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `ReactivateOperatorData`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface ReactivateOperatorData {
  operator_update?: Operator_Key | null;
}
```
### Using `ReactivateOperator`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, reactivateOperator, ReactivateOperatorVariables } from '@dataconnect/generated';

// The `ReactivateOperator` mutation requires an argument of type `ReactivateOperatorVariables`:
const reactivateOperatorVars: ReactivateOperatorVariables = {
  id: ..., 
};

// Call the `reactivateOperator()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await reactivateOperator(reactivateOperatorVars);
// Variables can be defined inline as well.
const { data } = await reactivateOperator({ id: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await reactivateOperator(dataConnect, reactivateOperatorVars);

console.log(data.operator_update);

// Or, you can use the `Promise` API.
reactivateOperator(reactivateOperatorVars).then((response) => {
  const data = response.data;
  console.log(data.operator_update);
});
```

### Using `ReactivateOperator`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, reactivateOperatorRef, ReactivateOperatorVariables } from '@dataconnect/generated';

// The `ReactivateOperator` mutation requires an argument of type `ReactivateOperatorVariables`:
const reactivateOperatorVars: ReactivateOperatorVariables = {
  id: ..., 
};

// Call the `reactivateOperatorRef()` function to get a reference to the mutation.
const ref = reactivateOperatorRef(reactivateOperatorVars);
// Variables can be defined inline as well.
const ref = reactivateOperatorRef({ id: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = reactivateOperatorRef(dataConnect, reactivateOperatorVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.operator_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.operator_update);
});
```

## DeleteOperator
You can execute the `DeleteOperator` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect/index.d.ts](./index.d.ts):
```typescript
deleteOperator(vars: DeleteOperatorVariables): MutationPromise<DeleteOperatorData, DeleteOperatorVariables>;

interface DeleteOperatorRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteOperatorVariables): MutationRef<DeleteOperatorData, DeleteOperatorVariables>;
}
export const deleteOperatorRef: DeleteOperatorRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
deleteOperator(dc: DataConnect, vars: DeleteOperatorVariables): MutationPromise<DeleteOperatorData, DeleteOperatorVariables>;

interface DeleteOperatorRef {
  ...
  (dc: DataConnect, vars: DeleteOperatorVariables): MutationRef<DeleteOperatorData, DeleteOperatorVariables>;
}
export const deleteOperatorRef: DeleteOperatorRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the deleteOperatorRef:
```typescript
const name = deleteOperatorRef.operationName;
console.log(name);
```

### Variables
The `DeleteOperator` mutation requires an argument of type `DeleteOperatorVariables`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface DeleteOperatorVariables {
  id: UUIDString;
}
```
### Return Type
Recall that executing the `DeleteOperator` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `DeleteOperatorData`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface DeleteOperatorData {
  operator_delete?: Operator_Key | null;
}
```
### Using `DeleteOperator`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, deleteOperator, DeleteOperatorVariables } from '@dataconnect/generated';

// The `DeleteOperator` mutation requires an argument of type `DeleteOperatorVariables`:
const deleteOperatorVars: DeleteOperatorVariables = {
  id: ..., 
};

// Call the `deleteOperator()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await deleteOperator(deleteOperatorVars);
// Variables can be defined inline as well.
const { data } = await deleteOperator({ id: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await deleteOperator(dataConnect, deleteOperatorVars);

console.log(data.operator_delete);

// Or, you can use the `Promise` API.
deleteOperator(deleteOperatorVars).then((response) => {
  const data = response.data;
  console.log(data.operator_delete);
});
```

### Using `DeleteOperator`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, deleteOperatorRef, DeleteOperatorVariables } from '@dataconnect/generated';

// The `DeleteOperator` mutation requires an argument of type `DeleteOperatorVariables`:
const deleteOperatorVars: DeleteOperatorVariables = {
  id: ..., 
};

// Call the `deleteOperatorRef()` function to get a reference to the mutation.
const ref = deleteOperatorRef(deleteOperatorVars);
// Variables can be defined inline as well.
const ref = deleteOperatorRef({ id: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = deleteOperatorRef(dataConnect, deleteOperatorVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.operator_delete);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.operator_delete);
});
```

## CreateAssignment
You can execute the `CreateAssignment` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect/index.d.ts](./index.d.ts):
```typescript
createAssignment(vars: CreateAssignmentVariables): MutationPromise<CreateAssignmentData, CreateAssignmentVariables>;

interface CreateAssignmentRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateAssignmentVariables): MutationRef<CreateAssignmentData, CreateAssignmentVariables>;
}
export const createAssignmentRef: CreateAssignmentRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createAssignment(dc: DataConnect, vars: CreateAssignmentVariables): MutationPromise<CreateAssignmentData, CreateAssignmentVariables>;

interface CreateAssignmentRef {
  ...
  (dc: DataConnect, vars: CreateAssignmentVariables): MutationRef<CreateAssignmentData, CreateAssignmentVariables>;
}
export const createAssignmentRef: CreateAssignmentRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createAssignmentRef:
```typescript
const name = createAssignmentRef.operationName;
console.log(name);
```

### Variables
The `CreateAssignment` mutation requires an argument of type `CreateAssignmentVariables`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface CreateAssignmentVariables {
  operatorId: UUIDString;
  rickshawPlateNumber: string;
  startDate: DateString;
}
```
### Return Type
Recall that executing the `CreateAssignment` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreateAssignmentData`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreateAssignmentData {
  assignment_insert: Assignment_Key;
}
```
### Using `CreateAssignment`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createAssignment, CreateAssignmentVariables } from '@dataconnect/generated';

// The `CreateAssignment` mutation requires an argument of type `CreateAssignmentVariables`:
const createAssignmentVars: CreateAssignmentVariables = {
  operatorId: ..., 
  rickshawPlateNumber: ..., 
  startDate: ..., 
};

// Call the `createAssignment()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createAssignment(createAssignmentVars);
// Variables can be defined inline as well.
const { data } = await createAssignment({ operatorId: ..., rickshawPlateNumber: ..., startDate: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createAssignment(dataConnect, createAssignmentVars);

console.log(data.assignment_insert);

// Or, you can use the `Promise` API.
createAssignment(createAssignmentVars).then((response) => {
  const data = response.data;
  console.log(data.assignment_insert);
});
```

### Using `CreateAssignment`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createAssignmentRef, CreateAssignmentVariables } from '@dataconnect/generated';

// The `CreateAssignment` mutation requires an argument of type `CreateAssignmentVariables`:
const createAssignmentVars: CreateAssignmentVariables = {
  operatorId: ..., 
  rickshawPlateNumber: ..., 
  startDate: ..., 
};

// Call the `createAssignmentRef()` function to get a reference to the mutation.
const ref = createAssignmentRef(createAssignmentVars);
// Variables can be defined inline as well.
const ref = createAssignmentRef({ operatorId: ..., rickshawPlateNumber: ..., startDate: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createAssignmentRef(dataConnect, createAssignmentVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.assignment_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.assignment_insert);
});
```

## EndAssignment
You can execute the `EndAssignment` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect/index.d.ts](./index.d.ts):
```typescript
endAssignment(vars: EndAssignmentVariables): MutationPromise<EndAssignmentData, EndAssignmentVariables>;

interface EndAssignmentRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: EndAssignmentVariables): MutationRef<EndAssignmentData, EndAssignmentVariables>;
}
export const endAssignmentRef: EndAssignmentRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
endAssignment(dc: DataConnect, vars: EndAssignmentVariables): MutationPromise<EndAssignmentData, EndAssignmentVariables>;

interface EndAssignmentRef {
  ...
  (dc: DataConnect, vars: EndAssignmentVariables): MutationRef<EndAssignmentData, EndAssignmentVariables>;
}
export const endAssignmentRef: EndAssignmentRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the endAssignmentRef:
```typescript
const name = endAssignmentRef.operationName;
console.log(name);
```

### Variables
The `EndAssignment` mutation requires an argument of type `EndAssignmentVariables`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface EndAssignmentVariables {
  id: UUIDString;
  endDate: DateString;
}
```
### Return Type
Recall that executing the `EndAssignment` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `EndAssignmentData`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface EndAssignmentData {
  assignment_update?: Assignment_Key | null;
}
```
### Using `EndAssignment`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, endAssignment, EndAssignmentVariables } from '@dataconnect/generated';

// The `EndAssignment` mutation requires an argument of type `EndAssignmentVariables`:
const endAssignmentVars: EndAssignmentVariables = {
  id: ..., 
  endDate: ..., 
};

// Call the `endAssignment()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await endAssignment(endAssignmentVars);
// Variables can be defined inline as well.
const { data } = await endAssignment({ id: ..., endDate: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await endAssignment(dataConnect, endAssignmentVars);

console.log(data.assignment_update);

// Or, you can use the `Promise` API.
endAssignment(endAssignmentVars).then((response) => {
  const data = response.data;
  console.log(data.assignment_update);
});
```

### Using `EndAssignment`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, endAssignmentRef, EndAssignmentVariables } from '@dataconnect/generated';

// The `EndAssignment` mutation requires an argument of type `EndAssignmentVariables`:
const endAssignmentVars: EndAssignmentVariables = {
  id: ..., 
  endDate: ..., 
};

// Call the `endAssignmentRef()` function to get a reference to the mutation.
const ref = endAssignmentRef(endAssignmentVars);
// Variables can be defined inline as well.
const ref = endAssignmentRef({ id: ..., endDate: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = endAssignmentRef(dataConnect, endAssignmentVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.assignment_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.assignment_update);
});
```

## UpdateAssignmentStartDate
You can execute the `UpdateAssignmentStartDate` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect/index.d.ts](./index.d.ts):
```typescript
updateAssignmentStartDate(vars: UpdateAssignmentStartDateVariables): MutationPromise<UpdateAssignmentStartDateData, UpdateAssignmentStartDateVariables>;

interface UpdateAssignmentStartDateRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateAssignmentStartDateVariables): MutationRef<UpdateAssignmentStartDateData, UpdateAssignmentStartDateVariables>;
}
export const updateAssignmentStartDateRef: UpdateAssignmentStartDateRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
updateAssignmentStartDate(dc: DataConnect, vars: UpdateAssignmentStartDateVariables): MutationPromise<UpdateAssignmentStartDateData, UpdateAssignmentStartDateVariables>;

interface UpdateAssignmentStartDateRef {
  ...
  (dc: DataConnect, vars: UpdateAssignmentStartDateVariables): MutationRef<UpdateAssignmentStartDateData, UpdateAssignmentStartDateVariables>;
}
export const updateAssignmentStartDateRef: UpdateAssignmentStartDateRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the updateAssignmentStartDateRef:
```typescript
const name = updateAssignmentStartDateRef.operationName;
console.log(name);
```

### Variables
The `UpdateAssignmentStartDate` mutation requires an argument of type `UpdateAssignmentStartDateVariables`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface UpdateAssignmentStartDateVariables {
  id: UUIDString;
  startDate: DateString;
}
```
### Return Type
Recall that executing the `UpdateAssignmentStartDate` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `UpdateAssignmentStartDateData`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface UpdateAssignmentStartDateData {
  assignment_update?: Assignment_Key | null;
}
```
### Using `UpdateAssignmentStartDate`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, updateAssignmentStartDate, UpdateAssignmentStartDateVariables } from '@dataconnect/generated';

// The `UpdateAssignmentStartDate` mutation requires an argument of type `UpdateAssignmentStartDateVariables`:
const updateAssignmentStartDateVars: UpdateAssignmentStartDateVariables = {
  id: ..., 
  startDate: ..., 
};

// Call the `updateAssignmentStartDate()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await updateAssignmentStartDate(updateAssignmentStartDateVars);
// Variables can be defined inline as well.
const { data } = await updateAssignmentStartDate({ id: ..., startDate: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await updateAssignmentStartDate(dataConnect, updateAssignmentStartDateVars);

console.log(data.assignment_update);

// Or, you can use the `Promise` API.
updateAssignmentStartDate(updateAssignmentStartDateVars).then((response) => {
  const data = response.data;
  console.log(data.assignment_update);
});
```

### Using `UpdateAssignmentStartDate`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, updateAssignmentStartDateRef, UpdateAssignmentStartDateVariables } from '@dataconnect/generated';

// The `UpdateAssignmentStartDate` mutation requires an argument of type `UpdateAssignmentStartDateVariables`:
const updateAssignmentStartDateVars: UpdateAssignmentStartDateVariables = {
  id: ..., 
  startDate: ..., 
};

// Call the `updateAssignmentStartDateRef()` function to get a reference to the mutation.
const ref = updateAssignmentStartDateRef(updateAssignmentStartDateVars);
// Variables can be defined inline as well.
const ref = updateAssignmentStartDateRef({ id: ..., startDate: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = updateAssignmentStartDateRef(dataConnect, updateAssignmentStartDateVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.assignment_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.assignment_update);
});
```

## DeleteAssignment
You can execute the `DeleteAssignment` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect/index.d.ts](./index.d.ts):
```typescript
deleteAssignment(vars: DeleteAssignmentVariables): MutationPromise<DeleteAssignmentData, DeleteAssignmentVariables>;

interface DeleteAssignmentRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteAssignmentVariables): MutationRef<DeleteAssignmentData, DeleteAssignmentVariables>;
}
export const deleteAssignmentRef: DeleteAssignmentRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
deleteAssignment(dc: DataConnect, vars: DeleteAssignmentVariables): MutationPromise<DeleteAssignmentData, DeleteAssignmentVariables>;

interface DeleteAssignmentRef {
  ...
  (dc: DataConnect, vars: DeleteAssignmentVariables): MutationRef<DeleteAssignmentData, DeleteAssignmentVariables>;
}
export const deleteAssignmentRef: DeleteAssignmentRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the deleteAssignmentRef:
```typescript
const name = deleteAssignmentRef.operationName;
console.log(name);
```

### Variables
The `DeleteAssignment` mutation requires an argument of type `DeleteAssignmentVariables`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface DeleteAssignmentVariables {
  id: UUIDString;
}
```
### Return Type
Recall that executing the `DeleteAssignment` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `DeleteAssignmentData`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface DeleteAssignmentData {
  assignment_delete?: Assignment_Key | null;
}
```
### Using `DeleteAssignment`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, deleteAssignment, DeleteAssignmentVariables } from '@dataconnect/generated';

// The `DeleteAssignment` mutation requires an argument of type `DeleteAssignmentVariables`:
const deleteAssignmentVars: DeleteAssignmentVariables = {
  id: ..., 
};

// Call the `deleteAssignment()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await deleteAssignment(deleteAssignmentVars);
// Variables can be defined inline as well.
const { data } = await deleteAssignment({ id: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await deleteAssignment(dataConnect, deleteAssignmentVars);

console.log(data.assignment_delete);

// Or, you can use the `Promise` API.
deleteAssignment(deleteAssignmentVars).then((response) => {
  const data = response.data;
  console.log(data.assignment_delete);
});
```

### Using `DeleteAssignment`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, deleteAssignmentRef, DeleteAssignmentVariables } from '@dataconnect/generated';

// The `DeleteAssignment` mutation requires an argument of type `DeleteAssignmentVariables`:
const deleteAssignmentVars: DeleteAssignmentVariables = {
  id: ..., 
};

// Call the `deleteAssignmentRef()` function to get a reference to the mutation.
const ref = deleteAssignmentRef(deleteAssignmentVars);
// Variables can be defined inline as well.
const ref = deleteAssignmentRef({ id: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = deleteAssignmentRef(dataConnect, deleteAssignmentVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.assignment_delete);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.assignment_delete);
});
```

## CreateRemittance
You can execute the `CreateRemittance` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect/index.d.ts](./index.d.ts):
```typescript
createRemittance(vars: CreateRemittanceVariables): MutationPromise<CreateRemittanceData, CreateRemittanceVariables>;

interface CreateRemittanceRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateRemittanceVariables): MutationRef<CreateRemittanceData, CreateRemittanceVariables>;
}
export const createRemittanceRef: CreateRemittanceRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createRemittance(dc: DataConnect, vars: CreateRemittanceVariables): MutationPromise<CreateRemittanceData, CreateRemittanceVariables>;

interface CreateRemittanceRef {
  ...
  (dc: DataConnect, vars: CreateRemittanceVariables): MutationRef<CreateRemittanceData, CreateRemittanceVariables>;
}
export const createRemittanceRef: CreateRemittanceRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createRemittanceRef:
```typescript
const name = createRemittanceRef.operationName;
console.log(name);
```

### Variables
The `CreateRemittance` mutation requires an argument of type `CreateRemittanceVariables`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface CreateRemittanceVariables {
  rickshawPlateNumber: string;
  expectedAmount: number;
  amountPaid: number;
  paymentDate: DateString;
  mpesaTransactionId?: string | null;
  mpesaConfirmationCode?: string | null;
  senderPhoneNumber?: string | null;
}
```
### Return Type
Recall that executing the `CreateRemittance` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreateRemittanceData`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreateRemittanceData {
  remittance_insert: Remittance_Key;
}
```
### Using `CreateRemittance`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createRemittance, CreateRemittanceVariables } from '@dataconnect/generated';

// The `CreateRemittance` mutation requires an argument of type `CreateRemittanceVariables`:
const createRemittanceVars: CreateRemittanceVariables = {
  rickshawPlateNumber: ..., 
  expectedAmount: ..., 
  amountPaid: ..., 
  paymentDate: ..., 
  mpesaTransactionId: ..., // optional
  mpesaConfirmationCode: ..., // optional
  senderPhoneNumber: ..., // optional
};

// Call the `createRemittance()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createRemittance(createRemittanceVars);
// Variables can be defined inline as well.
const { data } = await createRemittance({ rickshawPlateNumber: ..., expectedAmount: ..., amountPaid: ..., paymentDate: ..., mpesaTransactionId: ..., mpesaConfirmationCode: ..., senderPhoneNumber: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createRemittance(dataConnect, createRemittanceVars);

console.log(data.remittance_insert);

// Or, you can use the `Promise` API.
createRemittance(createRemittanceVars).then((response) => {
  const data = response.data;
  console.log(data.remittance_insert);
});
```

### Using `CreateRemittance`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createRemittanceRef, CreateRemittanceVariables } from '@dataconnect/generated';

// The `CreateRemittance` mutation requires an argument of type `CreateRemittanceVariables`:
const createRemittanceVars: CreateRemittanceVariables = {
  rickshawPlateNumber: ..., 
  expectedAmount: ..., 
  amountPaid: ..., 
  paymentDate: ..., 
  mpesaTransactionId: ..., // optional
  mpesaConfirmationCode: ..., // optional
  senderPhoneNumber: ..., // optional
};

// Call the `createRemittanceRef()` function to get a reference to the mutation.
const ref = createRemittanceRef(createRemittanceVars);
// Variables can be defined inline as well.
const ref = createRemittanceRef({ rickshawPlateNumber: ..., expectedAmount: ..., amountPaid: ..., paymentDate: ..., mpesaTransactionId: ..., mpesaConfirmationCode: ..., senderPhoneNumber: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createRemittanceRef(dataConnect, createRemittanceVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.remittance_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.remittance_insert);
});
```

## UpdateRemittance
You can execute the `UpdateRemittance` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect/index.d.ts](./index.d.ts):
```typescript
updateRemittance(vars: UpdateRemittanceVariables): MutationPromise<UpdateRemittanceData, UpdateRemittanceVariables>;

interface UpdateRemittanceRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateRemittanceVariables): MutationRef<UpdateRemittanceData, UpdateRemittanceVariables>;
}
export const updateRemittanceRef: UpdateRemittanceRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
updateRemittance(dc: DataConnect, vars: UpdateRemittanceVariables): MutationPromise<UpdateRemittanceData, UpdateRemittanceVariables>;

interface UpdateRemittanceRef {
  ...
  (dc: DataConnect, vars: UpdateRemittanceVariables): MutationRef<UpdateRemittanceData, UpdateRemittanceVariables>;
}
export const updateRemittanceRef: UpdateRemittanceRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the updateRemittanceRef:
```typescript
const name = updateRemittanceRef.operationName;
console.log(name);
```

### Variables
The `UpdateRemittance` mutation requires an argument of type `UpdateRemittanceVariables`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface UpdateRemittanceVariables {
  id: UUIDString;
  amountPaid?: number | null;
  expectedAmount?: number | null;
  mpesaTransactionId?: string | null;
  mpesaConfirmationCode?: string | null;
  senderPhoneNumber?: string | null;
  paymentDate?: DateString | null;
}
```
### Return Type
Recall that executing the `UpdateRemittance` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `UpdateRemittanceData`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface UpdateRemittanceData {
  remittance_update?: Remittance_Key | null;
}
```
### Using `UpdateRemittance`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, updateRemittance, UpdateRemittanceVariables } from '@dataconnect/generated';

// The `UpdateRemittance` mutation requires an argument of type `UpdateRemittanceVariables`:
const updateRemittanceVars: UpdateRemittanceVariables = {
  id: ..., 
  amountPaid: ..., // optional
  expectedAmount: ..., // optional
  mpesaTransactionId: ..., // optional
  mpesaConfirmationCode: ..., // optional
  senderPhoneNumber: ..., // optional
  paymentDate: ..., // optional
};

// Call the `updateRemittance()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await updateRemittance(updateRemittanceVars);
// Variables can be defined inline as well.
const { data } = await updateRemittance({ id: ..., amountPaid: ..., expectedAmount: ..., mpesaTransactionId: ..., mpesaConfirmationCode: ..., senderPhoneNumber: ..., paymentDate: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await updateRemittance(dataConnect, updateRemittanceVars);

console.log(data.remittance_update);

// Or, you can use the `Promise` API.
updateRemittance(updateRemittanceVars).then((response) => {
  const data = response.data;
  console.log(data.remittance_update);
});
```

### Using `UpdateRemittance`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, updateRemittanceRef, UpdateRemittanceVariables } from '@dataconnect/generated';

// The `UpdateRemittance` mutation requires an argument of type `UpdateRemittanceVariables`:
const updateRemittanceVars: UpdateRemittanceVariables = {
  id: ..., 
  amountPaid: ..., // optional
  expectedAmount: ..., // optional
  mpesaTransactionId: ..., // optional
  mpesaConfirmationCode: ..., // optional
  senderPhoneNumber: ..., // optional
  paymentDate: ..., // optional
};

// Call the `updateRemittanceRef()` function to get a reference to the mutation.
const ref = updateRemittanceRef(updateRemittanceVars);
// Variables can be defined inline as well.
const ref = updateRemittanceRef({ id: ..., amountPaid: ..., expectedAmount: ..., mpesaTransactionId: ..., mpesaConfirmationCode: ..., senderPhoneNumber: ..., paymentDate: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = updateRemittanceRef(dataConnect, updateRemittanceVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.remittance_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.remittance_update);
});
```

## DeleteRemittance
You can execute the `DeleteRemittance` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect/index.d.ts](./index.d.ts):
```typescript
deleteRemittance(vars: DeleteRemittanceVariables): MutationPromise<DeleteRemittanceData, DeleteRemittanceVariables>;

interface DeleteRemittanceRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteRemittanceVariables): MutationRef<DeleteRemittanceData, DeleteRemittanceVariables>;
}
export const deleteRemittanceRef: DeleteRemittanceRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
deleteRemittance(dc: DataConnect, vars: DeleteRemittanceVariables): MutationPromise<DeleteRemittanceData, DeleteRemittanceVariables>;

interface DeleteRemittanceRef {
  ...
  (dc: DataConnect, vars: DeleteRemittanceVariables): MutationRef<DeleteRemittanceData, DeleteRemittanceVariables>;
}
export const deleteRemittanceRef: DeleteRemittanceRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the deleteRemittanceRef:
```typescript
const name = deleteRemittanceRef.operationName;
console.log(name);
```

### Variables
The `DeleteRemittance` mutation requires an argument of type `DeleteRemittanceVariables`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface DeleteRemittanceVariables {
  id: UUIDString;
}
```
### Return Type
Recall that executing the `DeleteRemittance` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `DeleteRemittanceData`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface DeleteRemittanceData {
  remittance_delete?: Remittance_Key | null;
}
```
### Using `DeleteRemittance`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, deleteRemittance, DeleteRemittanceVariables } from '@dataconnect/generated';

// The `DeleteRemittance` mutation requires an argument of type `DeleteRemittanceVariables`:
const deleteRemittanceVars: DeleteRemittanceVariables = {
  id: ..., 
};

// Call the `deleteRemittance()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await deleteRemittance(deleteRemittanceVars);
// Variables can be defined inline as well.
const { data } = await deleteRemittance({ id: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await deleteRemittance(dataConnect, deleteRemittanceVars);

console.log(data.remittance_delete);

// Or, you can use the `Promise` API.
deleteRemittance(deleteRemittanceVars).then((response) => {
  const data = response.data;
  console.log(data.remittance_delete);
});
```

### Using `DeleteRemittance`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, deleteRemittanceRef, DeleteRemittanceVariables } from '@dataconnect/generated';

// The `DeleteRemittance` mutation requires an argument of type `DeleteRemittanceVariables`:
const deleteRemittanceVars: DeleteRemittanceVariables = {
  id: ..., 
};

// Call the `deleteRemittanceRef()` function to get a reference to the mutation.
const ref = deleteRemittanceRef(deleteRemittanceVars);
// Variables can be defined inline as well.
const ref = deleteRemittanceRef({ id: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = deleteRemittanceRef(dataConnect, deleteRemittanceVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.remittance_delete);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.remittance_delete);
});
```

## CreateRemittanceSchedule
You can execute the `CreateRemittanceSchedule` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect/index.d.ts](./index.d.ts):
```typescript
createRemittanceSchedule(vars: CreateRemittanceScheduleVariables): MutationPromise<CreateRemittanceScheduleData, CreateRemittanceScheduleVariables>;

interface CreateRemittanceScheduleRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateRemittanceScheduleVariables): MutationRef<CreateRemittanceScheduleData, CreateRemittanceScheduleVariables>;
}
export const createRemittanceScheduleRef: CreateRemittanceScheduleRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createRemittanceSchedule(dc: DataConnect, vars: CreateRemittanceScheduleVariables): MutationPromise<CreateRemittanceScheduleData, CreateRemittanceScheduleVariables>;

interface CreateRemittanceScheduleRef {
  ...
  (dc: DataConnect, vars: CreateRemittanceScheduleVariables): MutationRef<CreateRemittanceScheduleData, CreateRemittanceScheduleVariables>;
}
export const createRemittanceScheduleRef: CreateRemittanceScheduleRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createRemittanceScheduleRef:
```typescript
const name = createRemittanceScheduleRef.operationName;
console.log(name);
```

### Variables
The `CreateRemittanceSchedule` mutation requires an argument of type `CreateRemittanceScheduleVariables`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface CreateRemittanceScheduleVariables {
  dayType: string;
  specificDate?: DateString | null;
  expectedAmount: number;
  note?: string | null;
  effectiveFrom: DateString;
  effectiveTo?: DateString | null;
}
```
### Return Type
Recall that executing the `CreateRemittanceSchedule` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreateRemittanceScheduleData`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreateRemittanceScheduleData {
  remittanceSchedule_insert: RemittanceSchedule_Key;
}
```
### Using `CreateRemittanceSchedule`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createRemittanceSchedule, CreateRemittanceScheduleVariables } from '@dataconnect/generated';

// The `CreateRemittanceSchedule` mutation requires an argument of type `CreateRemittanceScheduleVariables`:
const createRemittanceScheduleVars: CreateRemittanceScheduleVariables = {
  dayType: ..., 
  specificDate: ..., // optional
  expectedAmount: ..., 
  note: ..., // optional
  effectiveFrom: ..., 
  effectiveTo: ..., // optional
};

// Call the `createRemittanceSchedule()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createRemittanceSchedule(createRemittanceScheduleVars);
// Variables can be defined inline as well.
const { data } = await createRemittanceSchedule({ dayType: ..., specificDate: ..., expectedAmount: ..., note: ..., effectiveFrom: ..., effectiveTo: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createRemittanceSchedule(dataConnect, createRemittanceScheduleVars);

console.log(data.remittanceSchedule_insert);

// Or, you can use the `Promise` API.
createRemittanceSchedule(createRemittanceScheduleVars).then((response) => {
  const data = response.data;
  console.log(data.remittanceSchedule_insert);
});
```

### Using `CreateRemittanceSchedule`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createRemittanceScheduleRef, CreateRemittanceScheduleVariables } from '@dataconnect/generated';

// The `CreateRemittanceSchedule` mutation requires an argument of type `CreateRemittanceScheduleVariables`:
const createRemittanceScheduleVars: CreateRemittanceScheduleVariables = {
  dayType: ..., 
  specificDate: ..., // optional
  expectedAmount: ..., 
  note: ..., // optional
  effectiveFrom: ..., 
  effectiveTo: ..., // optional
};

// Call the `createRemittanceScheduleRef()` function to get a reference to the mutation.
const ref = createRemittanceScheduleRef(createRemittanceScheduleVars);
// Variables can be defined inline as well.
const ref = createRemittanceScheduleRef({ dayType: ..., specificDate: ..., expectedAmount: ..., note: ..., effectiveFrom: ..., effectiveTo: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createRemittanceScheduleRef(dataConnect, createRemittanceScheduleVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.remittanceSchedule_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.remittanceSchedule_insert);
});
```

## UpdateRemittanceSchedule
You can execute the `UpdateRemittanceSchedule` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect/index.d.ts](./index.d.ts):
```typescript
updateRemittanceSchedule(vars: UpdateRemittanceScheduleVariables): MutationPromise<UpdateRemittanceScheduleData, UpdateRemittanceScheduleVariables>;

interface UpdateRemittanceScheduleRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateRemittanceScheduleVariables): MutationRef<UpdateRemittanceScheduleData, UpdateRemittanceScheduleVariables>;
}
export const updateRemittanceScheduleRef: UpdateRemittanceScheduleRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
updateRemittanceSchedule(dc: DataConnect, vars: UpdateRemittanceScheduleVariables): MutationPromise<UpdateRemittanceScheduleData, UpdateRemittanceScheduleVariables>;

interface UpdateRemittanceScheduleRef {
  ...
  (dc: DataConnect, vars: UpdateRemittanceScheduleVariables): MutationRef<UpdateRemittanceScheduleData, UpdateRemittanceScheduleVariables>;
}
export const updateRemittanceScheduleRef: UpdateRemittanceScheduleRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the updateRemittanceScheduleRef:
```typescript
const name = updateRemittanceScheduleRef.operationName;
console.log(name);
```

### Variables
The `UpdateRemittanceSchedule` mutation requires an argument of type `UpdateRemittanceScheduleVariables`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface UpdateRemittanceScheduleVariables {
  id: UUIDString;
  expectedAmount?: number | null;
  note?: string | null;
  effectiveFrom?: DateString | null;
  effectiveTo?: DateString | null;
}
```
### Return Type
Recall that executing the `UpdateRemittanceSchedule` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `UpdateRemittanceScheduleData`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface UpdateRemittanceScheduleData {
  remittanceSchedule_update?: RemittanceSchedule_Key | null;
}
```
### Using `UpdateRemittanceSchedule`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, updateRemittanceSchedule, UpdateRemittanceScheduleVariables } from '@dataconnect/generated';

// The `UpdateRemittanceSchedule` mutation requires an argument of type `UpdateRemittanceScheduleVariables`:
const updateRemittanceScheduleVars: UpdateRemittanceScheduleVariables = {
  id: ..., 
  expectedAmount: ..., // optional
  note: ..., // optional
  effectiveFrom: ..., // optional
  effectiveTo: ..., // optional
};

// Call the `updateRemittanceSchedule()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await updateRemittanceSchedule(updateRemittanceScheduleVars);
// Variables can be defined inline as well.
const { data } = await updateRemittanceSchedule({ id: ..., expectedAmount: ..., note: ..., effectiveFrom: ..., effectiveTo: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await updateRemittanceSchedule(dataConnect, updateRemittanceScheduleVars);

console.log(data.remittanceSchedule_update);

// Or, you can use the `Promise` API.
updateRemittanceSchedule(updateRemittanceScheduleVars).then((response) => {
  const data = response.data;
  console.log(data.remittanceSchedule_update);
});
```

### Using `UpdateRemittanceSchedule`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, updateRemittanceScheduleRef, UpdateRemittanceScheduleVariables } from '@dataconnect/generated';

// The `UpdateRemittanceSchedule` mutation requires an argument of type `UpdateRemittanceScheduleVariables`:
const updateRemittanceScheduleVars: UpdateRemittanceScheduleVariables = {
  id: ..., 
  expectedAmount: ..., // optional
  note: ..., // optional
  effectiveFrom: ..., // optional
  effectiveTo: ..., // optional
};

// Call the `updateRemittanceScheduleRef()` function to get a reference to the mutation.
const ref = updateRemittanceScheduleRef(updateRemittanceScheduleVars);
// Variables can be defined inline as well.
const ref = updateRemittanceScheduleRef({ id: ..., expectedAmount: ..., note: ..., effectiveFrom: ..., effectiveTo: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = updateRemittanceScheduleRef(dataConnect, updateRemittanceScheduleVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.remittanceSchedule_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.remittanceSchedule_update);
});
```

## ExpireRemittanceSchedule
You can execute the `ExpireRemittanceSchedule` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect/index.d.ts](./index.d.ts):
```typescript
expireRemittanceSchedule(vars: ExpireRemittanceScheduleVariables): MutationPromise<ExpireRemittanceScheduleData, ExpireRemittanceScheduleVariables>;

interface ExpireRemittanceScheduleRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: ExpireRemittanceScheduleVariables): MutationRef<ExpireRemittanceScheduleData, ExpireRemittanceScheduleVariables>;
}
export const expireRemittanceScheduleRef: ExpireRemittanceScheduleRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
expireRemittanceSchedule(dc: DataConnect, vars: ExpireRemittanceScheduleVariables): MutationPromise<ExpireRemittanceScheduleData, ExpireRemittanceScheduleVariables>;

interface ExpireRemittanceScheduleRef {
  ...
  (dc: DataConnect, vars: ExpireRemittanceScheduleVariables): MutationRef<ExpireRemittanceScheduleData, ExpireRemittanceScheduleVariables>;
}
export const expireRemittanceScheduleRef: ExpireRemittanceScheduleRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the expireRemittanceScheduleRef:
```typescript
const name = expireRemittanceScheduleRef.operationName;
console.log(name);
```

### Variables
The `ExpireRemittanceSchedule` mutation requires an argument of type `ExpireRemittanceScheduleVariables`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface ExpireRemittanceScheduleVariables {
  id: UUIDString;
  effectiveTo: DateString;
}
```
### Return Type
Recall that executing the `ExpireRemittanceSchedule` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `ExpireRemittanceScheduleData`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface ExpireRemittanceScheduleData {
  remittanceSchedule_update?: RemittanceSchedule_Key | null;
}
```
### Using `ExpireRemittanceSchedule`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, expireRemittanceSchedule, ExpireRemittanceScheduleVariables } from '@dataconnect/generated';

// The `ExpireRemittanceSchedule` mutation requires an argument of type `ExpireRemittanceScheduleVariables`:
const expireRemittanceScheduleVars: ExpireRemittanceScheduleVariables = {
  id: ..., 
  effectiveTo: ..., 
};

// Call the `expireRemittanceSchedule()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await expireRemittanceSchedule(expireRemittanceScheduleVars);
// Variables can be defined inline as well.
const { data } = await expireRemittanceSchedule({ id: ..., effectiveTo: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await expireRemittanceSchedule(dataConnect, expireRemittanceScheduleVars);

console.log(data.remittanceSchedule_update);

// Or, you can use the `Promise` API.
expireRemittanceSchedule(expireRemittanceScheduleVars).then((response) => {
  const data = response.data;
  console.log(data.remittanceSchedule_update);
});
```

### Using `ExpireRemittanceSchedule`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, expireRemittanceScheduleRef, ExpireRemittanceScheduleVariables } from '@dataconnect/generated';

// The `ExpireRemittanceSchedule` mutation requires an argument of type `ExpireRemittanceScheduleVariables`:
const expireRemittanceScheduleVars: ExpireRemittanceScheduleVariables = {
  id: ..., 
  effectiveTo: ..., 
};

// Call the `expireRemittanceScheduleRef()` function to get a reference to the mutation.
const ref = expireRemittanceScheduleRef(expireRemittanceScheduleVars);
// Variables can be defined inline as well.
const ref = expireRemittanceScheduleRef({ id: ..., effectiveTo: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = expireRemittanceScheduleRef(dataConnect, expireRemittanceScheduleVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.remittanceSchedule_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.remittanceSchedule_update);
});
```

## DeleteRemittanceSchedule
You can execute the `DeleteRemittanceSchedule` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect/index.d.ts](./index.d.ts):
```typescript
deleteRemittanceSchedule(vars: DeleteRemittanceScheduleVariables): MutationPromise<DeleteRemittanceScheduleData, DeleteRemittanceScheduleVariables>;

interface DeleteRemittanceScheduleRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteRemittanceScheduleVariables): MutationRef<DeleteRemittanceScheduleData, DeleteRemittanceScheduleVariables>;
}
export const deleteRemittanceScheduleRef: DeleteRemittanceScheduleRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
deleteRemittanceSchedule(dc: DataConnect, vars: DeleteRemittanceScheduleVariables): MutationPromise<DeleteRemittanceScheduleData, DeleteRemittanceScheduleVariables>;

interface DeleteRemittanceScheduleRef {
  ...
  (dc: DataConnect, vars: DeleteRemittanceScheduleVariables): MutationRef<DeleteRemittanceScheduleData, DeleteRemittanceScheduleVariables>;
}
export const deleteRemittanceScheduleRef: DeleteRemittanceScheduleRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the deleteRemittanceScheduleRef:
```typescript
const name = deleteRemittanceScheduleRef.operationName;
console.log(name);
```

### Variables
The `DeleteRemittanceSchedule` mutation requires an argument of type `DeleteRemittanceScheduleVariables`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface DeleteRemittanceScheduleVariables {
  id: UUIDString;
}
```
### Return Type
Recall that executing the `DeleteRemittanceSchedule` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `DeleteRemittanceScheduleData`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface DeleteRemittanceScheduleData {
  remittanceSchedule_delete?: RemittanceSchedule_Key | null;
}
```
### Using `DeleteRemittanceSchedule`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, deleteRemittanceSchedule, DeleteRemittanceScheduleVariables } from '@dataconnect/generated';

// The `DeleteRemittanceSchedule` mutation requires an argument of type `DeleteRemittanceScheduleVariables`:
const deleteRemittanceScheduleVars: DeleteRemittanceScheduleVariables = {
  id: ..., 
};

// Call the `deleteRemittanceSchedule()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await deleteRemittanceSchedule(deleteRemittanceScheduleVars);
// Variables can be defined inline as well.
const { data } = await deleteRemittanceSchedule({ id: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await deleteRemittanceSchedule(dataConnect, deleteRemittanceScheduleVars);

console.log(data.remittanceSchedule_delete);

// Or, you can use the `Promise` API.
deleteRemittanceSchedule(deleteRemittanceScheduleVars).then((response) => {
  const data = response.data;
  console.log(data.remittanceSchedule_delete);
});
```

### Using `DeleteRemittanceSchedule`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, deleteRemittanceScheduleRef, DeleteRemittanceScheduleVariables } from '@dataconnect/generated';

// The `DeleteRemittanceSchedule` mutation requires an argument of type `DeleteRemittanceScheduleVariables`:
const deleteRemittanceScheduleVars: DeleteRemittanceScheduleVariables = {
  id: ..., 
};

// Call the `deleteRemittanceScheduleRef()` function to get a reference to the mutation.
const ref = deleteRemittanceScheduleRef(deleteRemittanceScheduleVars);
// Variables can be defined inline as well.
const ref = deleteRemittanceScheduleRef({ id: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = deleteRemittanceScheduleRef(dataConnect, deleteRemittanceScheduleVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.remittanceSchedule_delete);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.remittanceSchedule_delete);
});
```

## CreateRemittanceWaiver
You can execute the `CreateRemittanceWaiver` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect/index.d.ts](./index.d.ts):
```typescript
createRemittanceWaiver(vars: CreateRemittanceWaiverVariables): MutationPromise<CreateRemittanceWaiverData, CreateRemittanceWaiverVariables>;

interface CreateRemittanceWaiverRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateRemittanceWaiverVariables): MutationRef<CreateRemittanceWaiverData, CreateRemittanceWaiverVariables>;
}
export const createRemittanceWaiverRef: CreateRemittanceWaiverRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createRemittanceWaiver(dc: DataConnect, vars: CreateRemittanceWaiverVariables): MutationPromise<CreateRemittanceWaiverData, CreateRemittanceWaiverVariables>;

interface CreateRemittanceWaiverRef {
  ...
  (dc: DataConnect, vars: CreateRemittanceWaiverVariables): MutationRef<CreateRemittanceWaiverData, CreateRemittanceWaiverVariables>;
}
export const createRemittanceWaiverRef: CreateRemittanceWaiverRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createRemittanceWaiverRef:
```typescript
const name = createRemittanceWaiverRef.operationName;
console.log(name);
```

### Variables
The `CreateRemittanceWaiver` mutation requires an argument of type `CreateRemittanceWaiverVariables`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface CreateRemittanceWaiverVariables {
  rickshawPlateNumber: string;
  waiverDate: DateString;
  reason: string;
}
```
### Return Type
Recall that executing the `CreateRemittanceWaiver` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreateRemittanceWaiverData`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreateRemittanceWaiverData {
  remittanceWaiver_insert: RemittanceWaiver_Key;
}
```
### Using `CreateRemittanceWaiver`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createRemittanceWaiver, CreateRemittanceWaiverVariables } from '@dataconnect/generated';

// The `CreateRemittanceWaiver` mutation requires an argument of type `CreateRemittanceWaiverVariables`:
const createRemittanceWaiverVars: CreateRemittanceWaiverVariables = {
  rickshawPlateNumber: ..., 
  waiverDate: ..., 
  reason: ..., 
};

// Call the `createRemittanceWaiver()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createRemittanceWaiver(createRemittanceWaiverVars);
// Variables can be defined inline as well.
const { data } = await createRemittanceWaiver({ rickshawPlateNumber: ..., waiverDate: ..., reason: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createRemittanceWaiver(dataConnect, createRemittanceWaiverVars);

console.log(data.remittanceWaiver_insert);

// Or, you can use the `Promise` API.
createRemittanceWaiver(createRemittanceWaiverVars).then((response) => {
  const data = response.data;
  console.log(data.remittanceWaiver_insert);
});
```

### Using `CreateRemittanceWaiver`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createRemittanceWaiverRef, CreateRemittanceWaiverVariables } from '@dataconnect/generated';

// The `CreateRemittanceWaiver` mutation requires an argument of type `CreateRemittanceWaiverVariables`:
const createRemittanceWaiverVars: CreateRemittanceWaiverVariables = {
  rickshawPlateNumber: ..., 
  waiverDate: ..., 
  reason: ..., 
};

// Call the `createRemittanceWaiverRef()` function to get a reference to the mutation.
const ref = createRemittanceWaiverRef(createRemittanceWaiverVars);
// Variables can be defined inline as well.
const ref = createRemittanceWaiverRef({ rickshawPlateNumber: ..., waiverDate: ..., reason: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createRemittanceWaiverRef(dataConnect, createRemittanceWaiverVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.remittanceWaiver_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.remittanceWaiver_insert);
});
```

## UpdateRemittanceWaiverReason
You can execute the `UpdateRemittanceWaiverReason` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect/index.d.ts](./index.d.ts):
```typescript
updateRemittanceWaiverReason(vars: UpdateRemittanceWaiverReasonVariables): MutationPromise<UpdateRemittanceWaiverReasonData, UpdateRemittanceWaiverReasonVariables>;

interface UpdateRemittanceWaiverReasonRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateRemittanceWaiverReasonVariables): MutationRef<UpdateRemittanceWaiverReasonData, UpdateRemittanceWaiverReasonVariables>;
}
export const updateRemittanceWaiverReasonRef: UpdateRemittanceWaiverReasonRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
updateRemittanceWaiverReason(dc: DataConnect, vars: UpdateRemittanceWaiverReasonVariables): MutationPromise<UpdateRemittanceWaiverReasonData, UpdateRemittanceWaiverReasonVariables>;

interface UpdateRemittanceWaiverReasonRef {
  ...
  (dc: DataConnect, vars: UpdateRemittanceWaiverReasonVariables): MutationRef<UpdateRemittanceWaiverReasonData, UpdateRemittanceWaiverReasonVariables>;
}
export const updateRemittanceWaiverReasonRef: UpdateRemittanceWaiverReasonRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the updateRemittanceWaiverReasonRef:
```typescript
const name = updateRemittanceWaiverReasonRef.operationName;
console.log(name);
```

### Variables
The `UpdateRemittanceWaiverReason` mutation requires an argument of type `UpdateRemittanceWaiverReasonVariables`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface UpdateRemittanceWaiverReasonVariables {
  id: UUIDString;
  reason: string;
}
```
### Return Type
Recall that executing the `UpdateRemittanceWaiverReason` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `UpdateRemittanceWaiverReasonData`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface UpdateRemittanceWaiverReasonData {
  remittanceWaiver_update?: RemittanceWaiver_Key | null;
}
```
### Using `UpdateRemittanceWaiverReason`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, updateRemittanceWaiverReason, UpdateRemittanceWaiverReasonVariables } from '@dataconnect/generated';

// The `UpdateRemittanceWaiverReason` mutation requires an argument of type `UpdateRemittanceWaiverReasonVariables`:
const updateRemittanceWaiverReasonVars: UpdateRemittanceWaiverReasonVariables = {
  id: ..., 
  reason: ..., 
};

// Call the `updateRemittanceWaiverReason()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await updateRemittanceWaiverReason(updateRemittanceWaiverReasonVars);
// Variables can be defined inline as well.
const { data } = await updateRemittanceWaiverReason({ id: ..., reason: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await updateRemittanceWaiverReason(dataConnect, updateRemittanceWaiverReasonVars);

console.log(data.remittanceWaiver_update);

// Or, you can use the `Promise` API.
updateRemittanceWaiverReason(updateRemittanceWaiverReasonVars).then((response) => {
  const data = response.data;
  console.log(data.remittanceWaiver_update);
});
```

### Using `UpdateRemittanceWaiverReason`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, updateRemittanceWaiverReasonRef, UpdateRemittanceWaiverReasonVariables } from '@dataconnect/generated';

// The `UpdateRemittanceWaiverReason` mutation requires an argument of type `UpdateRemittanceWaiverReasonVariables`:
const updateRemittanceWaiverReasonVars: UpdateRemittanceWaiverReasonVariables = {
  id: ..., 
  reason: ..., 
};

// Call the `updateRemittanceWaiverReasonRef()` function to get a reference to the mutation.
const ref = updateRemittanceWaiverReasonRef(updateRemittanceWaiverReasonVars);
// Variables can be defined inline as well.
const ref = updateRemittanceWaiverReasonRef({ id: ..., reason: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = updateRemittanceWaiverReasonRef(dataConnect, updateRemittanceWaiverReasonVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.remittanceWaiver_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.remittanceWaiver_update);
});
```

## DeleteRemittanceWaiver
You can execute the `DeleteRemittanceWaiver` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect/index.d.ts](./index.d.ts):
```typescript
deleteRemittanceWaiver(vars: DeleteRemittanceWaiverVariables): MutationPromise<DeleteRemittanceWaiverData, DeleteRemittanceWaiverVariables>;

interface DeleteRemittanceWaiverRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteRemittanceWaiverVariables): MutationRef<DeleteRemittanceWaiverData, DeleteRemittanceWaiverVariables>;
}
export const deleteRemittanceWaiverRef: DeleteRemittanceWaiverRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
deleteRemittanceWaiver(dc: DataConnect, vars: DeleteRemittanceWaiverVariables): MutationPromise<DeleteRemittanceWaiverData, DeleteRemittanceWaiverVariables>;

interface DeleteRemittanceWaiverRef {
  ...
  (dc: DataConnect, vars: DeleteRemittanceWaiverVariables): MutationRef<DeleteRemittanceWaiverData, DeleteRemittanceWaiverVariables>;
}
export const deleteRemittanceWaiverRef: DeleteRemittanceWaiverRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the deleteRemittanceWaiverRef:
```typescript
const name = deleteRemittanceWaiverRef.operationName;
console.log(name);
```

### Variables
The `DeleteRemittanceWaiver` mutation requires an argument of type `DeleteRemittanceWaiverVariables`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface DeleteRemittanceWaiverVariables {
  id: UUIDString;
}
```
### Return Type
Recall that executing the `DeleteRemittanceWaiver` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `DeleteRemittanceWaiverData`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface DeleteRemittanceWaiverData {
  remittanceWaiver_delete?: RemittanceWaiver_Key | null;
}
```
### Using `DeleteRemittanceWaiver`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, deleteRemittanceWaiver, DeleteRemittanceWaiverVariables } from '@dataconnect/generated';

// The `DeleteRemittanceWaiver` mutation requires an argument of type `DeleteRemittanceWaiverVariables`:
const deleteRemittanceWaiverVars: DeleteRemittanceWaiverVariables = {
  id: ..., 
};

// Call the `deleteRemittanceWaiver()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await deleteRemittanceWaiver(deleteRemittanceWaiverVars);
// Variables can be defined inline as well.
const { data } = await deleteRemittanceWaiver({ id: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await deleteRemittanceWaiver(dataConnect, deleteRemittanceWaiverVars);

console.log(data.remittanceWaiver_delete);

// Or, you can use the `Promise` API.
deleteRemittanceWaiver(deleteRemittanceWaiverVars).then((response) => {
  const data = response.data;
  console.log(data.remittanceWaiver_delete);
});
```

### Using `DeleteRemittanceWaiver`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, deleteRemittanceWaiverRef, DeleteRemittanceWaiverVariables } from '@dataconnect/generated';

// The `DeleteRemittanceWaiver` mutation requires an argument of type `DeleteRemittanceWaiverVariables`:
const deleteRemittanceWaiverVars: DeleteRemittanceWaiverVariables = {
  id: ..., 
};

// Call the `deleteRemittanceWaiverRef()` function to get a reference to the mutation.
const ref = deleteRemittanceWaiverRef(deleteRemittanceWaiverVars);
// Variables can be defined inline as well.
const ref = deleteRemittanceWaiverRef({ id: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = deleteRemittanceWaiverRef(dataConnect, deleteRemittanceWaiverVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.remittanceWaiver_delete);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.remittanceWaiver_delete);
});
```

## CreateExpense
You can execute the `CreateExpense` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect/index.d.ts](./index.d.ts):
```typescript
createExpense(vars: CreateExpenseVariables): MutationPromise<CreateExpenseData, CreateExpenseVariables>;

interface CreateExpenseRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateExpenseVariables): MutationRef<CreateExpenseData, CreateExpenseVariables>;
}
export const createExpenseRef: CreateExpenseRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createExpense(dc: DataConnect, vars: CreateExpenseVariables): MutationPromise<CreateExpenseData, CreateExpenseVariables>;

interface CreateExpenseRef {
  ...
  (dc: DataConnect, vars: CreateExpenseVariables): MutationRef<CreateExpenseData, CreateExpenseVariables>;
}
export const createExpenseRef: CreateExpenseRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createExpenseRef:
```typescript
const name = createExpenseRef.operationName;
console.log(name);
```

### Variables
The `CreateExpense` mutation requires an argument of type `CreateExpenseVariables`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface CreateExpenseVariables {
  rickshawPlateNumber?: string | null;
  description: string;
  amount: number;
  expenseDate: DateString;
  category: string;
}
```
### Return Type
Recall that executing the `CreateExpense` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreateExpenseData`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreateExpenseData {
  expense_insert: Expense_Key;
}
```
### Using `CreateExpense`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createExpense, CreateExpenseVariables } from '@dataconnect/generated';

// The `CreateExpense` mutation requires an argument of type `CreateExpenseVariables`:
const createExpenseVars: CreateExpenseVariables = {
  rickshawPlateNumber: ..., // optional
  description: ..., 
  amount: ..., 
  expenseDate: ..., 
  category: ..., 
};

// Call the `createExpense()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createExpense(createExpenseVars);
// Variables can be defined inline as well.
const { data } = await createExpense({ rickshawPlateNumber: ..., description: ..., amount: ..., expenseDate: ..., category: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createExpense(dataConnect, createExpenseVars);

console.log(data.expense_insert);

// Or, you can use the `Promise` API.
createExpense(createExpenseVars).then((response) => {
  const data = response.data;
  console.log(data.expense_insert);
});
```

### Using `CreateExpense`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createExpenseRef, CreateExpenseVariables } from '@dataconnect/generated';

// The `CreateExpense` mutation requires an argument of type `CreateExpenseVariables`:
const createExpenseVars: CreateExpenseVariables = {
  rickshawPlateNumber: ..., // optional
  description: ..., 
  amount: ..., 
  expenseDate: ..., 
  category: ..., 
};

// Call the `createExpenseRef()` function to get a reference to the mutation.
const ref = createExpenseRef(createExpenseVars);
// Variables can be defined inline as well.
const ref = createExpenseRef({ rickshawPlateNumber: ..., description: ..., amount: ..., expenseDate: ..., category: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createExpenseRef(dataConnect, createExpenseVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.expense_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.expense_insert);
});
```

## UpdateExpense
You can execute the `UpdateExpense` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect/index.d.ts](./index.d.ts):
```typescript
updateExpense(vars: UpdateExpenseVariables): MutationPromise<UpdateExpenseData, UpdateExpenseVariables>;

interface UpdateExpenseRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateExpenseVariables): MutationRef<UpdateExpenseData, UpdateExpenseVariables>;
}
export const updateExpenseRef: UpdateExpenseRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
updateExpense(dc: DataConnect, vars: UpdateExpenseVariables): MutationPromise<UpdateExpenseData, UpdateExpenseVariables>;

interface UpdateExpenseRef {
  ...
  (dc: DataConnect, vars: UpdateExpenseVariables): MutationRef<UpdateExpenseData, UpdateExpenseVariables>;
}
export const updateExpenseRef: UpdateExpenseRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the updateExpenseRef:
```typescript
const name = updateExpenseRef.operationName;
console.log(name);
```

### Variables
The `UpdateExpense` mutation requires an argument of type `UpdateExpenseVariables`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface UpdateExpenseVariables {
  id: UUIDString;
  description?: string | null;
  amount?: number | null;
  expenseDate?: DateString | null;
  category?: string | null;
}
```
### Return Type
Recall that executing the `UpdateExpense` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `UpdateExpenseData`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface UpdateExpenseData {
  expense_update?: Expense_Key | null;
}
```
### Using `UpdateExpense`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, updateExpense, UpdateExpenseVariables } from '@dataconnect/generated';

// The `UpdateExpense` mutation requires an argument of type `UpdateExpenseVariables`:
const updateExpenseVars: UpdateExpenseVariables = {
  id: ..., 
  description: ..., // optional
  amount: ..., // optional
  expenseDate: ..., // optional
  category: ..., // optional
};

// Call the `updateExpense()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await updateExpense(updateExpenseVars);
// Variables can be defined inline as well.
const { data } = await updateExpense({ id: ..., description: ..., amount: ..., expenseDate: ..., category: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await updateExpense(dataConnect, updateExpenseVars);

console.log(data.expense_update);

// Or, you can use the `Promise` API.
updateExpense(updateExpenseVars).then((response) => {
  const data = response.data;
  console.log(data.expense_update);
});
```

### Using `UpdateExpense`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, updateExpenseRef, UpdateExpenseVariables } from '@dataconnect/generated';

// The `UpdateExpense` mutation requires an argument of type `UpdateExpenseVariables`:
const updateExpenseVars: UpdateExpenseVariables = {
  id: ..., 
  description: ..., // optional
  amount: ..., // optional
  expenseDate: ..., // optional
  category: ..., // optional
};

// Call the `updateExpenseRef()` function to get a reference to the mutation.
const ref = updateExpenseRef(updateExpenseVars);
// Variables can be defined inline as well.
const ref = updateExpenseRef({ id: ..., description: ..., amount: ..., expenseDate: ..., category: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = updateExpenseRef(dataConnect, updateExpenseVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.expense_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.expense_update);
});
```

## UpdateExpenseRickshaw
You can execute the `UpdateExpenseRickshaw` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect/index.d.ts](./index.d.ts):
```typescript
updateExpenseRickshaw(vars: UpdateExpenseRickshawVariables): MutationPromise<UpdateExpenseRickshawData, UpdateExpenseRickshawVariables>;

interface UpdateExpenseRickshawRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateExpenseRickshawVariables): MutationRef<UpdateExpenseRickshawData, UpdateExpenseRickshawVariables>;
}
export const updateExpenseRickshawRef: UpdateExpenseRickshawRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
updateExpenseRickshaw(dc: DataConnect, vars: UpdateExpenseRickshawVariables): MutationPromise<UpdateExpenseRickshawData, UpdateExpenseRickshawVariables>;

interface UpdateExpenseRickshawRef {
  ...
  (dc: DataConnect, vars: UpdateExpenseRickshawVariables): MutationRef<UpdateExpenseRickshawData, UpdateExpenseRickshawVariables>;
}
export const updateExpenseRickshawRef: UpdateExpenseRickshawRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the updateExpenseRickshawRef:
```typescript
const name = updateExpenseRickshawRef.operationName;
console.log(name);
```

### Variables
The `UpdateExpenseRickshaw` mutation requires an argument of type `UpdateExpenseRickshawVariables`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface UpdateExpenseRickshawVariables {
  id: UUIDString;
  rickshawPlateNumber?: string | null;
}
```
### Return Type
Recall that executing the `UpdateExpenseRickshaw` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `UpdateExpenseRickshawData`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface UpdateExpenseRickshawData {
  expense_update?: Expense_Key | null;
}
```
### Using `UpdateExpenseRickshaw`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, updateExpenseRickshaw, UpdateExpenseRickshawVariables } from '@dataconnect/generated';

// The `UpdateExpenseRickshaw` mutation requires an argument of type `UpdateExpenseRickshawVariables`:
const updateExpenseRickshawVars: UpdateExpenseRickshawVariables = {
  id: ..., 
  rickshawPlateNumber: ..., // optional
};

// Call the `updateExpenseRickshaw()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await updateExpenseRickshaw(updateExpenseRickshawVars);
// Variables can be defined inline as well.
const { data } = await updateExpenseRickshaw({ id: ..., rickshawPlateNumber: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await updateExpenseRickshaw(dataConnect, updateExpenseRickshawVars);

console.log(data.expense_update);

// Or, you can use the `Promise` API.
updateExpenseRickshaw(updateExpenseRickshawVars).then((response) => {
  const data = response.data;
  console.log(data.expense_update);
});
```

### Using `UpdateExpenseRickshaw`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, updateExpenseRickshawRef, UpdateExpenseRickshawVariables } from '@dataconnect/generated';

// The `UpdateExpenseRickshaw` mutation requires an argument of type `UpdateExpenseRickshawVariables`:
const updateExpenseRickshawVars: UpdateExpenseRickshawVariables = {
  id: ..., 
  rickshawPlateNumber: ..., // optional
};

// Call the `updateExpenseRickshawRef()` function to get a reference to the mutation.
const ref = updateExpenseRickshawRef(updateExpenseRickshawVars);
// Variables can be defined inline as well.
const ref = updateExpenseRickshawRef({ id: ..., rickshawPlateNumber: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = updateExpenseRickshawRef(dataConnect, updateExpenseRickshawVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.expense_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.expense_update);
});
```

## DeleteExpense
You can execute the `DeleteExpense` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect/index.d.ts](./index.d.ts):
```typescript
deleteExpense(vars: DeleteExpenseVariables): MutationPromise<DeleteExpenseData, DeleteExpenseVariables>;

interface DeleteExpenseRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteExpenseVariables): MutationRef<DeleteExpenseData, DeleteExpenseVariables>;
}
export const deleteExpenseRef: DeleteExpenseRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
deleteExpense(dc: DataConnect, vars: DeleteExpenseVariables): MutationPromise<DeleteExpenseData, DeleteExpenseVariables>;

interface DeleteExpenseRef {
  ...
  (dc: DataConnect, vars: DeleteExpenseVariables): MutationRef<DeleteExpenseData, DeleteExpenseVariables>;
}
export const deleteExpenseRef: DeleteExpenseRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the deleteExpenseRef:
```typescript
const name = deleteExpenseRef.operationName;
console.log(name);
```

### Variables
The `DeleteExpense` mutation requires an argument of type `DeleteExpenseVariables`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface DeleteExpenseVariables {
  id: UUIDString;
}
```
### Return Type
Recall that executing the `DeleteExpense` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `DeleteExpenseData`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface DeleteExpenseData {
  expense_delete?: Expense_Key | null;
}
```
### Using `DeleteExpense`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, deleteExpense, DeleteExpenseVariables } from '@dataconnect/generated';

// The `DeleteExpense` mutation requires an argument of type `DeleteExpenseVariables`:
const deleteExpenseVars: DeleteExpenseVariables = {
  id: ..., 
};

// Call the `deleteExpense()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await deleteExpense(deleteExpenseVars);
// Variables can be defined inline as well.
const { data } = await deleteExpense({ id: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await deleteExpense(dataConnect, deleteExpenseVars);

console.log(data.expense_delete);

// Or, you can use the `Promise` API.
deleteExpense(deleteExpenseVars).then((response) => {
  const data = response.data;
  console.log(data.expense_delete);
});
```

### Using `DeleteExpense`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, deleteExpenseRef, DeleteExpenseVariables } from '@dataconnect/generated';

// The `DeleteExpense` mutation requires an argument of type `DeleteExpenseVariables`:
const deleteExpenseVars: DeleteExpenseVariables = {
  id: ..., 
};

// Call the `deleteExpenseRef()` function to get a reference to the mutation.
const ref = deleteExpenseRef(deleteExpenseVars);
// Variables can be defined inline as well.
const ref = deleteExpenseRef({ id: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = deleteExpenseRef(dataConnect, deleteExpenseVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.expense_delete);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.expense_delete);
});
```

## CreateServiceRecord
You can execute the `CreateServiceRecord` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect/index.d.ts](./index.d.ts):
```typescript
createServiceRecord(vars: CreateServiceRecordVariables): MutationPromise<CreateServiceRecordData, CreateServiceRecordVariables>;

interface CreateServiceRecordRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateServiceRecordVariables): MutationRef<CreateServiceRecordData, CreateServiceRecordVariables>;
}
export const createServiceRecordRef: CreateServiceRecordRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createServiceRecord(dc: DataConnect, vars: CreateServiceRecordVariables): MutationPromise<CreateServiceRecordData, CreateServiceRecordVariables>;

interface CreateServiceRecordRef {
  ...
  (dc: DataConnect, vars: CreateServiceRecordVariables): MutationRef<CreateServiceRecordData, CreateServiceRecordVariables>;
}
export const createServiceRecordRef: CreateServiceRecordRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createServiceRecordRef:
```typescript
const name = createServiceRecordRef.operationName;
console.log(name);
```

### Variables
The `CreateServiceRecord` mutation requires an argument of type `CreateServiceRecordVariables`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface CreateServiceRecordVariables {
  rickshawPlateNumber: string;
  serviceType: string;
  description: string;
  mileageAtService: number;
  cost: number;
  serviceDate: DateString;
  mechanicName?: string | null;
  receiptUrl?: string | null;
}
```
### Return Type
Recall that executing the `CreateServiceRecord` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreateServiceRecordData`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreateServiceRecordData {
  serviceRecord_insert: ServiceRecord_Key;
}
```
### Using `CreateServiceRecord`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createServiceRecord, CreateServiceRecordVariables } from '@dataconnect/generated';

// The `CreateServiceRecord` mutation requires an argument of type `CreateServiceRecordVariables`:
const createServiceRecordVars: CreateServiceRecordVariables = {
  rickshawPlateNumber: ..., 
  serviceType: ..., 
  description: ..., 
  mileageAtService: ..., 
  cost: ..., 
  serviceDate: ..., 
  mechanicName: ..., // optional
  receiptUrl: ..., // optional
};

// Call the `createServiceRecord()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createServiceRecord(createServiceRecordVars);
// Variables can be defined inline as well.
const { data } = await createServiceRecord({ rickshawPlateNumber: ..., serviceType: ..., description: ..., mileageAtService: ..., cost: ..., serviceDate: ..., mechanicName: ..., receiptUrl: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createServiceRecord(dataConnect, createServiceRecordVars);

console.log(data.serviceRecord_insert);

// Or, you can use the `Promise` API.
createServiceRecord(createServiceRecordVars).then((response) => {
  const data = response.data;
  console.log(data.serviceRecord_insert);
});
```

### Using `CreateServiceRecord`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createServiceRecordRef, CreateServiceRecordVariables } from '@dataconnect/generated';

// The `CreateServiceRecord` mutation requires an argument of type `CreateServiceRecordVariables`:
const createServiceRecordVars: CreateServiceRecordVariables = {
  rickshawPlateNumber: ..., 
  serviceType: ..., 
  description: ..., 
  mileageAtService: ..., 
  cost: ..., 
  serviceDate: ..., 
  mechanicName: ..., // optional
  receiptUrl: ..., // optional
};

// Call the `createServiceRecordRef()` function to get a reference to the mutation.
const ref = createServiceRecordRef(createServiceRecordVars);
// Variables can be defined inline as well.
const ref = createServiceRecordRef({ rickshawPlateNumber: ..., serviceType: ..., description: ..., mileageAtService: ..., cost: ..., serviceDate: ..., mechanicName: ..., receiptUrl: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createServiceRecordRef(dataConnect, createServiceRecordVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.serviceRecord_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.serviceRecord_insert);
});
```

## UpdateServiceRecord
You can execute the `UpdateServiceRecord` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect/index.d.ts](./index.d.ts):
```typescript
updateServiceRecord(vars: UpdateServiceRecordVariables): MutationPromise<UpdateServiceRecordData, UpdateServiceRecordVariables>;

interface UpdateServiceRecordRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateServiceRecordVariables): MutationRef<UpdateServiceRecordData, UpdateServiceRecordVariables>;
}
export const updateServiceRecordRef: UpdateServiceRecordRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
updateServiceRecord(dc: DataConnect, vars: UpdateServiceRecordVariables): MutationPromise<UpdateServiceRecordData, UpdateServiceRecordVariables>;

interface UpdateServiceRecordRef {
  ...
  (dc: DataConnect, vars: UpdateServiceRecordVariables): MutationRef<UpdateServiceRecordData, UpdateServiceRecordVariables>;
}
export const updateServiceRecordRef: UpdateServiceRecordRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the updateServiceRecordRef:
```typescript
const name = updateServiceRecordRef.operationName;
console.log(name);
```

### Variables
The `UpdateServiceRecord` mutation requires an argument of type `UpdateServiceRecordVariables`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface UpdateServiceRecordVariables {
  id: UUIDString;
  serviceType?: string | null;
  description?: string | null;
  mileageAtService?: number | null;
  cost?: number | null;
  serviceDate?: DateString | null;
  mechanicName?: string | null;
  receiptUrl?: string | null;
}
```
### Return Type
Recall that executing the `UpdateServiceRecord` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `UpdateServiceRecordData`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface UpdateServiceRecordData {
  serviceRecord_update?: ServiceRecord_Key | null;
}
```
### Using `UpdateServiceRecord`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, updateServiceRecord, UpdateServiceRecordVariables } from '@dataconnect/generated';

// The `UpdateServiceRecord` mutation requires an argument of type `UpdateServiceRecordVariables`:
const updateServiceRecordVars: UpdateServiceRecordVariables = {
  id: ..., 
  serviceType: ..., // optional
  description: ..., // optional
  mileageAtService: ..., // optional
  cost: ..., // optional
  serviceDate: ..., // optional
  mechanicName: ..., // optional
  receiptUrl: ..., // optional
};

// Call the `updateServiceRecord()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await updateServiceRecord(updateServiceRecordVars);
// Variables can be defined inline as well.
const { data } = await updateServiceRecord({ id: ..., serviceType: ..., description: ..., mileageAtService: ..., cost: ..., serviceDate: ..., mechanicName: ..., receiptUrl: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await updateServiceRecord(dataConnect, updateServiceRecordVars);

console.log(data.serviceRecord_update);

// Or, you can use the `Promise` API.
updateServiceRecord(updateServiceRecordVars).then((response) => {
  const data = response.data;
  console.log(data.serviceRecord_update);
});
```

### Using `UpdateServiceRecord`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, updateServiceRecordRef, UpdateServiceRecordVariables } from '@dataconnect/generated';

// The `UpdateServiceRecord` mutation requires an argument of type `UpdateServiceRecordVariables`:
const updateServiceRecordVars: UpdateServiceRecordVariables = {
  id: ..., 
  serviceType: ..., // optional
  description: ..., // optional
  mileageAtService: ..., // optional
  cost: ..., // optional
  serviceDate: ..., // optional
  mechanicName: ..., // optional
  receiptUrl: ..., // optional
};

// Call the `updateServiceRecordRef()` function to get a reference to the mutation.
const ref = updateServiceRecordRef(updateServiceRecordVars);
// Variables can be defined inline as well.
const ref = updateServiceRecordRef({ id: ..., serviceType: ..., description: ..., mileageAtService: ..., cost: ..., serviceDate: ..., mechanicName: ..., receiptUrl: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = updateServiceRecordRef(dataConnect, updateServiceRecordVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.serviceRecord_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.serviceRecord_update);
});
```

## UpdateServiceRecordReceipt
You can execute the `UpdateServiceRecordReceipt` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect/index.d.ts](./index.d.ts):
```typescript
updateServiceRecordReceipt(vars: UpdateServiceRecordReceiptVariables): MutationPromise<UpdateServiceRecordReceiptData, UpdateServiceRecordReceiptVariables>;

interface UpdateServiceRecordReceiptRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateServiceRecordReceiptVariables): MutationRef<UpdateServiceRecordReceiptData, UpdateServiceRecordReceiptVariables>;
}
export const updateServiceRecordReceiptRef: UpdateServiceRecordReceiptRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
updateServiceRecordReceipt(dc: DataConnect, vars: UpdateServiceRecordReceiptVariables): MutationPromise<UpdateServiceRecordReceiptData, UpdateServiceRecordReceiptVariables>;

interface UpdateServiceRecordReceiptRef {
  ...
  (dc: DataConnect, vars: UpdateServiceRecordReceiptVariables): MutationRef<UpdateServiceRecordReceiptData, UpdateServiceRecordReceiptVariables>;
}
export const updateServiceRecordReceiptRef: UpdateServiceRecordReceiptRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the updateServiceRecordReceiptRef:
```typescript
const name = updateServiceRecordReceiptRef.operationName;
console.log(name);
```

### Variables
The `UpdateServiceRecordReceipt` mutation requires an argument of type `UpdateServiceRecordReceiptVariables`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface UpdateServiceRecordReceiptVariables {
  id: UUIDString;
  receiptUrl: string;
}
```
### Return Type
Recall that executing the `UpdateServiceRecordReceipt` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `UpdateServiceRecordReceiptData`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface UpdateServiceRecordReceiptData {
  serviceRecord_update?: ServiceRecord_Key | null;
}
```
### Using `UpdateServiceRecordReceipt`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, updateServiceRecordReceipt, UpdateServiceRecordReceiptVariables } from '@dataconnect/generated';

// The `UpdateServiceRecordReceipt` mutation requires an argument of type `UpdateServiceRecordReceiptVariables`:
const updateServiceRecordReceiptVars: UpdateServiceRecordReceiptVariables = {
  id: ..., 
  receiptUrl: ..., 
};

// Call the `updateServiceRecordReceipt()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await updateServiceRecordReceipt(updateServiceRecordReceiptVars);
// Variables can be defined inline as well.
const { data } = await updateServiceRecordReceipt({ id: ..., receiptUrl: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await updateServiceRecordReceipt(dataConnect, updateServiceRecordReceiptVars);

console.log(data.serviceRecord_update);

// Or, you can use the `Promise` API.
updateServiceRecordReceipt(updateServiceRecordReceiptVars).then((response) => {
  const data = response.data;
  console.log(data.serviceRecord_update);
});
```

### Using `UpdateServiceRecordReceipt`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, updateServiceRecordReceiptRef, UpdateServiceRecordReceiptVariables } from '@dataconnect/generated';

// The `UpdateServiceRecordReceipt` mutation requires an argument of type `UpdateServiceRecordReceiptVariables`:
const updateServiceRecordReceiptVars: UpdateServiceRecordReceiptVariables = {
  id: ..., 
  receiptUrl: ..., 
};

// Call the `updateServiceRecordReceiptRef()` function to get a reference to the mutation.
const ref = updateServiceRecordReceiptRef(updateServiceRecordReceiptVars);
// Variables can be defined inline as well.
const ref = updateServiceRecordReceiptRef({ id: ..., receiptUrl: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = updateServiceRecordReceiptRef(dataConnect, updateServiceRecordReceiptVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.serviceRecord_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.serviceRecord_update);
});
```

## DeleteServiceRecord
You can execute the `DeleteServiceRecord` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect/index.d.ts](./index.d.ts):
```typescript
deleteServiceRecord(vars: DeleteServiceRecordVariables): MutationPromise<DeleteServiceRecordData, DeleteServiceRecordVariables>;

interface DeleteServiceRecordRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteServiceRecordVariables): MutationRef<DeleteServiceRecordData, DeleteServiceRecordVariables>;
}
export const deleteServiceRecordRef: DeleteServiceRecordRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
deleteServiceRecord(dc: DataConnect, vars: DeleteServiceRecordVariables): MutationPromise<DeleteServiceRecordData, DeleteServiceRecordVariables>;

interface DeleteServiceRecordRef {
  ...
  (dc: DataConnect, vars: DeleteServiceRecordVariables): MutationRef<DeleteServiceRecordData, DeleteServiceRecordVariables>;
}
export const deleteServiceRecordRef: DeleteServiceRecordRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the deleteServiceRecordRef:
```typescript
const name = deleteServiceRecordRef.operationName;
console.log(name);
```

### Variables
The `DeleteServiceRecord` mutation requires an argument of type `DeleteServiceRecordVariables`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface DeleteServiceRecordVariables {
  id: UUIDString;
}
```
### Return Type
Recall that executing the `DeleteServiceRecord` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `DeleteServiceRecordData`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface DeleteServiceRecordData {
  serviceRecord_delete?: ServiceRecord_Key | null;
}
```
### Using `DeleteServiceRecord`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, deleteServiceRecord, DeleteServiceRecordVariables } from '@dataconnect/generated';

// The `DeleteServiceRecord` mutation requires an argument of type `DeleteServiceRecordVariables`:
const deleteServiceRecordVars: DeleteServiceRecordVariables = {
  id: ..., 
};

// Call the `deleteServiceRecord()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await deleteServiceRecord(deleteServiceRecordVars);
// Variables can be defined inline as well.
const { data } = await deleteServiceRecord({ id: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await deleteServiceRecord(dataConnect, deleteServiceRecordVars);

console.log(data.serviceRecord_delete);

// Or, you can use the `Promise` API.
deleteServiceRecord(deleteServiceRecordVars).then((response) => {
  const data = response.data;
  console.log(data.serviceRecord_delete);
});
```

### Using `DeleteServiceRecord`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, deleteServiceRecordRef, DeleteServiceRecordVariables } from '@dataconnect/generated';

// The `DeleteServiceRecord` mutation requires an argument of type `DeleteServiceRecordVariables`:
const deleteServiceRecordVars: DeleteServiceRecordVariables = {
  id: ..., 
};

// Call the `deleteServiceRecordRef()` function to get a reference to the mutation.
const ref = deleteServiceRecordRef(deleteServiceRecordVars);
// Variables can be defined inline as well.
const ref = deleteServiceRecordRef({ id: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = deleteServiceRecordRef(dataConnect, deleteServiceRecordVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.serviceRecord_delete);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.serviceRecord_delete);
});
```

## CreateIncident
You can execute the `CreateIncident` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect/index.d.ts](./index.d.ts):
```typescript
createIncident(vars: CreateIncidentVariables): MutationPromise<CreateIncidentData, CreateIncidentVariables>;

interface CreateIncidentRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateIncidentVariables): MutationRef<CreateIncidentData, CreateIncidentVariables>;
}
export const createIncidentRef: CreateIncidentRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createIncident(dc: DataConnect, vars: CreateIncidentVariables): MutationPromise<CreateIncidentData, CreateIncidentVariables>;

interface CreateIncidentRef {
  ...
  (dc: DataConnect, vars: CreateIncidentVariables): MutationRef<CreateIncidentData, CreateIncidentVariables>;
}
export const createIncidentRef: CreateIncidentRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createIncidentRef:
```typescript
const name = createIncidentRef.operationName;
console.log(name);
```

### Variables
The `CreateIncident` mutation requires an argument of type `CreateIncidentVariables`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface CreateIncidentVariables {
  rickshawPlateNumber: string;
  operatorId?: UUIDString | null;
  type: string;
  description: string;
  incidentDate: DateString;
  location?: string | null;
  costIncurred?: number | null;
}
```
### Return Type
Recall that executing the `CreateIncident` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreateIncidentData`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreateIncidentData {
  incident_insert: Incident_Key;
}
```
### Using `CreateIncident`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createIncident, CreateIncidentVariables } from '@dataconnect/generated';

// The `CreateIncident` mutation requires an argument of type `CreateIncidentVariables`:
const createIncidentVars: CreateIncidentVariables = {
  rickshawPlateNumber: ..., 
  operatorId: ..., // optional
  type: ..., 
  description: ..., 
  incidentDate: ..., 
  location: ..., // optional
  costIncurred: ..., // optional
};

// Call the `createIncident()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createIncident(createIncidentVars);
// Variables can be defined inline as well.
const { data } = await createIncident({ rickshawPlateNumber: ..., operatorId: ..., type: ..., description: ..., incidentDate: ..., location: ..., costIncurred: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createIncident(dataConnect, createIncidentVars);

console.log(data.incident_insert);

// Or, you can use the `Promise` API.
createIncident(createIncidentVars).then((response) => {
  const data = response.data;
  console.log(data.incident_insert);
});
```

### Using `CreateIncident`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createIncidentRef, CreateIncidentVariables } from '@dataconnect/generated';

// The `CreateIncident` mutation requires an argument of type `CreateIncidentVariables`:
const createIncidentVars: CreateIncidentVariables = {
  rickshawPlateNumber: ..., 
  operatorId: ..., // optional
  type: ..., 
  description: ..., 
  incidentDate: ..., 
  location: ..., // optional
  costIncurred: ..., // optional
};

// Call the `createIncidentRef()` function to get a reference to the mutation.
const ref = createIncidentRef(createIncidentVars);
// Variables can be defined inline as well.
const ref = createIncidentRef({ rickshawPlateNumber: ..., operatorId: ..., type: ..., description: ..., incidentDate: ..., location: ..., costIncurred: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createIncidentRef(dataConnect, createIncidentVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.incident_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.incident_insert);
});
```

## UpdateIncident
You can execute the `UpdateIncident` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect/index.d.ts](./index.d.ts):
```typescript
updateIncident(vars: UpdateIncidentVariables): MutationPromise<UpdateIncidentData, UpdateIncidentVariables>;

interface UpdateIncidentRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateIncidentVariables): MutationRef<UpdateIncidentData, UpdateIncidentVariables>;
}
export const updateIncidentRef: UpdateIncidentRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
updateIncident(dc: DataConnect, vars: UpdateIncidentVariables): MutationPromise<UpdateIncidentData, UpdateIncidentVariables>;

interface UpdateIncidentRef {
  ...
  (dc: DataConnect, vars: UpdateIncidentVariables): MutationRef<UpdateIncidentData, UpdateIncidentVariables>;
}
export const updateIncidentRef: UpdateIncidentRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the updateIncidentRef:
```typescript
const name = updateIncidentRef.operationName;
console.log(name);
```

### Variables
The `UpdateIncident` mutation requires an argument of type `UpdateIncidentVariables`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface UpdateIncidentVariables {
  id: UUIDString;
  type?: string | null;
  description?: string | null;
  location?: string | null;
  costIncurred?: number | null;
  incidentDate?: DateString | null;
}
```
### Return Type
Recall that executing the `UpdateIncident` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `UpdateIncidentData`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface UpdateIncidentData {
  incident_update?: Incident_Key | null;
}
```
### Using `UpdateIncident`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, updateIncident, UpdateIncidentVariables } from '@dataconnect/generated';

// The `UpdateIncident` mutation requires an argument of type `UpdateIncidentVariables`:
const updateIncidentVars: UpdateIncidentVariables = {
  id: ..., 
  type: ..., // optional
  description: ..., // optional
  location: ..., // optional
  costIncurred: ..., // optional
  incidentDate: ..., // optional
};

// Call the `updateIncident()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await updateIncident(updateIncidentVars);
// Variables can be defined inline as well.
const { data } = await updateIncident({ id: ..., type: ..., description: ..., location: ..., costIncurred: ..., incidentDate: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await updateIncident(dataConnect, updateIncidentVars);

console.log(data.incident_update);

// Or, you can use the `Promise` API.
updateIncident(updateIncidentVars).then((response) => {
  const data = response.data;
  console.log(data.incident_update);
});
```

### Using `UpdateIncident`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, updateIncidentRef, UpdateIncidentVariables } from '@dataconnect/generated';

// The `UpdateIncident` mutation requires an argument of type `UpdateIncidentVariables`:
const updateIncidentVars: UpdateIncidentVariables = {
  id: ..., 
  type: ..., // optional
  description: ..., // optional
  location: ..., // optional
  costIncurred: ..., // optional
  incidentDate: ..., // optional
};

// Call the `updateIncidentRef()` function to get a reference to the mutation.
const ref = updateIncidentRef(updateIncidentVars);
// Variables can be defined inline as well.
const ref = updateIncidentRef({ id: ..., type: ..., description: ..., location: ..., costIncurred: ..., incidentDate: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = updateIncidentRef(dataConnect, updateIncidentVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.incident_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.incident_update);
});
```

## ResolveIncident
You can execute the `ResolveIncident` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect/index.d.ts](./index.d.ts):
```typescript
resolveIncident(vars: ResolveIncidentVariables): MutationPromise<ResolveIncidentData, ResolveIncidentVariables>;

interface ResolveIncidentRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: ResolveIncidentVariables): MutationRef<ResolveIncidentData, ResolveIncidentVariables>;
}
export const resolveIncidentRef: ResolveIncidentRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
resolveIncident(dc: DataConnect, vars: ResolveIncidentVariables): MutationPromise<ResolveIncidentData, ResolveIncidentVariables>;

interface ResolveIncidentRef {
  ...
  (dc: DataConnect, vars: ResolveIncidentVariables): MutationRef<ResolveIncidentData, ResolveIncidentVariables>;
}
export const resolveIncidentRef: ResolveIncidentRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the resolveIncidentRef:
```typescript
const name = resolveIncidentRef.operationName;
console.log(name);
```

### Variables
The `ResolveIncident` mutation requires an argument of type `ResolveIncidentVariables`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface ResolveIncidentVariables {
  id: UUIDString;
  costIncurred?: number | null;
}
```
### Return Type
Recall that executing the `ResolveIncident` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `ResolveIncidentData`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface ResolveIncidentData {
  incident_update?: Incident_Key | null;
}
```
### Using `ResolveIncident`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, resolveIncident, ResolveIncidentVariables } from '@dataconnect/generated';

// The `ResolveIncident` mutation requires an argument of type `ResolveIncidentVariables`:
const resolveIncidentVars: ResolveIncidentVariables = {
  id: ..., 
  costIncurred: ..., // optional
};

// Call the `resolveIncident()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await resolveIncident(resolveIncidentVars);
// Variables can be defined inline as well.
const { data } = await resolveIncident({ id: ..., costIncurred: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await resolveIncident(dataConnect, resolveIncidentVars);

console.log(data.incident_update);

// Or, you can use the `Promise` API.
resolveIncident(resolveIncidentVars).then((response) => {
  const data = response.data;
  console.log(data.incident_update);
});
```

### Using `ResolveIncident`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, resolveIncidentRef, ResolveIncidentVariables } from '@dataconnect/generated';

// The `ResolveIncident` mutation requires an argument of type `ResolveIncidentVariables`:
const resolveIncidentVars: ResolveIncidentVariables = {
  id: ..., 
  costIncurred: ..., // optional
};

// Call the `resolveIncidentRef()` function to get a reference to the mutation.
const ref = resolveIncidentRef(resolveIncidentVars);
// Variables can be defined inline as well.
const ref = resolveIncidentRef({ id: ..., costIncurred: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = resolveIncidentRef(dataConnect, resolveIncidentVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.incident_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.incident_update);
});
```

## ReopenIncident
You can execute the `ReopenIncident` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect/index.d.ts](./index.d.ts):
```typescript
reopenIncident(vars: ReopenIncidentVariables): MutationPromise<ReopenIncidentData, ReopenIncidentVariables>;

interface ReopenIncidentRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: ReopenIncidentVariables): MutationRef<ReopenIncidentData, ReopenIncidentVariables>;
}
export const reopenIncidentRef: ReopenIncidentRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
reopenIncident(dc: DataConnect, vars: ReopenIncidentVariables): MutationPromise<ReopenIncidentData, ReopenIncidentVariables>;

interface ReopenIncidentRef {
  ...
  (dc: DataConnect, vars: ReopenIncidentVariables): MutationRef<ReopenIncidentData, ReopenIncidentVariables>;
}
export const reopenIncidentRef: ReopenIncidentRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the reopenIncidentRef:
```typescript
const name = reopenIncidentRef.operationName;
console.log(name);
```

### Variables
The `ReopenIncident` mutation requires an argument of type `ReopenIncidentVariables`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface ReopenIncidentVariables {
  id: UUIDString;
}
```
### Return Type
Recall that executing the `ReopenIncident` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `ReopenIncidentData`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface ReopenIncidentData {
  incident_update?: Incident_Key | null;
}
```
### Using `ReopenIncident`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, reopenIncident, ReopenIncidentVariables } from '@dataconnect/generated';

// The `ReopenIncident` mutation requires an argument of type `ReopenIncidentVariables`:
const reopenIncidentVars: ReopenIncidentVariables = {
  id: ..., 
};

// Call the `reopenIncident()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await reopenIncident(reopenIncidentVars);
// Variables can be defined inline as well.
const { data } = await reopenIncident({ id: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await reopenIncident(dataConnect, reopenIncidentVars);

console.log(data.incident_update);

// Or, you can use the `Promise` API.
reopenIncident(reopenIncidentVars).then((response) => {
  const data = response.data;
  console.log(data.incident_update);
});
```

### Using `ReopenIncident`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, reopenIncidentRef, ReopenIncidentVariables } from '@dataconnect/generated';

// The `ReopenIncident` mutation requires an argument of type `ReopenIncidentVariables`:
const reopenIncidentVars: ReopenIncidentVariables = {
  id: ..., 
};

// Call the `reopenIncidentRef()` function to get a reference to the mutation.
const ref = reopenIncidentRef(reopenIncidentVars);
// Variables can be defined inline as well.
const ref = reopenIncidentRef({ id: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = reopenIncidentRef(dataConnect, reopenIncidentVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.incident_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.incident_update);
});
```

## DeleteIncident
You can execute the `DeleteIncident` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect/index.d.ts](./index.d.ts):
```typescript
deleteIncident(vars: DeleteIncidentVariables): MutationPromise<DeleteIncidentData, DeleteIncidentVariables>;

interface DeleteIncidentRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteIncidentVariables): MutationRef<DeleteIncidentData, DeleteIncidentVariables>;
}
export const deleteIncidentRef: DeleteIncidentRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
deleteIncident(dc: DataConnect, vars: DeleteIncidentVariables): MutationPromise<DeleteIncidentData, DeleteIncidentVariables>;

interface DeleteIncidentRef {
  ...
  (dc: DataConnect, vars: DeleteIncidentVariables): MutationRef<DeleteIncidentData, DeleteIncidentVariables>;
}
export const deleteIncidentRef: DeleteIncidentRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the deleteIncidentRef:
```typescript
const name = deleteIncidentRef.operationName;
console.log(name);
```

### Variables
The `DeleteIncident` mutation requires an argument of type `DeleteIncidentVariables`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface DeleteIncidentVariables {
  id: UUIDString;
}
```
### Return Type
Recall that executing the `DeleteIncident` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `DeleteIncidentData`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface DeleteIncidentData {
  incident_delete?: Incident_Key | null;
}
```
### Using `DeleteIncident`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, deleteIncident, DeleteIncidentVariables } from '@dataconnect/generated';

// The `DeleteIncident` mutation requires an argument of type `DeleteIncidentVariables`:
const deleteIncidentVars: DeleteIncidentVariables = {
  id: ..., 
};

// Call the `deleteIncident()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await deleteIncident(deleteIncidentVars);
// Variables can be defined inline as well.
const { data } = await deleteIncident({ id: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await deleteIncident(dataConnect, deleteIncidentVars);

console.log(data.incident_delete);

// Or, you can use the `Promise` API.
deleteIncident(deleteIncidentVars).then((response) => {
  const data = response.data;
  console.log(data.incident_delete);
});
```

### Using `DeleteIncident`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, deleteIncidentRef, DeleteIncidentVariables } from '@dataconnect/generated';

// The `DeleteIncident` mutation requires an argument of type `DeleteIncidentVariables`:
const deleteIncidentVars: DeleteIncidentVariables = {
  id: ..., 
};

// Call the `deleteIncidentRef()` function to get a reference to the mutation.
const ref = deleteIncidentRef(deleteIncidentVars);
// Variables can be defined inline as well.
const ref = deleteIncidentRef({ id: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = deleteIncidentRef(dataConnect, deleteIncidentVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.incident_delete);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.incident_delete);
});
```

