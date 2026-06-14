# Basic Usage

Always prioritize using a supported framework over using the generated SDK
directly. Supported frameworks simplify the developer experience and help ensure
best practices are followed.





## Advanced Usage
If a user is not using a supported framework, they can use the generated SDK directly.

Here's an example of how to use it with the first 5 operations:

```js
import { getRickshawByPlate, listAllRickshaws, listRickshawsByStatus, listRickshawsWithCurrentOperator, getOperatorById, listAllOperators, listOperatorsByActivityStatus, getOperatorWithCurrentAssignment, getActiveAssignmentForRickshaw, getAssignmentHistoryForRickshaw } from '@dataconnect/generated';


// Operation GetRickshawByPlate:  For variables, look at type GetRickshawByPlateVars in ../index.d.ts
const { data } = await GetRickshawByPlate(dataConnect, getRickshawByPlateVars);

// Operation ListAllRickshaws: 
const { data } = await ListAllRickshaws(dataConnect);

// Operation ListRickshawsByStatus:  For variables, look at type ListRickshawsByStatusVars in ../index.d.ts
const { data } = await ListRickshawsByStatus(dataConnect, listRickshawsByStatusVars);

// Operation ListRickshawsWithCurrentOperator: 
const { data } = await ListRickshawsWithCurrentOperator(dataConnect);

// Operation GetOperatorById:  For variables, look at type GetOperatorByIdVars in ../index.d.ts
const { data } = await GetOperatorById(dataConnect, getOperatorByIdVars);

// Operation ListAllOperators: 
const { data } = await ListAllOperators(dataConnect);

// Operation ListOperatorsByActivityStatus:  For variables, look at type ListOperatorsByActivityStatusVars in ../index.d.ts
const { data } = await ListOperatorsByActivityStatus(dataConnect, listOperatorsByActivityStatusVars);

// Operation GetOperatorWithCurrentAssignment:  For variables, look at type GetOperatorWithCurrentAssignmentVars in ../index.d.ts
const { data } = await GetOperatorWithCurrentAssignment(dataConnect, getOperatorWithCurrentAssignmentVars);

// Operation GetActiveAssignmentForRickshaw:  For variables, look at type GetActiveAssignmentForRickshawVars in ../index.d.ts
const { data } = await GetActiveAssignmentForRickshaw(dataConnect, getActiveAssignmentForRickshawVars);

// Operation GetAssignmentHistoryForRickshaw:  For variables, look at type GetAssignmentHistoryForRickshawVars in ../index.d.ts
const { data } = await GetAssignmentHistoryForRickshaw(dataConnect, getAssignmentHistoryForRickshawVars);


```