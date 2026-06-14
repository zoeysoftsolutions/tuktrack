const { queryRef, executeQuery, validateArgsWithOptions, mutationRef, executeMutation, validateArgs } = require('firebase/data-connect');

const connectorConfig = {
  connector: 'default',
  service: 'rickshaw-management-app-31c1e-service',
  location: 'us-east4'
};
exports.connectorConfig = connectorConfig;

const getRickshawByPlateRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'GetRickshawByPlate', inputVars);
}
getRickshawByPlateRef.operationName = 'GetRickshawByPlate';
exports.getRickshawByPlateRef = getRickshawByPlateRef;

exports.getRickshawByPlate = function getRickshawByPlate(dcOrVars, varsOrOptions, options) {
  
  const { dc: dcInstance, vars: inputVars, options: inputOpts } = validateArgsWithOptions(connectorConfig, dcOrVars, varsOrOptions, options, true, true);
  return executeQuery(getRickshawByPlateRef(dcInstance, inputVars), inputOpts && { fetchPolicy: inputOpts.fetchPolicy });
}
;

const listAllRickshawsRef = (dc) => {
  const { dc: dcInstance} = validateArgs(connectorConfig, dc, undefined);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'ListAllRickshaws');
}
listAllRickshawsRef.operationName = 'ListAllRickshaws';
exports.listAllRickshawsRef = listAllRickshawsRef;

exports.listAllRickshaws = function listAllRickshaws(dcOrOptions, options) {
  
  const { dc: dcInstance, vars: inputVars, options: inputOpts } = validateArgsWithOptions(connectorConfig, dcOrOptions, options, undefined,false, false);
  return executeQuery(listAllRickshawsRef(dcInstance, inputVars), inputOpts && { fetchPolicy: inputOpts.fetchPolicy });
}
;

const listRickshawsByStatusRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'ListRickshawsByStatus', inputVars);
}
listRickshawsByStatusRef.operationName = 'ListRickshawsByStatus';
exports.listRickshawsByStatusRef = listRickshawsByStatusRef;

exports.listRickshawsByStatus = function listRickshawsByStatus(dcOrVars, varsOrOptions, options) {
  
  const { dc: dcInstance, vars: inputVars, options: inputOpts } = validateArgsWithOptions(connectorConfig, dcOrVars, varsOrOptions, options, true, true);
  return executeQuery(listRickshawsByStatusRef(dcInstance, inputVars), inputOpts && { fetchPolicy: inputOpts.fetchPolicy });
}
;

const listRickshawsWithCurrentOperatorRef = (dc) => {
  const { dc: dcInstance} = validateArgs(connectorConfig, dc, undefined);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'ListRickshawsWithCurrentOperator');
}
listRickshawsWithCurrentOperatorRef.operationName = 'ListRickshawsWithCurrentOperator';
exports.listRickshawsWithCurrentOperatorRef = listRickshawsWithCurrentOperatorRef;

exports.listRickshawsWithCurrentOperator = function listRickshawsWithCurrentOperator(dcOrOptions, options) {
  
  const { dc: dcInstance, vars: inputVars, options: inputOpts } = validateArgsWithOptions(connectorConfig, dcOrOptions, options, undefined,false, false);
  return executeQuery(listRickshawsWithCurrentOperatorRef(dcInstance, inputVars), inputOpts && { fetchPolicy: inputOpts.fetchPolicy });
}
;

const getOperatorByIdRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'GetOperatorById', inputVars);
}
getOperatorByIdRef.operationName = 'GetOperatorById';
exports.getOperatorByIdRef = getOperatorByIdRef;

exports.getOperatorById = function getOperatorById(dcOrVars, varsOrOptions, options) {
  
  const { dc: dcInstance, vars: inputVars, options: inputOpts } = validateArgsWithOptions(connectorConfig, dcOrVars, varsOrOptions, options, true, true);
  return executeQuery(getOperatorByIdRef(dcInstance, inputVars), inputOpts && { fetchPolicy: inputOpts.fetchPolicy });
}
;

const listAllOperatorsRef = (dc) => {
  const { dc: dcInstance} = validateArgs(connectorConfig, dc, undefined);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'ListAllOperators');
}
listAllOperatorsRef.operationName = 'ListAllOperators';
exports.listAllOperatorsRef = listAllOperatorsRef;

exports.listAllOperators = function listAllOperators(dcOrOptions, options) {
  
  const { dc: dcInstance, vars: inputVars, options: inputOpts } = validateArgsWithOptions(connectorConfig, dcOrOptions, options, undefined,false, false);
  return executeQuery(listAllOperatorsRef(dcInstance, inputVars), inputOpts && { fetchPolicy: inputOpts.fetchPolicy });
}
;

const listOperatorsByActivityStatusRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'ListOperatorsByActivityStatus', inputVars);
}
listOperatorsByActivityStatusRef.operationName = 'ListOperatorsByActivityStatus';
exports.listOperatorsByActivityStatusRef = listOperatorsByActivityStatusRef;

exports.listOperatorsByActivityStatus = function listOperatorsByActivityStatus(dcOrVars, varsOrOptions, options) {
  
  const { dc: dcInstance, vars: inputVars, options: inputOpts } = validateArgsWithOptions(connectorConfig, dcOrVars, varsOrOptions, options, true, true);
  return executeQuery(listOperatorsByActivityStatusRef(dcInstance, inputVars), inputOpts && { fetchPolicy: inputOpts.fetchPolicy });
}
;

const getOperatorWithCurrentAssignmentRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'GetOperatorWithCurrentAssignment', inputVars);
}
getOperatorWithCurrentAssignmentRef.operationName = 'GetOperatorWithCurrentAssignment';
exports.getOperatorWithCurrentAssignmentRef = getOperatorWithCurrentAssignmentRef;

exports.getOperatorWithCurrentAssignment = function getOperatorWithCurrentAssignment(dcOrVars, varsOrOptions, options) {
  
  const { dc: dcInstance, vars: inputVars, options: inputOpts } = validateArgsWithOptions(connectorConfig, dcOrVars, varsOrOptions, options, true, true);
  return executeQuery(getOperatorWithCurrentAssignmentRef(dcInstance, inputVars), inputOpts && { fetchPolicy: inputOpts.fetchPolicy });
}
;

const getActiveAssignmentForRickshawRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'GetActiveAssignmentForRickshaw', inputVars);
}
getActiveAssignmentForRickshawRef.operationName = 'GetActiveAssignmentForRickshaw';
exports.getActiveAssignmentForRickshawRef = getActiveAssignmentForRickshawRef;

exports.getActiveAssignmentForRickshaw = function getActiveAssignmentForRickshaw(dcOrVars, varsOrOptions, options) {
  
  const { dc: dcInstance, vars: inputVars, options: inputOpts } = validateArgsWithOptions(connectorConfig, dcOrVars, varsOrOptions, options, true, true);
  return executeQuery(getActiveAssignmentForRickshawRef(dcInstance, inputVars), inputOpts && { fetchPolicy: inputOpts.fetchPolicy });
}
;

const getAssignmentHistoryForRickshawRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'GetAssignmentHistoryForRickshaw', inputVars);
}
getAssignmentHistoryForRickshawRef.operationName = 'GetAssignmentHistoryForRickshaw';
exports.getAssignmentHistoryForRickshawRef = getAssignmentHistoryForRickshawRef;

exports.getAssignmentHistoryForRickshaw = function getAssignmentHistoryForRickshaw(dcOrVars, varsOrOptions, options) {
  
  const { dc: dcInstance, vars: inputVars, options: inputOpts } = validateArgsWithOptions(connectorConfig, dcOrVars, varsOrOptions, options, true, true);
  return executeQuery(getAssignmentHistoryForRickshawRef(dcInstance, inputVars), inputOpts && { fetchPolicy: inputOpts.fetchPolicy });
}
;

const getActiveAssignmentForOperatorRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'GetActiveAssignmentForOperator', inputVars);
}
getActiveAssignmentForOperatorRef.operationName = 'GetActiveAssignmentForOperator';
exports.getActiveAssignmentForOperatorRef = getActiveAssignmentForOperatorRef;

exports.getActiveAssignmentForOperator = function getActiveAssignmentForOperator(dcOrVars, varsOrOptions, options) {
  
  const { dc: dcInstance, vars: inputVars, options: inputOpts } = validateArgsWithOptions(connectorConfig, dcOrVars, varsOrOptions, options, true, true);
  return executeQuery(getActiveAssignmentForOperatorRef(dcInstance, inputVars), inputOpts && { fetchPolicy: inputOpts.fetchPolicy });
}
;

const listRemittancesByRickshawAndDateRangeRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'ListRemittancesByRickshawAndDateRange', inputVars);
}
listRemittancesByRickshawAndDateRangeRef.operationName = 'ListRemittancesByRickshawAndDateRange';
exports.listRemittancesByRickshawAndDateRangeRef = listRemittancesByRickshawAndDateRangeRef;

exports.listRemittancesByRickshawAndDateRange = function listRemittancesByRickshawAndDateRange(dcOrVars, varsOrOptions, options) {
  
  const { dc: dcInstance, vars: inputVars, options: inputOpts } = validateArgsWithOptions(connectorConfig, dcOrVars, varsOrOptions, options, true, true);
  return executeQuery(listRemittancesByRickshawAndDateRangeRef(dcInstance, inputVars), inputOpts && { fetchPolicy: inputOpts.fetchPolicy });
}
;

const listAllRemittancesInDateRangeRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'ListAllRemittancesInDateRange', inputVars);
}
listAllRemittancesInDateRangeRef.operationName = 'ListAllRemittancesInDateRange';
exports.listAllRemittancesInDateRangeRef = listAllRemittancesInDateRangeRef;

exports.listAllRemittancesInDateRange = function listAllRemittancesInDateRange(dcOrVars, varsOrOptions, options) {
  
  const { dc: dcInstance, vars: inputVars, options: inputOpts } = validateArgsWithOptions(connectorConfig, dcOrVars, varsOrOptions, options, true, true);
  return executeQuery(listAllRemittancesInDateRangeRef(dcInstance, inputVars), inputOpts && { fetchPolicy: inputOpts.fetchPolicy });
}
;

const getTodayRemittancesRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'GetTodayRemittances', inputVars);
}
getTodayRemittancesRef.operationName = 'GetTodayRemittances';
exports.getTodayRemittancesRef = getTodayRemittancesRef;

exports.getTodayRemittances = function getTodayRemittances(dcOrVars, varsOrOptions, options) {
  
  const { dc: dcInstance, vars: inputVars, options: inputOpts } = validateArgsWithOptions(connectorConfig, dcOrVars, varsOrOptions, options, true, true);
  return executeQuery(getTodayRemittancesRef(dcInstance, inputVars), inputOpts && { fetchPolicy: inputOpts.fetchPolicy });
}
;

const getRemittanceShortfallsRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'GetRemittanceShortfalls', inputVars);
}
getRemittanceShortfallsRef.operationName = 'GetRemittanceShortfalls';
exports.getRemittanceShortfallsRef = getRemittanceShortfallsRef;

exports.getRemittanceShortfalls = function getRemittanceShortfalls(dcOrVars, varsOrOptions, options) {
  
  const { dc: dcInstance, vars: inputVars, options: inputOpts } = validateArgsWithOptions(connectorConfig, dcOrVars, varsOrOptions, options, true, true);
  return executeQuery(getRemittanceShortfallsRef(dcInstance, inputVars), inputOpts && { fetchPolicy: inputOpts.fetchPolicy });
}
;

const getActiveScheduleForDateRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'GetActiveScheduleForDate', inputVars);
}
getActiveScheduleForDateRef.operationName = 'GetActiveScheduleForDate';
exports.getActiveScheduleForDateRef = getActiveScheduleForDateRef;

exports.getActiveScheduleForDate = function getActiveScheduleForDate(dcOrVars, varsOrOptions, options) {
  
  const { dc: dcInstance, vars: inputVars, options: inputOpts } = validateArgsWithOptions(connectorConfig, dcOrVars, varsOrOptions, options, true, true);
  return executeQuery(getActiveScheduleForDateRef(dcInstance, inputVars), inputOpts && { fetchPolicy: inputOpts.fetchPolicy });
}
;

const listAllRemittanceSchedulesRef = (dc) => {
  const { dc: dcInstance} = validateArgs(connectorConfig, dc, undefined);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'ListAllRemittanceSchedules');
}
listAllRemittanceSchedulesRef.operationName = 'ListAllRemittanceSchedules';
exports.listAllRemittanceSchedulesRef = listAllRemittanceSchedulesRef;

exports.listAllRemittanceSchedules = function listAllRemittanceSchedules(dcOrOptions, options) {
  
  const { dc: dcInstance, vars: inputVars, options: inputOpts } = validateArgsWithOptions(connectorConfig, dcOrOptions, options, undefined,false, false);
  return executeQuery(listAllRemittanceSchedulesRef(dcInstance, inputVars), inputOpts && { fetchPolicy: inputOpts.fetchPolicy });
}
;

const listWaiversByRickshawRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'ListWaiversByRickshaw', inputVars);
}
listWaiversByRickshawRef.operationName = 'ListWaiversByRickshaw';
exports.listWaiversByRickshawRef = listWaiversByRickshawRef;

exports.listWaiversByRickshaw = function listWaiversByRickshaw(dcOrVars, varsOrOptions, options) {
  
  const { dc: dcInstance, vars: inputVars, options: inputOpts } = validateArgsWithOptions(connectorConfig, dcOrVars, varsOrOptions, options, true, true);
  return executeQuery(listWaiversByRickshawRef(dcInstance, inputVars), inputOpts && { fetchPolicy: inputOpts.fetchPolicy });
}
;

const checkWaiverForRickshawOnDateRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'CheckWaiverForRickshawOnDate', inputVars);
}
checkWaiverForRickshawOnDateRef.operationName = 'CheckWaiverForRickshawOnDate';
exports.checkWaiverForRickshawOnDateRef = checkWaiverForRickshawOnDateRef;

exports.checkWaiverForRickshawOnDate = function checkWaiverForRickshawOnDate(dcOrVars, varsOrOptions, options) {
  
  const { dc: dcInstance, vars: inputVars, options: inputOpts } = validateArgsWithOptions(connectorConfig, dcOrVars, varsOrOptions, options, true, true);
  return executeQuery(checkWaiverForRickshawOnDateRef(dcInstance, inputVars), inputOpts && { fetchPolicy: inputOpts.fetchPolicy });
}
;

const listAllHolidaysRef = (dc) => {
  const { dc: dcInstance} = validateArgs(connectorConfig, dc, undefined);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'ListAllHolidays');
}
listAllHolidaysRef.operationName = 'ListAllHolidays';
exports.listAllHolidaysRef = listAllHolidaysRef;

exports.listAllHolidays = function listAllHolidays(dcOrOptions, options) {
  
  const { dc: dcInstance, vars: inputVars, options: inputOpts } = validateArgsWithOptions(connectorConfig, dcOrOptions, options, undefined,false, false);
  return executeQuery(listAllHolidaysRef(dcInstance, inputVars), inputOpts && { fetchPolicy: inputOpts.fetchPolicy });
}
;

const getHolidayByDateRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'GetHolidayByDate', inputVars);
}
getHolidayByDateRef.operationName = 'GetHolidayByDate';
exports.getHolidayByDateRef = getHolidayByDateRef;

exports.getHolidayByDate = function getHolidayByDate(dcOrVars, varsOrOptions, options) {
  
  const { dc: dcInstance, vars: inputVars, options: inputOpts } = validateArgsWithOptions(connectorConfig, dcOrVars, varsOrOptions, options, true, true);
  return executeQuery(getHolidayByDateRef(dcInstance, inputVars), inputOpts && { fetchPolicy: inputOpts.fetchPolicy });
}
;

const listUpcomingHolidaysRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'ListUpcomingHolidays', inputVars);
}
listUpcomingHolidaysRef.operationName = 'ListUpcomingHolidays';
exports.listUpcomingHolidaysRef = listUpcomingHolidaysRef;

exports.listUpcomingHolidays = function listUpcomingHolidays(dcOrVars, varsOrOptions, options) {
  
  const { dc: dcInstance, vars: inputVars, options: inputOpts } = validateArgsWithOptions(connectorConfig, dcOrVars, varsOrOptions, options, true, true);
  return executeQuery(listUpcomingHolidaysRef(dcInstance, inputVars), inputOpts && { fetchPolicy: inputOpts.fetchPolicy });
}
;

const listAllExpensesRef = (dc) => {
  const { dc: dcInstance} = validateArgs(connectorConfig, dc, undefined);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'ListAllExpenses');
}
listAllExpensesRef.operationName = 'ListAllExpenses';
exports.listAllExpensesRef = listAllExpensesRef;

exports.listAllExpenses = function listAllExpenses(dcOrOptions, options) {
  
  const { dc: dcInstance, vars: inputVars, options: inputOpts } = validateArgsWithOptions(connectorConfig, dcOrOptions, options, undefined,false, false);
  return executeQuery(listAllExpensesRef(dcInstance, inputVars), inputOpts && { fetchPolicy: inputOpts.fetchPolicy });
}
;

const listExpensesByRickshawRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'ListExpensesByRickshaw', inputVars);
}
listExpensesByRickshawRef.operationName = 'ListExpensesByRickshaw';
exports.listExpensesByRickshawRef = listExpensesByRickshawRef;

exports.listExpensesByRickshaw = function listExpensesByRickshaw(dcOrVars, varsOrOptions, options) {
  
  const { dc: dcInstance, vars: inputVars, options: inputOpts } = validateArgsWithOptions(connectorConfig, dcOrVars, varsOrOptions, options, true, true);
  return executeQuery(listExpensesByRickshawRef(dcInstance, inputVars), inputOpts && { fetchPolicy: inputOpts.fetchPolicy });
}
;

const listExpensesByCategoryRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'ListExpensesByCategory', inputVars);
}
listExpensesByCategoryRef.operationName = 'ListExpensesByCategory';
exports.listExpensesByCategoryRef = listExpensesByCategoryRef;

exports.listExpensesByCategory = function listExpensesByCategory(dcOrVars, varsOrOptions, options) {
  
  const { dc: dcInstance, vars: inputVars, options: inputOpts } = validateArgsWithOptions(connectorConfig, dcOrVars, varsOrOptions, options, true, true);
  return executeQuery(listExpensesByCategoryRef(dcInstance, inputVars), inputOpts && { fetchPolicy: inputOpts.fetchPolicy });
}
;

const listExpensesByDateRangeRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'ListExpensesByDateRange', inputVars);
}
listExpensesByDateRangeRef.operationName = 'ListExpensesByDateRange';
exports.listExpensesByDateRangeRef = listExpensesByDateRangeRef;

exports.listExpensesByDateRange = function listExpensesByDateRange(dcOrVars, varsOrOptions, options) {
  
  const { dc: dcInstance, vars: inputVars, options: inputOpts } = validateArgsWithOptions(connectorConfig, dcOrVars, varsOrOptions, options, true, true);
  return executeQuery(listExpensesByDateRangeRef(dcInstance, inputVars), inputOpts && { fetchPolicy: inputOpts.fetchPolicy });
}
;

const listServiceRecordsByRickshawRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'ListServiceRecordsByRickshaw', inputVars);
}
listServiceRecordsByRickshawRef.operationName = 'ListServiceRecordsByRickshaw';
exports.listServiceRecordsByRickshawRef = listServiceRecordsByRickshawRef;

exports.listServiceRecordsByRickshaw = function listServiceRecordsByRickshaw(dcOrVars, varsOrOptions, options) {
  
  const { dc: dcInstance, vars: inputVars, options: inputOpts } = validateArgsWithOptions(connectorConfig, dcOrVars, varsOrOptions, options, true, true);
  return executeQuery(listServiceRecordsByRickshawRef(dcInstance, inputVars), inputOpts && { fetchPolicy: inputOpts.fetchPolicy });
}
;

const listServiceRecordsByDateRangeRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'ListServiceRecordsByDateRange', inputVars);
}
listServiceRecordsByDateRangeRef.operationName = 'ListServiceRecordsByDateRange';
exports.listServiceRecordsByDateRangeRef = listServiceRecordsByDateRangeRef;

exports.listServiceRecordsByDateRange = function listServiceRecordsByDateRange(dcOrVars, varsOrOptions, options) {
  
  const { dc: dcInstance, vars: inputVars, options: inputOpts } = validateArgsWithOptions(connectorConfig, dcOrVars, varsOrOptions, options, true, true);
  return executeQuery(listServiceRecordsByDateRangeRef(dcInstance, inputVars), inputOpts && { fetchPolicy: inputOpts.fetchPolicy });
}
;

const getLastServiceForRickshawRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'GetLastServiceForRickshaw', inputVars);
}
getLastServiceForRickshawRef.operationName = 'GetLastServiceForRickshaw';
exports.getLastServiceForRickshawRef = getLastServiceForRickshawRef;

exports.getLastServiceForRickshaw = function getLastServiceForRickshaw(dcOrVars, varsOrOptions, options) {
  
  const { dc: dcInstance, vars: inputVars, options: inputOpts } = validateArgsWithOptions(connectorConfig, dcOrVars, varsOrOptions, options, true, true);
  return executeQuery(getLastServiceForRickshawRef(dcInstance, inputVars), inputOpts && { fetchPolicy: inputOpts.fetchPolicy });
}
;

const getCurrentInsuranceCoverForRickshawRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'GetCurrentInsuranceCoverForRickshaw', inputVars);
}
getCurrentInsuranceCoverForRickshawRef.operationName = 'GetCurrentInsuranceCoverForRickshaw';
exports.getCurrentInsuranceCoverForRickshawRef = getCurrentInsuranceCoverForRickshawRef;

exports.getCurrentInsuranceCoverForRickshaw = function getCurrentInsuranceCoverForRickshaw(dcOrVars, varsOrOptions, options) {
  
  const { dc: dcInstance, vars: inputVars, options: inputOpts } = validateArgsWithOptions(connectorConfig, dcOrVars, varsOrOptions, options, true, true);
  return executeQuery(getCurrentInsuranceCoverForRickshawRef(dcInstance, inputVars), inputOpts && { fetchPolicy: inputOpts.fetchPolicy });
}
;

const listAllInsuranceCoversRef = (dc) => {
  const { dc: dcInstance} = validateArgs(connectorConfig, dc, undefined);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'ListAllInsuranceCovers');
}
listAllInsuranceCoversRef.operationName = 'ListAllInsuranceCovers';
exports.listAllInsuranceCoversRef = listAllInsuranceCoversRef;

exports.listAllInsuranceCovers = function listAllInsuranceCovers(dcOrOptions, options) {
  
  const { dc: dcInstance, vars: inputVars, options: inputOpts } = validateArgsWithOptions(connectorConfig, dcOrOptions, options, undefined,false, false);
  return executeQuery(listAllInsuranceCoversRef(dcInstance, inputVars), inputOpts && { fetchPolicy: inputOpts.fetchPolicy });
}
;

const listInsuranceExpiringSoonRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'ListInsuranceExpiringSoon', inputVars);
}
listInsuranceExpiringSoonRef.operationName = 'ListInsuranceExpiringSoon';
exports.listInsuranceExpiringSoonRef = listInsuranceExpiringSoonRef;

exports.listInsuranceExpiringSoon = function listInsuranceExpiringSoon(dcOrVars, varsOrOptions, options) {
  
  const { dc: dcInstance, vars: inputVars, options: inputOpts } = validateArgsWithOptions(connectorConfig, dcOrVars, varsOrOptions, options, true, true);
  return executeQuery(listInsuranceExpiringSoonRef(dcInstance, inputVars), inputOpts && { fetchPolicy: inputOpts.fetchPolicy });
}
;

const listAllIncidentsRef = (dc) => {
  const { dc: dcInstance} = validateArgs(connectorConfig, dc, undefined);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'ListAllIncidents');
}
listAllIncidentsRef.operationName = 'ListAllIncidents';
exports.listAllIncidentsRef = listAllIncidentsRef;

exports.listAllIncidents = function listAllIncidents(dcOrOptions, options) {
  
  const { dc: dcInstance, vars: inputVars, options: inputOpts } = validateArgsWithOptions(connectorConfig, dcOrOptions, options, undefined,false, false);
  return executeQuery(listAllIncidentsRef(dcInstance, inputVars), inputOpts && { fetchPolicy: inputOpts.fetchPolicy });
}
;

const listIncidentsByRickshawRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'ListIncidentsByRickshaw', inputVars);
}
listIncidentsByRickshawRef.operationName = 'ListIncidentsByRickshaw';
exports.listIncidentsByRickshawRef = listIncidentsByRickshawRef;

exports.listIncidentsByRickshaw = function listIncidentsByRickshaw(dcOrVars, varsOrOptions, options) {
  
  const { dc: dcInstance, vars: inputVars, options: inputOpts } = validateArgsWithOptions(connectorConfig, dcOrVars, varsOrOptions, options, true, true);
  return executeQuery(listIncidentsByRickshawRef(dcInstance, inputVars), inputOpts && { fetchPolicy: inputOpts.fetchPolicy });
}
;

const listUnresolvedIncidentsRef = (dc) => {
  const { dc: dcInstance} = validateArgs(connectorConfig, dc, undefined);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'ListUnresolvedIncidents');
}
listUnresolvedIncidentsRef.operationName = 'ListUnresolvedIncidents';
exports.listUnresolvedIncidentsRef = listUnresolvedIncidentsRef;

exports.listUnresolvedIncidents = function listUnresolvedIncidents(dcOrOptions, options) {
  
  const { dc: dcInstance, vars: inputVars, options: inputOpts } = validateArgsWithOptions(connectorConfig, dcOrOptions, options, undefined,false, false);
  return executeQuery(listUnresolvedIncidentsRef(dcInstance, inputVars), inputOpts && { fetchPolicy: inputOpts.fetchPolicy });
}
;

const getUserByIdRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'GetUserById', inputVars);
}
getUserByIdRef.operationName = 'GetUserById';
exports.getUserByIdRef = getUserByIdRef;

exports.getUserById = function getUserById(dcOrVars, varsOrOptions, options) {
  
  const { dc: dcInstance, vars: inputVars, options: inputOpts } = validateArgsWithOptions(connectorConfig, dcOrVars, varsOrOptions, options, true, true);
  return executeQuery(getUserByIdRef(dcInstance, inputVars), inputOpts && { fetchPolicy: inputOpts.fetchPolicy });
}
;

const getUserByEmailRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'GetUserByEmail', inputVars);
}
getUserByEmailRef.operationName = 'GetUserByEmail';
exports.getUserByEmailRef = getUserByEmailRef;

exports.getUserByEmail = function getUserByEmail(dcOrVars, varsOrOptions, options) {
  
  const { dc: dcInstance, vars: inputVars, options: inputOpts } = validateArgsWithOptions(connectorConfig, dcOrVars, varsOrOptions, options, true, true);
  return executeQuery(getUserByEmailRef(dcInstance, inputVars), inputOpts && { fetchPolicy: inputOpts.fetchPolicy });
}
;

const listAllUsersRef = (dc) => {
  const { dc: dcInstance} = validateArgs(connectorConfig, dc, undefined);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'ListAllUsers');
}
listAllUsersRef.operationName = 'ListAllUsers';
exports.listAllUsersRef = listAllUsersRef;

exports.listAllUsers = function listAllUsers(dcOrOptions, options) {
  
  const { dc: dcInstance, vars: inputVars, options: inputOpts } = validateArgsWithOptions(connectorConfig, dcOrOptions, options, undefined,false, false);
  return executeQuery(listAllUsersRef(dcInstance, inputVars), inputOpts && { fetchPolicy: inputOpts.fetchPolicy });
}
;

const getDashboardFleetSummaryRef = (dc) => {
  const { dc: dcInstance} = validateArgs(connectorConfig, dc, undefined);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'GetDashboardFleetSummary');
}
getDashboardFleetSummaryRef.operationName = 'GetDashboardFleetSummary';
exports.getDashboardFleetSummaryRef = getDashboardFleetSummaryRef;

exports.getDashboardFleetSummary = function getDashboardFleetSummary(dcOrOptions, options) {
  
  const { dc: dcInstance, vars: inputVars, options: inputOpts } = validateArgsWithOptions(connectorConfig, dcOrOptions, options, undefined,false, false);
  return executeQuery(getDashboardFleetSummaryRef(dcInstance, inputVars), inputOpts && { fetchPolicy: inputOpts.fetchPolicy });
}
;

const getDashboardTodayRemittancesRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'GetDashboardTodayRemittances', inputVars);
}
getDashboardTodayRemittancesRef.operationName = 'GetDashboardTodayRemittances';
exports.getDashboardTodayRemittancesRef = getDashboardTodayRemittancesRef;

exports.getDashboardTodayRemittances = function getDashboardTodayRemittances(dcOrVars, varsOrOptions, options) {
  
  const { dc: dcInstance, vars: inputVars, options: inputOpts } = validateArgsWithOptions(connectorConfig, dcOrVars, varsOrOptions, options, true, true);
  return executeQuery(getDashboardTodayRemittancesRef(dcInstance, inputVars), inputOpts && { fetchPolicy: inputOpts.fetchPolicy });
}
;

const getDashboardRecentActivityRef = (dc) => {
  const { dc: dcInstance} = validateArgs(connectorConfig, dc, undefined);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'GetDashboardRecentActivity');
}
getDashboardRecentActivityRef.operationName = 'GetDashboardRecentActivity';
exports.getDashboardRecentActivityRef = getDashboardRecentActivityRef;

exports.getDashboardRecentActivity = function getDashboardRecentActivity(dcOrOptions, options) {
  
  const { dc: dcInstance, vars: inputVars, options: inputOpts } = validateArgsWithOptions(connectorConfig, dcOrOptions, options, undefined,false, false);
  return executeQuery(getDashboardRecentActivityRef(dcInstance, inputVars), inputOpts && { fetchPolicy: inputOpts.fetchPolicy });
}
;

const getDashboardSystemAlertsRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'GetDashboardSystemAlerts', inputVars);
}
getDashboardSystemAlertsRef.operationName = 'GetDashboardSystemAlerts';
exports.getDashboardSystemAlertsRef = getDashboardSystemAlertsRef;

exports.getDashboardSystemAlerts = function getDashboardSystemAlerts(dcOrVars, varsOrOptions, options) {
  
  const { dc: dcInstance, vars: inputVars, options: inputOpts } = validateArgsWithOptions(connectorConfig, dcOrVars, varsOrOptions, options, true, true);
  return executeQuery(getDashboardSystemAlertsRef(dcInstance, inputVars), inputOpts && { fetchPolicy: inputOpts.fetchPolicy });
}
;

const getFinancialOverviewRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'GetFinancialOverview', inputVars);
}
getFinancialOverviewRef.operationName = 'GetFinancialOverview';
exports.getFinancialOverviewRef = getFinancialOverviewRef;

exports.getFinancialOverview = function getFinancialOverview(dcOrVars, varsOrOptions, options) {
  
  const { dc: dcInstance, vars: inputVars, options: inputOpts } = validateArgsWithOptions(connectorConfig, dcOrVars, varsOrOptions, options, true, true);
  return executeQuery(getFinancialOverviewRef(dcInstance, inputVars), inputOpts && { fetchPolicy: inputOpts.fetchPolicy });
}
;

const getExpenseBreakdownRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'GetExpenseBreakdown', inputVars);
}
getExpenseBreakdownRef.operationName = 'GetExpenseBreakdown';
exports.getExpenseBreakdownRef = getExpenseBreakdownRef;

exports.getExpenseBreakdown = function getExpenseBreakdown(dcOrVars, varsOrOptions, options) {
  
  const { dc: dcInstance, vars: inputVars, options: inputOpts } = validateArgsWithOptions(connectorConfig, dcOrVars, varsOrOptions, options, true, true);
  return executeQuery(getExpenseBreakdownRef(dcInstance, inputVars), inputOpts && { fetchPolicy: inputOpts.fetchPolicy });
}
;

const getWaiverImpactRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'GetWaiverImpact', inputVars);
}
getWaiverImpactRef.operationName = 'GetWaiverImpact';
exports.getWaiverImpactRef = getWaiverImpactRef;

exports.getWaiverImpact = function getWaiverImpact(dcOrVars, varsOrOptions, options) {
  
  const { dc: dcInstance, vars: inputVars, options: inputOpts } = validateArgsWithOptions(connectorConfig, dcOrVars, varsOrOptions, options, true, true);
  return executeQuery(getWaiverImpactRef(dcInstance, inputVars), inputOpts && { fetchPolicy: inputOpts.fetchPolicy });
}
;

const getAssetUtilizationRef = (dc) => {
  const { dc: dcInstance} = validateArgs(connectorConfig, dc, undefined);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'GetAssetUtilization');
}
getAssetUtilizationRef.operationName = 'GetAssetUtilization';
exports.getAssetUtilizationRef = getAssetUtilizationRef;

exports.getAssetUtilization = function getAssetUtilization(dcOrOptions, options) {
  
  const { dc: dcInstance, vars: inputVars, options: inputOpts } = validateArgsWithOptions(connectorConfig, dcOrOptions, options, undefined,false, false);
  return executeQuery(getAssetUtilizationRef(dcInstance, inputVars), inputOpts && { fetchPolicy: inputOpts.fetchPolicy });
}
;

const getServiceHistoryRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'GetServiceHistory', inputVars);
}
getServiceHistoryRef.operationName = 'GetServiceHistory';
exports.getServiceHistoryRef = getServiceHistoryRef;

exports.getServiceHistory = function getServiceHistory(dcOrVars, varsOrOptions, options) {
  
  const { dc: dcInstance, vars: inputVars, options: inputOpts } = validateArgsWithOptions(connectorConfig, dcOrVars, varsOrOptions, options, true, false);
  return executeQuery(getServiceHistoryRef(dcInstance, inputVars), inputOpts && { fetchPolicy: inputOpts.fetchPolicy });
}
;

const getIncidentAnalysisRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'GetIncidentAnalysis', inputVars);
}
getIncidentAnalysisRef.operationName = 'GetIncidentAnalysis';
exports.getIncidentAnalysisRef = getIncidentAnalysisRef;

exports.getIncidentAnalysis = function getIncidentAnalysis(dcOrVars, varsOrOptions, options) {
  
  const { dc: dcInstance, vars: inputVars, options: inputOpts } = validateArgsWithOptions(connectorConfig, dcOrVars, varsOrOptions, options, true, false);
  return executeQuery(getIncidentAnalysisRef(dcInstance, inputVars), inputOpts && { fetchPolicy: inputOpts.fetchPolicy });
}
;

const getAssignmentHistoryRef = (dc) => {
  const { dc: dcInstance} = validateArgs(connectorConfig, dc, undefined);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'GetAssignmentHistory');
}
getAssignmentHistoryRef.operationName = 'GetAssignmentHistory';
exports.getAssignmentHistoryRef = getAssignmentHistoryRef;

exports.getAssignmentHistory = function getAssignmentHistory(dcOrOptions, options) {
  
  const { dc: dcInstance, vars: inputVars, options: inputOpts } = validateArgsWithOptions(connectorConfig, dcOrOptions, options, undefined,false, false);
  return executeQuery(getAssignmentHistoryRef(dcInstance, inputVars), inputOpts && { fetchPolicy: inputOpts.fetchPolicy });
}
;

const getInsuranceRiskRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'GetInsuranceRisk', inputVars);
}
getInsuranceRiskRef.operationName = 'GetInsuranceRisk';
exports.getInsuranceRiskRef = getInsuranceRiskRef;

exports.getInsuranceRisk = function getInsuranceRisk(dcOrVars, varsOrOptions, options) {
  
  const { dc: dcInstance, vars: inputVars, options: inputOpts } = validateArgsWithOptions(connectorConfig, dcOrVars, varsOrOptions, options, true, true);
  return executeQuery(getInsuranceRiskRef(dcInstance, inputVars), inputOpts && { fetchPolicy: inputOpts.fetchPolicy });
}
;

const getAssignmentHistoryForOperatorRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'GetAssignmentHistoryForOperator', inputVars);
}
getAssignmentHistoryForOperatorRef.operationName = 'GetAssignmentHistoryForOperator';
exports.getAssignmentHistoryForOperatorRef = getAssignmentHistoryForOperatorRef;

exports.getAssignmentHistoryForOperator = function getAssignmentHistoryForOperator(dcOrVars, varsOrOptions, options) {
  
  const { dc: dcInstance, vars: inputVars, options: inputOpts } = validateArgsWithOptions(connectorConfig, dcOrVars, varsOrOptions, options, true, true);
  return executeQuery(getAssignmentHistoryForOperatorRef(dcInstance, inputVars), inputOpts && { fetchPolicy: inputOpts.fetchPolicy });
}
;

const getLicenseRiskRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'GetLicenseRisk', inputVars);
}
getLicenseRiskRef.operationName = 'GetLicenseRisk';
exports.getLicenseRiskRef = getLicenseRiskRef;

exports.getLicenseRisk = function getLicenseRisk(dcOrVars, varsOrOptions, options) {
  
  const { dc: dcInstance, vars: inputVars, options: inputOpts } = validateArgsWithOptions(connectorConfig, dcOrVars, varsOrOptions, options, true, true);
  return executeQuery(getLicenseRiskRef(dcInstance, inputVars), inputOpts && { fetchPolicy: inputOpts.fetchPolicy });
}
;

const createUserRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'CreateUser', inputVars);
}
createUserRef.operationName = 'CreateUser';
exports.createUserRef = createUserRef;

exports.createUser = function createUser(dcOrVars, vars) {
  const { dc: dcInstance, vars: inputVars } = validateArgs(connectorConfig, dcOrVars, vars, true);
  return executeMutation(createUserRef(dcInstance, inputVars));
}
;

const updateUserRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'UpdateUser', inputVars);
}
updateUserRef.operationName = 'UpdateUser';
exports.updateUserRef = updateUserRef;

exports.updateUser = function updateUser(dcOrVars, vars) {
  const { dc: dcInstance, vars: inputVars } = validateArgs(connectorConfig, dcOrVars, vars, true);
  return executeMutation(updateUserRef(dcInstance, inputVars));
}
;

const updateUserPasswordRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'UpdateUserPassword', inputVars);
}
updateUserPasswordRef.operationName = 'UpdateUserPassword';
exports.updateUserPasswordRef = updateUserPasswordRef;

exports.updateUserPassword = function updateUserPassword(dcOrVars, vars) {
  const { dc: dcInstance, vars: inputVars } = validateArgs(connectorConfig, dcOrVars, vars, true);
  return executeMutation(updateUserPasswordRef(dcInstance, inputVars));
}
;

const updateUserLastLoginRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'UpdateUserLastLogin', inputVars);
}
updateUserLastLoginRef.operationName = 'UpdateUserLastLogin';
exports.updateUserLastLoginRef = updateUserLastLoginRef;

exports.updateUserLastLogin = function updateUserLastLogin(dcOrVars, vars) {
  const { dc: dcInstance, vars: inputVars } = validateArgs(connectorConfig, dcOrVars, vars, true);
  return executeMutation(updateUserLastLoginRef(dcInstance, inputVars));
}
;

const deactivateUserRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'DeactivateUser', inputVars);
}
deactivateUserRef.operationName = 'DeactivateUser';
exports.deactivateUserRef = deactivateUserRef;

exports.deactivateUser = function deactivateUser(dcOrVars, vars) {
  const { dc: dcInstance, vars: inputVars } = validateArgs(connectorConfig, dcOrVars, vars, true);
  return executeMutation(deactivateUserRef(dcInstance, inputVars));
}
;

const reactivateUserRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'ReactivateUser', inputVars);
}
reactivateUserRef.operationName = 'ReactivateUser';
exports.reactivateUserRef = reactivateUserRef;

exports.reactivateUser = function reactivateUser(dcOrVars, vars) {
  const { dc: dcInstance, vars: inputVars } = validateArgs(connectorConfig, dcOrVars, vars, true);
  return executeMutation(reactivateUserRef(dcInstance, inputVars));
}
;

const deleteUserRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'DeleteUser', inputVars);
}
deleteUserRef.operationName = 'DeleteUser';
exports.deleteUserRef = deleteUserRef;

exports.deleteUser = function deleteUser(dcOrVars, vars) {
  const { dc: dcInstance, vars: inputVars } = validateArgs(connectorConfig, dcOrVars, vars, true);
  return executeMutation(deleteUserRef(dcInstance, inputVars));
}
;

const createRickshawRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'CreateRickshaw', inputVars);
}
createRickshawRef.operationName = 'CreateRickshaw';
exports.createRickshawRef = createRickshawRef;

exports.createRickshaw = function createRickshaw(dcOrVars, vars) {
  const { dc: dcInstance, vars: inputVars } = validateArgs(connectorConfig, dcOrVars, vars, true);
  return executeMutation(createRickshawRef(dcInstance, inputVars));
}
;

const createRickshawWithDetailsRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'CreateRickshawWithDetails', inputVars);
}
createRickshawWithDetailsRef.operationName = 'CreateRickshawWithDetails';
exports.createRickshawWithDetailsRef = createRickshawWithDetailsRef;

exports.createRickshawWithDetails = function createRickshawWithDetails(dcOrVars, vars) {
  const { dc: dcInstance, vars: inputVars } = validateArgs(connectorConfig, dcOrVars, vars, true);
  return executeMutation(createRickshawWithDetailsRef(dcInstance, inputVars));
}
;

const createRickshawWithInsuranceRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'CreateRickshawWithInsurance', inputVars);
}
createRickshawWithInsuranceRef.operationName = 'CreateRickshawWithInsurance';
exports.createRickshawWithInsuranceRef = createRickshawWithInsuranceRef;

exports.createRickshawWithInsurance = function createRickshawWithInsurance(dcOrVars, vars) {
  const { dc: dcInstance, vars: inputVars } = validateArgs(connectorConfig, dcOrVars, vars, true);
  return executeMutation(createRickshawWithInsuranceRef(dcInstance, inputVars));
}
;

const updateRickshawRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'UpdateRickshaw', inputVars);
}
updateRickshawRef.operationName = 'UpdateRickshaw';
exports.updateRickshawRef = updateRickshawRef;

exports.updateRickshaw = function updateRickshaw(dcOrVars, vars) {
  const { dc: dcInstance, vars: inputVars } = validateArgs(connectorConfig, dcOrVars, vars, true);
  return executeMutation(updateRickshawRef(dcInstance, inputVars));
}
;

const updateRickshawStatusRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'UpdateRickshawStatus', inputVars);
}
updateRickshawStatusRef.operationName = 'UpdateRickshawStatus';
exports.updateRickshawStatusRef = updateRickshawStatusRef;

exports.updateRickshawStatus = function updateRickshawStatus(dcOrVars, vars) {
  const { dc: dcInstance, vars: inputVars } = validateArgs(connectorConfig, dcOrVars, vars, true);
  return executeMutation(updateRickshawStatusRef(dcInstance, inputVars));
}
;

const updateRickshawImageRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'UpdateRickshawImage', inputVars);
}
updateRickshawImageRef.operationName = 'UpdateRickshawImage';
exports.updateRickshawImageRef = updateRickshawImageRef;

exports.updateRickshawImage = function updateRickshawImage(dcOrVars, vars) {
  const { dc: dcInstance, vars: inputVars } = validateArgs(connectorConfig, dcOrVars, vars, true);
  return executeMutation(updateRickshawImageRef(dcInstance, inputVars));
}
;

const updateRickshawDocumentRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'UpdateRickshawDocument', inputVars);
}
updateRickshawDocumentRef.operationName = 'UpdateRickshawDocument';
exports.updateRickshawDocumentRef = updateRickshawDocumentRef;

exports.updateRickshawDocument = function updateRickshawDocument(dcOrVars, vars) {
  const { dc: dcInstance, vars: inputVars } = validateArgs(connectorConfig, dcOrVars, vars, true);
  return executeMutation(updateRickshawDocumentRef(dcInstance, inputVars));
}
;

const deleteRickshawRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'DeleteRickshaw', inputVars);
}
deleteRickshawRef.operationName = 'DeleteRickshaw';
exports.deleteRickshawRef = deleteRickshawRef;

exports.deleteRickshaw = function deleteRickshaw(dcOrVars, vars) {
  const { dc: dcInstance, vars: inputVars } = validateArgs(connectorConfig, dcOrVars, vars, true);
  return executeMutation(deleteRickshawRef(dcInstance, inputVars));
}
;

const createHolidayRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'CreateHoliday', inputVars);
}
createHolidayRef.operationName = 'CreateHoliday';
exports.createHolidayRef = createHolidayRef;

exports.createHoliday = function createHoliday(dcOrVars, vars) {
  const { dc: dcInstance, vars: inputVars } = validateArgs(connectorConfig, dcOrVars, vars, true);
  return executeMutation(createHolidayRef(dcInstance, inputVars));
}
;

const updateHolidayRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'UpdateHoliday', inputVars);
}
updateHolidayRef.operationName = 'UpdateHoliday';
exports.updateHolidayRef = updateHolidayRef;

exports.updateHoliday = function updateHoliday(dcOrVars, vars) {
  const { dc: dcInstance, vars: inputVars } = validateArgs(connectorConfig, dcOrVars, vars, true);
  return executeMutation(updateHolidayRef(dcInstance, inputVars));
}
;

const deleteHolidayRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'DeleteHoliday', inputVars);
}
deleteHolidayRef.operationName = 'DeleteHoliday';
exports.deleteHolidayRef = deleteHolidayRef;

exports.deleteHoliday = function deleteHoliday(dcOrVars, vars) {
  const { dc: dcInstance, vars: inputVars } = validateArgs(connectorConfig, dcOrVars, vars, true);
  return executeMutation(deleteHolidayRef(dcInstance, inputVars));
}
;

const createInsuranceCoverRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'CreateInsuranceCover', inputVars);
}
createInsuranceCoverRef.operationName = 'CreateInsuranceCover';
exports.createInsuranceCoverRef = createInsuranceCoverRef;

exports.createInsuranceCover = function createInsuranceCover(dcOrVars, vars) {
  const { dc: dcInstance, vars: inputVars } = validateArgs(connectorConfig, dcOrVars, vars, true);
  return executeMutation(createInsuranceCoverRef(dcInstance, inputVars));
}
;

const updateInsuranceCoverRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'UpdateInsuranceCover', inputVars);
}
updateInsuranceCoverRef.operationName = 'UpdateInsuranceCover';
exports.updateInsuranceCoverRef = updateInsuranceCoverRef;

exports.updateInsuranceCover = function updateInsuranceCover(dcOrVars, vars) {
  const { dc: dcInstance, vars: inputVars } = validateArgs(connectorConfig, dcOrVars, vars, true);
  return executeMutation(updateInsuranceCoverRef(dcInstance, inputVars));
}
;

const updateInsuranceCoverDocumentRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'UpdateInsuranceCoverDocument', inputVars);
}
updateInsuranceCoverDocumentRef.operationName = 'UpdateInsuranceCoverDocument';
exports.updateInsuranceCoverDocumentRef = updateInsuranceCoverDocumentRef;

exports.updateInsuranceCoverDocument = function updateInsuranceCoverDocument(dcOrVars, vars) {
  const { dc: dcInstance, vars: inputVars } = validateArgs(connectorConfig, dcOrVars, vars, true);
  return executeMutation(updateInsuranceCoverDocumentRef(dcInstance, inputVars));
}
;

const deleteInsuranceCoverRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'DeleteInsuranceCover', inputVars);
}
deleteInsuranceCoverRef.operationName = 'DeleteInsuranceCover';
exports.deleteInsuranceCoverRef = deleteInsuranceCoverRef;

exports.deleteInsuranceCover = function deleteInsuranceCover(dcOrVars, vars) {
  const { dc: dcInstance, vars: inputVars } = validateArgs(connectorConfig, dcOrVars, vars, true);
  return executeMutation(deleteInsuranceCoverRef(dcInstance, inputVars));
}
;

const createOperatorRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'CreateOperator', inputVars);
}
createOperatorRef.operationName = 'CreateOperator';
exports.createOperatorRef = createOperatorRef;

exports.createOperator = function createOperator(dcOrVars, vars) {
  const { dc: dcInstance, vars: inputVars } = validateArgs(connectorConfig, dcOrVars, vars, true);
  return executeMutation(createOperatorRef(dcInstance, inputVars));
}
;

const updateOperatorRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'UpdateOperator', inputVars);
}
updateOperatorRef.operationName = 'UpdateOperator';
exports.updateOperatorRef = updateOperatorRef;

exports.updateOperator = function updateOperator(dcOrVars, vars) {
  const { dc: dcInstance, vars: inputVars } = validateArgs(connectorConfig, dcOrVars, vars, true);
  return executeMutation(updateOperatorRef(dcInstance, inputVars));
}
;

const updateOperatorAvatarRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'UpdateOperatorAvatar', inputVars);
}
updateOperatorAvatarRef.operationName = 'UpdateOperatorAvatar';
exports.updateOperatorAvatarRef = updateOperatorAvatarRef;

exports.updateOperatorAvatar = function updateOperatorAvatar(dcOrVars, vars) {
  const { dc: dcInstance, vars: inputVars } = validateArgs(connectorConfig, dcOrVars, vars, true);
  return executeMutation(updateOperatorAvatarRef(dcInstance, inputVars));
}
;

const updateOperatorLicenseDocumentRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'UpdateOperatorLicenseDocument', inputVars);
}
updateOperatorLicenseDocumentRef.operationName = 'UpdateOperatorLicenseDocument';
exports.updateOperatorLicenseDocumentRef = updateOperatorLicenseDocumentRef;

exports.updateOperatorLicenseDocument = function updateOperatorLicenseDocument(dcOrVars, vars) {
  const { dc: dcInstance, vars: inputVars } = validateArgs(connectorConfig, dcOrVars, vars, true);
  return executeMutation(updateOperatorLicenseDocumentRef(dcInstance, inputVars));
}
;

const renewOperatorLicenseRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'RenewOperatorLicense', inputVars);
}
renewOperatorLicenseRef.operationName = 'RenewOperatorLicense';
exports.renewOperatorLicenseRef = renewOperatorLicenseRef;

exports.renewOperatorLicense = function renewOperatorLicense(dcOrVars, vars) {
  const { dc: dcInstance, vars: inputVars } = validateArgs(connectorConfig, dcOrVars, vars, true);
  return executeMutation(renewOperatorLicenseRef(dcInstance, inputVars));
}
;

const deactivateOperatorRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'DeactivateOperator', inputVars);
}
deactivateOperatorRef.operationName = 'DeactivateOperator';
exports.deactivateOperatorRef = deactivateOperatorRef;

exports.deactivateOperator = function deactivateOperator(dcOrVars, vars) {
  const { dc: dcInstance, vars: inputVars } = validateArgs(connectorConfig, dcOrVars, vars, true);
  return executeMutation(deactivateOperatorRef(dcInstance, inputVars));
}
;

const reactivateOperatorRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'ReactivateOperator', inputVars);
}
reactivateOperatorRef.operationName = 'ReactivateOperator';
exports.reactivateOperatorRef = reactivateOperatorRef;

exports.reactivateOperator = function reactivateOperator(dcOrVars, vars) {
  const { dc: dcInstance, vars: inputVars } = validateArgs(connectorConfig, dcOrVars, vars, true);
  return executeMutation(reactivateOperatorRef(dcInstance, inputVars));
}
;

const deleteOperatorRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'DeleteOperator', inputVars);
}
deleteOperatorRef.operationName = 'DeleteOperator';
exports.deleteOperatorRef = deleteOperatorRef;

exports.deleteOperator = function deleteOperator(dcOrVars, vars) {
  const { dc: dcInstance, vars: inputVars } = validateArgs(connectorConfig, dcOrVars, vars, true);
  return executeMutation(deleteOperatorRef(dcInstance, inputVars));
}
;

const createAssignmentRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'CreateAssignment', inputVars);
}
createAssignmentRef.operationName = 'CreateAssignment';
exports.createAssignmentRef = createAssignmentRef;

exports.createAssignment = function createAssignment(dcOrVars, vars) {
  const { dc: dcInstance, vars: inputVars } = validateArgs(connectorConfig, dcOrVars, vars, true);
  return executeMutation(createAssignmentRef(dcInstance, inputVars));
}
;

const endAssignmentRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'EndAssignment', inputVars);
}
endAssignmentRef.operationName = 'EndAssignment';
exports.endAssignmentRef = endAssignmentRef;

exports.endAssignment = function endAssignment(dcOrVars, vars) {
  const { dc: dcInstance, vars: inputVars } = validateArgs(connectorConfig, dcOrVars, vars, true);
  return executeMutation(endAssignmentRef(dcInstance, inputVars));
}
;

const updateAssignmentStartDateRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'UpdateAssignmentStartDate', inputVars);
}
updateAssignmentStartDateRef.operationName = 'UpdateAssignmentStartDate';
exports.updateAssignmentStartDateRef = updateAssignmentStartDateRef;

exports.updateAssignmentStartDate = function updateAssignmentStartDate(dcOrVars, vars) {
  const { dc: dcInstance, vars: inputVars } = validateArgs(connectorConfig, dcOrVars, vars, true);
  return executeMutation(updateAssignmentStartDateRef(dcInstance, inputVars));
}
;

const deleteAssignmentRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'DeleteAssignment', inputVars);
}
deleteAssignmentRef.operationName = 'DeleteAssignment';
exports.deleteAssignmentRef = deleteAssignmentRef;

exports.deleteAssignment = function deleteAssignment(dcOrVars, vars) {
  const { dc: dcInstance, vars: inputVars } = validateArgs(connectorConfig, dcOrVars, vars, true);
  return executeMutation(deleteAssignmentRef(dcInstance, inputVars));
}
;

const createRemittanceRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'CreateRemittance', inputVars);
}
createRemittanceRef.operationName = 'CreateRemittance';
exports.createRemittanceRef = createRemittanceRef;

exports.createRemittance = function createRemittance(dcOrVars, vars) {
  const { dc: dcInstance, vars: inputVars } = validateArgs(connectorConfig, dcOrVars, vars, true);
  return executeMutation(createRemittanceRef(dcInstance, inputVars));
}
;

const updateRemittanceRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'UpdateRemittance', inputVars);
}
updateRemittanceRef.operationName = 'UpdateRemittance';
exports.updateRemittanceRef = updateRemittanceRef;

exports.updateRemittance = function updateRemittance(dcOrVars, vars) {
  const { dc: dcInstance, vars: inputVars } = validateArgs(connectorConfig, dcOrVars, vars, true);
  return executeMutation(updateRemittanceRef(dcInstance, inputVars));
}
;

const deleteRemittanceRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'DeleteRemittance', inputVars);
}
deleteRemittanceRef.operationName = 'DeleteRemittance';
exports.deleteRemittanceRef = deleteRemittanceRef;

exports.deleteRemittance = function deleteRemittance(dcOrVars, vars) {
  const { dc: dcInstance, vars: inputVars } = validateArgs(connectorConfig, dcOrVars, vars, true);
  return executeMutation(deleteRemittanceRef(dcInstance, inputVars));
}
;

const createRemittanceScheduleRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'CreateRemittanceSchedule', inputVars);
}
createRemittanceScheduleRef.operationName = 'CreateRemittanceSchedule';
exports.createRemittanceScheduleRef = createRemittanceScheduleRef;

exports.createRemittanceSchedule = function createRemittanceSchedule(dcOrVars, vars) {
  const { dc: dcInstance, vars: inputVars } = validateArgs(connectorConfig, dcOrVars, vars, true);
  return executeMutation(createRemittanceScheduleRef(dcInstance, inputVars));
}
;

const updateRemittanceScheduleRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'UpdateRemittanceSchedule', inputVars);
}
updateRemittanceScheduleRef.operationName = 'UpdateRemittanceSchedule';
exports.updateRemittanceScheduleRef = updateRemittanceScheduleRef;

exports.updateRemittanceSchedule = function updateRemittanceSchedule(dcOrVars, vars) {
  const { dc: dcInstance, vars: inputVars } = validateArgs(connectorConfig, dcOrVars, vars, true);
  return executeMutation(updateRemittanceScheduleRef(dcInstance, inputVars));
}
;

const expireRemittanceScheduleRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'ExpireRemittanceSchedule', inputVars);
}
expireRemittanceScheduleRef.operationName = 'ExpireRemittanceSchedule';
exports.expireRemittanceScheduleRef = expireRemittanceScheduleRef;

exports.expireRemittanceSchedule = function expireRemittanceSchedule(dcOrVars, vars) {
  const { dc: dcInstance, vars: inputVars } = validateArgs(connectorConfig, dcOrVars, vars, true);
  return executeMutation(expireRemittanceScheduleRef(dcInstance, inputVars));
}
;

const deleteRemittanceScheduleRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'DeleteRemittanceSchedule', inputVars);
}
deleteRemittanceScheduleRef.operationName = 'DeleteRemittanceSchedule';
exports.deleteRemittanceScheduleRef = deleteRemittanceScheduleRef;

exports.deleteRemittanceSchedule = function deleteRemittanceSchedule(dcOrVars, vars) {
  const { dc: dcInstance, vars: inputVars } = validateArgs(connectorConfig, dcOrVars, vars, true);
  return executeMutation(deleteRemittanceScheduleRef(dcInstance, inputVars));
}
;

const createRemittanceWaiverRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'CreateRemittanceWaiver', inputVars);
}
createRemittanceWaiverRef.operationName = 'CreateRemittanceWaiver';
exports.createRemittanceWaiverRef = createRemittanceWaiverRef;

exports.createRemittanceWaiver = function createRemittanceWaiver(dcOrVars, vars) {
  const { dc: dcInstance, vars: inputVars } = validateArgs(connectorConfig, dcOrVars, vars, true);
  return executeMutation(createRemittanceWaiverRef(dcInstance, inputVars));
}
;

const updateRemittanceWaiverReasonRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'UpdateRemittanceWaiverReason', inputVars);
}
updateRemittanceWaiverReasonRef.operationName = 'UpdateRemittanceWaiverReason';
exports.updateRemittanceWaiverReasonRef = updateRemittanceWaiverReasonRef;

exports.updateRemittanceWaiverReason = function updateRemittanceWaiverReason(dcOrVars, vars) {
  const { dc: dcInstance, vars: inputVars } = validateArgs(connectorConfig, dcOrVars, vars, true);
  return executeMutation(updateRemittanceWaiverReasonRef(dcInstance, inputVars));
}
;

const deleteRemittanceWaiverRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'DeleteRemittanceWaiver', inputVars);
}
deleteRemittanceWaiverRef.operationName = 'DeleteRemittanceWaiver';
exports.deleteRemittanceWaiverRef = deleteRemittanceWaiverRef;

exports.deleteRemittanceWaiver = function deleteRemittanceWaiver(dcOrVars, vars) {
  const { dc: dcInstance, vars: inputVars } = validateArgs(connectorConfig, dcOrVars, vars, true);
  return executeMutation(deleteRemittanceWaiverRef(dcInstance, inputVars));
}
;

const createExpenseRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'CreateExpense', inputVars);
}
createExpenseRef.operationName = 'CreateExpense';
exports.createExpenseRef = createExpenseRef;

exports.createExpense = function createExpense(dcOrVars, vars) {
  const { dc: dcInstance, vars: inputVars } = validateArgs(connectorConfig, dcOrVars, vars, true);
  return executeMutation(createExpenseRef(dcInstance, inputVars));
}
;

const updateExpenseRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'UpdateExpense', inputVars);
}
updateExpenseRef.operationName = 'UpdateExpense';
exports.updateExpenseRef = updateExpenseRef;

exports.updateExpense = function updateExpense(dcOrVars, vars) {
  const { dc: dcInstance, vars: inputVars } = validateArgs(connectorConfig, dcOrVars, vars, true);
  return executeMutation(updateExpenseRef(dcInstance, inputVars));
}
;

const updateExpenseRickshawRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'UpdateExpenseRickshaw', inputVars);
}
updateExpenseRickshawRef.operationName = 'UpdateExpenseRickshaw';
exports.updateExpenseRickshawRef = updateExpenseRickshawRef;

exports.updateExpenseRickshaw = function updateExpenseRickshaw(dcOrVars, vars) {
  const { dc: dcInstance, vars: inputVars } = validateArgs(connectorConfig, dcOrVars, vars, true);
  return executeMutation(updateExpenseRickshawRef(dcInstance, inputVars));
}
;

const deleteExpenseRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'DeleteExpense', inputVars);
}
deleteExpenseRef.operationName = 'DeleteExpense';
exports.deleteExpenseRef = deleteExpenseRef;

exports.deleteExpense = function deleteExpense(dcOrVars, vars) {
  const { dc: dcInstance, vars: inputVars } = validateArgs(connectorConfig, dcOrVars, vars, true);
  return executeMutation(deleteExpenseRef(dcInstance, inputVars));
}
;

const createServiceRecordRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'CreateServiceRecord', inputVars);
}
createServiceRecordRef.operationName = 'CreateServiceRecord';
exports.createServiceRecordRef = createServiceRecordRef;

exports.createServiceRecord = function createServiceRecord(dcOrVars, vars) {
  const { dc: dcInstance, vars: inputVars } = validateArgs(connectorConfig, dcOrVars, vars, true);
  return executeMutation(createServiceRecordRef(dcInstance, inputVars));
}
;

const updateServiceRecordRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'UpdateServiceRecord', inputVars);
}
updateServiceRecordRef.operationName = 'UpdateServiceRecord';
exports.updateServiceRecordRef = updateServiceRecordRef;

exports.updateServiceRecord = function updateServiceRecord(dcOrVars, vars) {
  const { dc: dcInstance, vars: inputVars } = validateArgs(connectorConfig, dcOrVars, vars, true);
  return executeMutation(updateServiceRecordRef(dcInstance, inputVars));
}
;

const updateServiceRecordReceiptRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'UpdateServiceRecordReceipt', inputVars);
}
updateServiceRecordReceiptRef.operationName = 'UpdateServiceRecordReceipt';
exports.updateServiceRecordReceiptRef = updateServiceRecordReceiptRef;

exports.updateServiceRecordReceipt = function updateServiceRecordReceipt(dcOrVars, vars) {
  const { dc: dcInstance, vars: inputVars } = validateArgs(connectorConfig, dcOrVars, vars, true);
  return executeMutation(updateServiceRecordReceiptRef(dcInstance, inputVars));
}
;

const deleteServiceRecordRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'DeleteServiceRecord', inputVars);
}
deleteServiceRecordRef.operationName = 'DeleteServiceRecord';
exports.deleteServiceRecordRef = deleteServiceRecordRef;

exports.deleteServiceRecord = function deleteServiceRecord(dcOrVars, vars) {
  const { dc: dcInstance, vars: inputVars } = validateArgs(connectorConfig, dcOrVars, vars, true);
  return executeMutation(deleteServiceRecordRef(dcInstance, inputVars));
}
;

const createIncidentRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'CreateIncident', inputVars);
}
createIncidentRef.operationName = 'CreateIncident';
exports.createIncidentRef = createIncidentRef;

exports.createIncident = function createIncident(dcOrVars, vars) {
  const { dc: dcInstance, vars: inputVars } = validateArgs(connectorConfig, dcOrVars, vars, true);
  return executeMutation(createIncidentRef(dcInstance, inputVars));
}
;

const updateIncidentRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'UpdateIncident', inputVars);
}
updateIncidentRef.operationName = 'UpdateIncident';
exports.updateIncidentRef = updateIncidentRef;

exports.updateIncident = function updateIncident(dcOrVars, vars) {
  const { dc: dcInstance, vars: inputVars } = validateArgs(connectorConfig, dcOrVars, vars, true);
  return executeMutation(updateIncidentRef(dcInstance, inputVars));
}
;

const resolveIncidentRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'ResolveIncident', inputVars);
}
resolveIncidentRef.operationName = 'ResolveIncident';
exports.resolveIncidentRef = resolveIncidentRef;

exports.resolveIncident = function resolveIncident(dcOrVars, vars) {
  const { dc: dcInstance, vars: inputVars } = validateArgs(connectorConfig, dcOrVars, vars, true);
  return executeMutation(resolveIncidentRef(dcInstance, inputVars));
}
;

const reopenIncidentRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'ReopenIncident', inputVars);
}
reopenIncidentRef.operationName = 'ReopenIncident';
exports.reopenIncidentRef = reopenIncidentRef;

exports.reopenIncident = function reopenIncident(dcOrVars, vars) {
  const { dc: dcInstance, vars: inputVars } = validateArgs(connectorConfig, dcOrVars, vars, true);
  return executeMutation(reopenIncidentRef(dcInstance, inputVars));
}
;

const deleteIncidentRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'DeleteIncident', inputVars);
}
deleteIncidentRef.operationName = 'DeleteIncident';
exports.deleteIncidentRef = deleteIncidentRef;

exports.deleteIncident = function deleteIncident(dcOrVars, vars) {
  const { dc: dcInstance, vars: inputVars } = validateArgs(connectorConfig, dcOrVars, vars, true);
  return executeMutation(deleteIncidentRef(dcInstance, inputVars));
}
;
