import { ConnectorConfig, DataConnect, QueryRef, QueryPromise, ExecuteQueryOptions, MutationRef, MutationPromise } from 'firebase/data-connect';

export const connectorConfig: ConnectorConfig;

export type TimestampString = string;
export type UUIDString = string;
export type Int64String = string;
export type DateString = string;




export interface Assignment_Key {
  id: UUIDString;
  __typename?: 'Assignment_Key';
}

export interface CheckWaiverForRickshawOnDateData {
  remittanceWaivers: ({
    id: UUIDString;
    reason: string;
  } & RemittanceWaiver_Key)[];
}

export interface CheckWaiverForRickshawOnDateVariables {
  plateNumber: string;
  targetDate: DateString;
}

export interface CreateAssignmentData {
  assignment_insert: Assignment_Key;
}

export interface CreateAssignmentVariables {
  operatorId: UUIDString;
  rickshawPlateNumber: string;
  startDate: DateString;
}

export interface CreateExpenseData {
  expense_insert: Expense_Key;
}

export interface CreateExpenseVariables {
  rickshawPlateNumber?: string | null;
  description: string;
  amount: number;
  expenseDate: DateString;
  category: string;
}

export interface CreateHolidayData {
  holiday_insert: Holiday_Key;
}

export interface CreateHolidayVariables {
  date: DateString;
  name: string;
  description?: string | null;
  isRecurringAnnually?: boolean | null;
}

export interface CreateIncidentData {
  incident_insert: Incident_Key;
}

export interface CreateIncidentVariables {
  rickshawPlateNumber: string;
  operatorId?: UUIDString | null;
  type: string;
  description: string;
  incidentDate: DateString;
  location?: string | null;
  costIncurred?: number | null;
}

export interface CreateInsuranceCoverData {
  insuranceCover_insert: InsuranceCover_Key;
}

export interface CreateInsuranceCoverVariables {
  rickshawPlateNumber: string;
  insuranceCompany: string;
  insurancePolicy: string;
  cost: number;
  startDate: DateString;
  insuranceExpiry: DateString;
  insuranceDocumentUrl?: string | null;
}

export interface CreateOperatorData {
  operator_insert: Operator_Key;
}

export interface CreateOperatorVariables {
  operatorId: string;
  name: string;
  licenseNumber: string;
  licenseExpiry: DateString;
  phoneNumber?: string | null;
  avatarUrl?: string | null;
  licenseDocumentUrl?: string | null;
}

export interface CreateRemittanceData {
  remittance_insert: Remittance_Key;
}

export interface CreateRemittanceScheduleData {
  remittanceSchedule_insert: RemittanceSchedule_Key;
}

export interface CreateRemittanceScheduleVariables {
  dayType: string;
  specificDate?: DateString | null;
  expectedAmount: number;
  note?: string | null;
  effectiveFrom: DateString;
  effectiveTo?: DateString | null;
}

export interface CreateRemittanceVariables {
  rickshawPlateNumber: string;
  expectedAmount: number;
  amountPaid: number;
  paymentDate: DateString;
  mpesaTransactionId?: string | null;
  mpesaConfirmationCode?: string | null;
  senderPhoneNumber?: string | null;
}

export interface CreateRemittanceWaiverData {
  remittanceWaiver_insert: RemittanceWaiver_Key;
}

export interface CreateRemittanceWaiverVariables {
  rickshawPlateNumber: string;
  waiverDate: DateString;
  reason: string;
}

export interface CreateRickshawData {
  rickshaw_insert: Rickshaw_Key;
}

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

export interface CreateRickshawWithDetailsData {
  rickshaw_insert: Rickshaw_Key;
  insuranceCover_insert: InsuranceCover_Key;
}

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

export interface CreateRickshawWithInsuranceData {
  rickshaw_insert: Rickshaw_Key;
  insuranceCover_insert: InsuranceCover_Key;
}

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

export interface CreateServiceRecordData {
  serviceRecord_insert: ServiceRecord_Key;
}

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

export interface CreateUserData {
  user_insert: User_Key;
}

export interface CreateUserVariables {
  name: string;
  email: string;
  passwordHash: string;
  role: string;
}

export interface DeactivateOperatorData {
  operator_update?: Operator_Key | null;
}

export interface DeactivateOperatorVariables {
  id: UUIDString;
}

export interface DeactivateUserData {
  user_update?: User_Key | null;
}

export interface DeactivateUserVariables {
  id: UUIDString;
}

export interface DeleteAssignmentData {
  assignment_delete?: Assignment_Key | null;
}

export interface DeleteAssignmentVariables {
  id: UUIDString;
}

export interface DeleteExpenseData {
  expense_delete?: Expense_Key | null;
}

export interface DeleteExpenseVariables {
  id: UUIDString;
}

export interface DeleteHolidayData {
  holiday_delete?: Holiday_Key | null;
}

export interface DeleteHolidayVariables {
  date: DateString;
}

export interface DeleteIncidentData {
  incident_delete?: Incident_Key | null;
}

export interface DeleteIncidentVariables {
  id: UUIDString;
}

export interface DeleteInsuranceCoverData {
  insuranceCover_delete?: InsuranceCover_Key | null;
}

export interface DeleteInsuranceCoverVariables {
  id: UUIDString;
}

export interface DeleteOperatorData {
  operator_delete?: Operator_Key | null;
}

export interface DeleteOperatorVariables {
  id: UUIDString;
}

export interface DeleteRemittanceData {
  remittance_delete?: Remittance_Key | null;
}

export interface DeleteRemittanceScheduleData {
  remittanceSchedule_delete?: RemittanceSchedule_Key | null;
}

export interface DeleteRemittanceScheduleVariables {
  id: UUIDString;
}

export interface DeleteRemittanceVariables {
  id: UUIDString;
}

export interface DeleteRemittanceWaiverData {
  remittanceWaiver_delete?: RemittanceWaiver_Key | null;
}

export interface DeleteRemittanceWaiverVariables {
  id: UUIDString;
}

export interface DeleteRickshawData {
  rickshaw_delete?: Rickshaw_Key | null;
}

export interface DeleteRickshawVariables {
  plateNumber: string;
}

export interface DeleteServiceRecordData {
  serviceRecord_delete?: ServiceRecord_Key | null;
}

export interface DeleteServiceRecordVariables {
  id: UUIDString;
}

export interface DeleteUserData {
  user_delete?: User_Key | null;
}

export interface DeleteUserVariables {
  id: UUIDString;
}

export interface EndAssignmentData {
  assignment_update?: Assignment_Key | null;
}

export interface EndAssignmentVariables {
  id: UUIDString;
  endDate: DateString;
}

export interface Expense_Key {
  id: UUIDString;
  __typename?: 'Expense_Key';
}

export interface ExpireRemittanceScheduleData {
  remittanceSchedule_update?: RemittanceSchedule_Key | null;
}

export interface ExpireRemittanceScheduleVariables {
  id: UUIDString;
  effectiveTo: DateString;
}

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

export interface GetActiveAssignmentForOperatorVariables {
  operatorId: UUIDString;
}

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

export interface GetActiveAssignmentForRickshawVariables {
  plateNumber: string;
}

export interface GetActiveScheduleForDateData {
  remittanceSchedules: ({
    id: UUIDString;
    dayType: string;
    specificDate?: DateString | null;
    expectedAmount: number;
    note?: string | null;
  } & RemittanceSchedule_Key)[];
}

export interface GetActiveScheduleForDateVariables {
  targetDate: DateString;
}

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

export interface GetAssignmentHistoryForOperatorVariables {
  operatorId: UUIDString;
}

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

export interface GetAssignmentHistoryForRickshawVariables {
  plateNumber: string;
}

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

export interface GetCurrentInsuranceCoverForRickshawVariables {
  plateNumber: string;
  today: DateString;
}

export interface GetDashboardFleetSummaryData {
  rickshaws: ({
    plateNumber: string;
    status: string;
  } & Rickshaw_Key)[];
}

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

export interface GetDashboardSystemAlertsVariables {
  today: DateString;
  insuranceWarningDate: DateString;
}

export interface GetDashboardTodayRemittancesData {
  remittances: ({
    expectedAmount: number;
    amountPaid: number;
  })[];
}

export interface GetDashboardTodayRemittancesVariables {
  today: DateString;
}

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

export interface GetExpenseBreakdownVariables {
  startDate: DateString;
  endDate: DateString;
}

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

export interface GetFinancialOverviewVariables {
  startDate: DateString;
  endDate: DateString;
}

export interface GetHolidayByDateData {
  holiday?: {
    date: DateString;
    name: string;
    description?: string | null;
  } & Holiday_Key;
}

export interface GetHolidayByDateVariables {
  date: DateString;
}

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

export interface GetIncidentAnalysisVariables {
  isResolved?: boolean | null;
}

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

export interface GetInsuranceRiskVariables {
  expiryThreshold: DateString;
}

export interface GetLastServiceForRickshawData {
  serviceRecords: ({
    id: UUIDString;
    serviceType: string;
    mileageAtService: number;
    serviceDate: DateString;
    description: string;
  } & ServiceRecord_Key)[];
}

export interface GetLastServiceForRickshawVariables {
  plateNumber: string;
}

export interface GetLicenseRiskData {
  operators: ({
    operatorId: string;
    name: string;
    licenseNumber: string;
    licenseExpiry: DateString;
    phoneNumber?: string | null;
  })[];
}

export interface GetLicenseRiskVariables {
  expiryThreshold: DateString;
}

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

export interface GetOperatorByIdVariables {
  id: UUIDString;
}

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

export interface GetOperatorWithCurrentAssignmentVariables {
  id: UUIDString;
}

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

export interface GetRemittanceShortfallsVariables {
  startDate: DateString;
  endDate: DateString;
}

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

export interface GetRickshawByPlateVariables {
  plateNumber: string;
}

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

export interface GetServiceHistoryVariables {
  plateNumber?: string | null;
}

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

export interface GetTodayRemittancesVariables {
  today: DateString;
}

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

export interface GetUserByEmailVariables {
  email: string;
}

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

export interface GetUserByIdVariables {
  id: UUIDString;
}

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

export interface GetWaiverImpactVariables {
  startDate: DateString;
  endDate: DateString;
}

export interface Holiday_Key {
  date: DateString;
  __typename?: 'Holiday_Key';
}

export interface Incident_Key {
  id: UUIDString;
  __typename?: 'Incident_Key';
}

export interface InsuranceCover_Key {
  id: UUIDString;
  __typename?: 'InsuranceCover_Key';
}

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

export interface ListAllHolidaysData {
  holidays: ({
    date: DateString;
    name: string;
    description?: string | null;
    isRecurringAnnually: boolean;
  } & Holiday_Key)[];
}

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

export interface ListAllOperatorsData {
  operators: ({
    id: UUIDString;
    operatorId: string;
    name: string;
    phoneNumber?: string | null;
    isActive: boolean;
  } & Operator_Key)[];
}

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

export interface ListAllRemittancesInDateRangeVariables {
  startDate: DateString;
  endDate: DateString;
}

export interface ListAllRickshawsData {
  rickshaws: ({
    plateNumber: string;
    model?: string | null;
    color?: string | null;
    status: string;
    imageUrl?: string | null;
  } & Rickshaw_Key)[];
}

export interface ListAllUsersData {
  users: ({
    id: UUIDString;
    name: string;
    email: string;
    role: string;
    isActive?: boolean | null;
  } & User_Key)[];
}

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

export interface ListExpensesByCategoryVariables {
  category: string;
}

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

export interface ListExpensesByDateRangeVariables {
  startDate: DateString;
  endDate: DateString;
}

export interface ListExpensesByRickshawData {
  expenses: ({
    id: UUIDString;
    description: string;
    amount: number;
    expenseDate: DateString;
    category: string;
  } & Expense_Key)[];
}

export interface ListExpensesByRickshawVariables {
  plateNumber: string;
}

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

export interface ListIncidentsByRickshawVariables {
  plateNumber: string;
}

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

export interface ListInsuranceExpiringSoonVariables {
  expiryThresholdDate: DateString;
}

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

export interface ListOperatorsByActivityStatusVariables {
  isActive: boolean;
}

export interface ListRemittancesByRickshawAndDateRangeData {
  remittances: ({
    id: UUIDString;
    expectedAmount: number;
    amountPaid: number;
    paymentDate: DateString;
    mpesaConfirmationCode?: string | null;
  } & Remittance_Key)[];
}

export interface ListRemittancesByRickshawAndDateRangeVariables {
  plateNumber: string;
  startDate: DateString;
  endDate: DateString;
}

export interface ListRickshawsByStatusData {
  rickshaws: ({
    plateNumber: string;
    model?: string | null;
    color?: string | null;
    purchaseDate?: DateString | null;
    initialMileage?: number | null;
  } & Rickshaw_Key)[];
}

export interface ListRickshawsByStatusVariables {
  status: string;
}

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

export interface ListServiceRecordsByDateRangeVariables {
  startDate: DateString;
  endDate: DateString;
}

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

export interface ListServiceRecordsByRickshawVariables {
  plateNumber: string;
}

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

export interface ListUpcomingHolidaysData {
  holidays: ({
    date: DateString;
    name: string;
    description?: string | null;
  } & Holiday_Key)[];
}

export interface ListUpcomingHolidaysVariables {
  currentDate: DateString;
}

export interface ListWaiversByRickshawData {
  remittanceWaivers: ({
    id: UUIDString;
    waiverDate: DateString;
    reason: string;
    createdAt: TimestampString;
  } & RemittanceWaiver_Key)[];
}

export interface ListWaiversByRickshawVariables {
  plateNumber: string;
}

export interface Operator_Key {
  id: UUIDString;
  __typename?: 'Operator_Key';
}

export interface ReactivateOperatorData {
  operator_update?: Operator_Key | null;
}

export interface ReactivateOperatorVariables {
  id: UUIDString;
}

export interface ReactivateUserData {
  user_update?: User_Key | null;
}

export interface ReactivateUserVariables {
  id: UUIDString;
}

export interface RemittanceSchedule_Key {
  id: UUIDString;
  __typename?: 'RemittanceSchedule_Key';
}

export interface RemittanceWaiver_Key {
  id: UUIDString;
  __typename?: 'RemittanceWaiver_Key';
}

export interface Remittance_Key {
  id: UUIDString;
  __typename?: 'Remittance_Key';
}

export interface RenewOperatorLicenseData {
  operator_update?: Operator_Key | null;
}

export interface RenewOperatorLicenseVariables {
  id: UUIDString;
  licenseNumber: string;
  licenseExpiry: DateString;
  licenseDocumentUrl?: string | null;
}

export interface ReopenIncidentData {
  incident_update?: Incident_Key | null;
}

export interface ReopenIncidentVariables {
  id: UUIDString;
}

export interface ResolveIncidentData {
  incident_update?: Incident_Key | null;
}

export interface ResolveIncidentVariables {
  id: UUIDString;
  costIncurred?: number | null;
}

export interface Rickshaw_Key {
  plateNumber: string;
  __typename?: 'Rickshaw_Key';
}

export interface ServiceRecord_Key {
  id: UUIDString;
  __typename?: 'ServiceRecord_Key';
}

export interface UpdateAssignmentStartDateData {
  assignment_update?: Assignment_Key | null;
}

export interface UpdateAssignmentStartDateVariables {
  id: UUIDString;
  startDate: DateString;
}

export interface UpdateExpenseData {
  expense_update?: Expense_Key | null;
}

export interface UpdateExpenseRickshawData {
  expense_update?: Expense_Key | null;
}

export interface UpdateExpenseRickshawVariables {
  id: UUIDString;
  rickshawPlateNumber?: string | null;
}

export interface UpdateExpenseVariables {
  id: UUIDString;
  description?: string | null;
  amount?: number | null;
  expenseDate?: DateString | null;
  category?: string | null;
}

export interface UpdateHolidayData {
  holiday_update?: Holiday_Key | null;
}

export interface UpdateHolidayVariables {
  date: DateString;
  name?: string | null;
  description?: string | null;
  isRecurringAnnually?: boolean | null;
}

export interface UpdateIncidentData {
  incident_update?: Incident_Key | null;
}

export interface UpdateIncidentVariables {
  id: UUIDString;
  type?: string | null;
  description?: string | null;
  location?: string | null;
  costIncurred?: number | null;
  incidentDate?: DateString | null;
}

export interface UpdateInsuranceCoverData {
  insuranceCover_update?: InsuranceCover_Key | null;
}

export interface UpdateInsuranceCoverDocumentData {
  insuranceCover_update?: InsuranceCover_Key | null;
}

export interface UpdateInsuranceCoverDocumentVariables {
  id: UUIDString;
  insuranceDocumentUrl: string;
}

export interface UpdateInsuranceCoverVariables {
  id: UUIDString;
  insuranceCompany?: string | null;
  insurancePolicy?: string | null;
  cost?: number | null;
  startDate?: DateString | null;
  insuranceExpiry?: DateString | null;
  insuranceDocumentUrl?: string | null;
}

export interface UpdateOperatorAvatarData {
  operator_update?: Operator_Key | null;
}

export interface UpdateOperatorAvatarVariables {
  id: UUIDString;
  avatarUrl: string;
}

export interface UpdateOperatorData {
  operator_update?: Operator_Key | null;
}

export interface UpdateOperatorLicenseDocumentData {
  operator_update?: Operator_Key | null;
}

export interface UpdateOperatorLicenseDocumentVariables {
  id: UUIDString;
  licenseDocumentUrl: string;
}

export interface UpdateOperatorVariables {
  id: UUIDString;
  name?: string | null;
  phoneNumber?: string | null;
  licenseNumber?: string | null;
  licenseExpiry?: DateString | null;
}

export interface UpdateRemittanceData {
  remittance_update?: Remittance_Key | null;
}

export interface UpdateRemittanceScheduleData {
  remittanceSchedule_update?: RemittanceSchedule_Key | null;
}

export interface UpdateRemittanceScheduleVariables {
  id: UUIDString;
  expectedAmount?: number | null;
  note?: string | null;
  effectiveFrom?: DateString | null;
  effectiveTo?: DateString | null;
}

export interface UpdateRemittanceVariables {
  id: UUIDString;
  amountPaid?: number | null;
  expectedAmount?: number | null;
  mpesaTransactionId?: string | null;
  mpesaConfirmationCode?: string | null;
  senderPhoneNumber?: string | null;
  paymentDate?: DateString | null;
}

export interface UpdateRemittanceWaiverReasonData {
  remittanceWaiver_update?: RemittanceWaiver_Key | null;
}

export interface UpdateRemittanceWaiverReasonVariables {
  id: UUIDString;
  reason: string;
}

export interface UpdateRickshawData {
  rickshaw_update?: Rickshaw_Key | null;
}

export interface UpdateRickshawDocumentData {
  rickshaw_update?: Rickshaw_Key | null;
}

export interface UpdateRickshawDocumentVariables {
  plateNumber: string;
  purchaseDocumentUrl: string;
}

export interface UpdateRickshawImageData {
  rickshaw_update?: Rickshaw_Key | null;
}

export interface UpdateRickshawImageVariables {
  plateNumber: string;
  imageUrl: string;
}

export interface UpdateRickshawStatusData {
  rickshaw_update?: Rickshaw_Key | null;
}

export interface UpdateRickshawStatusVariables {
  plateNumber: string;
  status: string;
}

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

export interface UpdateServiceRecordData {
  serviceRecord_update?: ServiceRecord_Key | null;
}

export interface UpdateServiceRecordReceiptData {
  serviceRecord_update?: ServiceRecord_Key | null;
}

export interface UpdateServiceRecordReceiptVariables {
  id: UUIDString;
  receiptUrl: string;
}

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

export interface UpdateUserData {
  user_update?: User_Key | null;
}

export interface UpdateUserLastLoginData {
  user_update?: User_Key | null;
}

export interface UpdateUserLastLoginVariables {
  id: UUIDString;
  lastLogin: TimestampString;
}

export interface UpdateUserPasswordData {
  user_update?: User_Key | null;
}

export interface UpdateUserPasswordVariables {
  id: UUIDString;
  passwordHash: string;
}

export interface UpdateUserVariables {
  id: UUIDString;
  name?: string | null;
  email?: string | null;
  role?: string | null;
}

export interface User_Key {
  id: UUIDString;
  __typename?: 'User_Key';
}

interface GetRickshawByPlateRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetRickshawByPlateVariables): QueryRef<GetRickshawByPlateData, GetRickshawByPlateVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: GetRickshawByPlateVariables): QueryRef<GetRickshawByPlateData, GetRickshawByPlateVariables>;
  operationName: string;
}
export const getRickshawByPlateRef: GetRickshawByPlateRef;

export function getRickshawByPlate(vars: GetRickshawByPlateVariables, options?: ExecuteQueryOptions): QueryPromise<GetRickshawByPlateData, GetRickshawByPlateVariables>;
export function getRickshawByPlate(dc: DataConnect, vars: GetRickshawByPlateVariables, options?: ExecuteQueryOptions): QueryPromise<GetRickshawByPlateData, GetRickshawByPlateVariables>;

interface ListAllRickshawsRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListAllRickshawsData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<ListAllRickshawsData, undefined>;
  operationName: string;
}
export const listAllRickshawsRef: ListAllRickshawsRef;

export function listAllRickshaws(options?: ExecuteQueryOptions): QueryPromise<ListAllRickshawsData, undefined>;
export function listAllRickshaws(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListAllRickshawsData, undefined>;

interface ListRickshawsByStatusRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: ListRickshawsByStatusVariables): QueryRef<ListRickshawsByStatusData, ListRickshawsByStatusVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: ListRickshawsByStatusVariables): QueryRef<ListRickshawsByStatusData, ListRickshawsByStatusVariables>;
  operationName: string;
}
export const listRickshawsByStatusRef: ListRickshawsByStatusRef;

export function listRickshawsByStatus(vars: ListRickshawsByStatusVariables, options?: ExecuteQueryOptions): QueryPromise<ListRickshawsByStatusData, ListRickshawsByStatusVariables>;
export function listRickshawsByStatus(dc: DataConnect, vars: ListRickshawsByStatusVariables, options?: ExecuteQueryOptions): QueryPromise<ListRickshawsByStatusData, ListRickshawsByStatusVariables>;

interface ListRickshawsWithCurrentOperatorRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListRickshawsWithCurrentOperatorData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<ListRickshawsWithCurrentOperatorData, undefined>;
  operationName: string;
}
export const listRickshawsWithCurrentOperatorRef: ListRickshawsWithCurrentOperatorRef;

export function listRickshawsWithCurrentOperator(options?: ExecuteQueryOptions): QueryPromise<ListRickshawsWithCurrentOperatorData, undefined>;
export function listRickshawsWithCurrentOperator(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListRickshawsWithCurrentOperatorData, undefined>;

interface GetOperatorByIdRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetOperatorByIdVariables): QueryRef<GetOperatorByIdData, GetOperatorByIdVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: GetOperatorByIdVariables): QueryRef<GetOperatorByIdData, GetOperatorByIdVariables>;
  operationName: string;
}
export const getOperatorByIdRef: GetOperatorByIdRef;

export function getOperatorById(vars: GetOperatorByIdVariables, options?: ExecuteQueryOptions): QueryPromise<GetOperatorByIdData, GetOperatorByIdVariables>;
export function getOperatorById(dc: DataConnect, vars: GetOperatorByIdVariables, options?: ExecuteQueryOptions): QueryPromise<GetOperatorByIdData, GetOperatorByIdVariables>;

interface ListAllOperatorsRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListAllOperatorsData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<ListAllOperatorsData, undefined>;
  operationName: string;
}
export const listAllOperatorsRef: ListAllOperatorsRef;

export function listAllOperators(options?: ExecuteQueryOptions): QueryPromise<ListAllOperatorsData, undefined>;
export function listAllOperators(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListAllOperatorsData, undefined>;

interface ListOperatorsByActivityStatusRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: ListOperatorsByActivityStatusVariables): QueryRef<ListOperatorsByActivityStatusData, ListOperatorsByActivityStatusVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: ListOperatorsByActivityStatusVariables): QueryRef<ListOperatorsByActivityStatusData, ListOperatorsByActivityStatusVariables>;
  operationName: string;
}
export const listOperatorsByActivityStatusRef: ListOperatorsByActivityStatusRef;

export function listOperatorsByActivityStatus(vars: ListOperatorsByActivityStatusVariables, options?: ExecuteQueryOptions): QueryPromise<ListOperatorsByActivityStatusData, ListOperatorsByActivityStatusVariables>;
export function listOperatorsByActivityStatus(dc: DataConnect, vars: ListOperatorsByActivityStatusVariables, options?: ExecuteQueryOptions): QueryPromise<ListOperatorsByActivityStatusData, ListOperatorsByActivityStatusVariables>;

interface GetOperatorWithCurrentAssignmentRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetOperatorWithCurrentAssignmentVariables): QueryRef<GetOperatorWithCurrentAssignmentData, GetOperatorWithCurrentAssignmentVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: GetOperatorWithCurrentAssignmentVariables): QueryRef<GetOperatorWithCurrentAssignmentData, GetOperatorWithCurrentAssignmentVariables>;
  operationName: string;
}
export const getOperatorWithCurrentAssignmentRef: GetOperatorWithCurrentAssignmentRef;

export function getOperatorWithCurrentAssignment(vars: GetOperatorWithCurrentAssignmentVariables, options?: ExecuteQueryOptions): QueryPromise<GetOperatorWithCurrentAssignmentData, GetOperatorWithCurrentAssignmentVariables>;
export function getOperatorWithCurrentAssignment(dc: DataConnect, vars: GetOperatorWithCurrentAssignmentVariables, options?: ExecuteQueryOptions): QueryPromise<GetOperatorWithCurrentAssignmentData, GetOperatorWithCurrentAssignmentVariables>;

interface GetActiveAssignmentForRickshawRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetActiveAssignmentForRickshawVariables): QueryRef<GetActiveAssignmentForRickshawData, GetActiveAssignmentForRickshawVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: GetActiveAssignmentForRickshawVariables): QueryRef<GetActiveAssignmentForRickshawData, GetActiveAssignmentForRickshawVariables>;
  operationName: string;
}
export const getActiveAssignmentForRickshawRef: GetActiveAssignmentForRickshawRef;

export function getActiveAssignmentForRickshaw(vars: GetActiveAssignmentForRickshawVariables, options?: ExecuteQueryOptions): QueryPromise<GetActiveAssignmentForRickshawData, GetActiveAssignmentForRickshawVariables>;
export function getActiveAssignmentForRickshaw(dc: DataConnect, vars: GetActiveAssignmentForRickshawVariables, options?: ExecuteQueryOptions): QueryPromise<GetActiveAssignmentForRickshawData, GetActiveAssignmentForRickshawVariables>;

interface GetAssignmentHistoryForRickshawRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetAssignmentHistoryForRickshawVariables): QueryRef<GetAssignmentHistoryForRickshawData, GetAssignmentHistoryForRickshawVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: GetAssignmentHistoryForRickshawVariables): QueryRef<GetAssignmentHistoryForRickshawData, GetAssignmentHistoryForRickshawVariables>;
  operationName: string;
}
export const getAssignmentHistoryForRickshawRef: GetAssignmentHistoryForRickshawRef;

export function getAssignmentHistoryForRickshaw(vars: GetAssignmentHistoryForRickshawVariables, options?: ExecuteQueryOptions): QueryPromise<GetAssignmentHistoryForRickshawData, GetAssignmentHistoryForRickshawVariables>;
export function getAssignmentHistoryForRickshaw(dc: DataConnect, vars: GetAssignmentHistoryForRickshawVariables, options?: ExecuteQueryOptions): QueryPromise<GetAssignmentHistoryForRickshawData, GetAssignmentHistoryForRickshawVariables>;

interface GetActiveAssignmentForOperatorRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetActiveAssignmentForOperatorVariables): QueryRef<GetActiveAssignmentForOperatorData, GetActiveAssignmentForOperatorVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: GetActiveAssignmentForOperatorVariables): QueryRef<GetActiveAssignmentForOperatorData, GetActiveAssignmentForOperatorVariables>;
  operationName: string;
}
export const getActiveAssignmentForOperatorRef: GetActiveAssignmentForOperatorRef;

export function getActiveAssignmentForOperator(vars: GetActiveAssignmentForOperatorVariables, options?: ExecuteQueryOptions): QueryPromise<GetActiveAssignmentForOperatorData, GetActiveAssignmentForOperatorVariables>;
export function getActiveAssignmentForOperator(dc: DataConnect, vars: GetActiveAssignmentForOperatorVariables, options?: ExecuteQueryOptions): QueryPromise<GetActiveAssignmentForOperatorData, GetActiveAssignmentForOperatorVariables>;

interface ListRemittancesByRickshawAndDateRangeRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: ListRemittancesByRickshawAndDateRangeVariables): QueryRef<ListRemittancesByRickshawAndDateRangeData, ListRemittancesByRickshawAndDateRangeVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: ListRemittancesByRickshawAndDateRangeVariables): QueryRef<ListRemittancesByRickshawAndDateRangeData, ListRemittancesByRickshawAndDateRangeVariables>;
  operationName: string;
}
export const listRemittancesByRickshawAndDateRangeRef: ListRemittancesByRickshawAndDateRangeRef;

export function listRemittancesByRickshawAndDateRange(vars: ListRemittancesByRickshawAndDateRangeVariables, options?: ExecuteQueryOptions): QueryPromise<ListRemittancesByRickshawAndDateRangeData, ListRemittancesByRickshawAndDateRangeVariables>;
export function listRemittancesByRickshawAndDateRange(dc: DataConnect, vars: ListRemittancesByRickshawAndDateRangeVariables, options?: ExecuteQueryOptions): QueryPromise<ListRemittancesByRickshawAndDateRangeData, ListRemittancesByRickshawAndDateRangeVariables>;

interface ListAllRemittancesInDateRangeRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: ListAllRemittancesInDateRangeVariables): QueryRef<ListAllRemittancesInDateRangeData, ListAllRemittancesInDateRangeVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: ListAllRemittancesInDateRangeVariables): QueryRef<ListAllRemittancesInDateRangeData, ListAllRemittancesInDateRangeVariables>;
  operationName: string;
}
export const listAllRemittancesInDateRangeRef: ListAllRemittancesInDateRangeRef;

export function listAllRemittancesInDateRange(vars: ListAllRemittancesInDateRangeVariables, options?: ExecuteQueryOptions): QueryPromise<ListAllRemittancesInDateRangeData, ListAllRemittancesInDateRangeVariables>;
export function listAllRemittancesInDateRange(dc: DataConnect, vars: ListAllRemittancesInDateRangeVariables, options?: ExecuteQueryOptions): QueryPromise<ListAllRemittancesInDateRangeData, ListAllRemittancesInDateRangeVariables>;

interface GetTodayRemittancesRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetTodayRemittancesVariables): QueryRef<GetTodayRemittancesData, GetTodayRemittancesVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: GetTodayRemittancesVariables): QueryRef<GetTodayRemittancesData, GetTodayRemittancesVariables>;
  operationName: string;
}
export const getTodayRemittancesRef: GetTodayRemittancesRef;

export function getTodayRemittances(vars: GetTodayRemittancesVariables, options?: ExecuteQueryOptions): QueryPromise<GetTodayRemittancesData, GetTodayRemittancesVariables>;
export function getTodayRemittances(dc: DataConnect, vars: GetTodayRemittancesVariables, options?: ExecuteQueryOptions): QueryPromise<GetTodayRemittancesData, GetTodayRemittancesVariables>;

interface GetRemittanceShortfallsRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetRemittanceShortfallsVariables): QueryRef<GetRemittanceShortfallsData, GetRemittanceShortfallsVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: GetRemittanceShortfallsVariables): QueryRef<GetRemittanceShortfallsData, GetRemittanceShortfallsVariables>;
  operationName: string;
}
export const getRemittanceShortfallsRef: GetRemittanceShortfallsRef;

export function getRemittanceShortfalls(vars: GetRemittanceShortfallsVariables, options?: ExecuteQueryOptions): QueryPromise<GetRemittanceShortfallsData, GetRemittanceShortfallsVariables>;
export function getRemittanceShortfalls(dc: DataConnect, vars: GetRemittanceShortfallsVariables, options?: ExecuteQueryOptions): QueryPromise<GetRemittanceShortfallsData, GetRemittanceShortfallsVariables>;

interface GetActiveScheduleForDateRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetActiveScheduleForDateVariables): QueryRef<GetActiveScheduleForDateData, GetActiveScheduleForDateVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: GetActiveScheduleForDateVariables): QueryRef<GetActiveScheduleForDateData, GetActiveScheduleForDateVariables>;
  operationName: string;
}
export const getActiveScheduleForDateRef: GetActiveScheduleForDateRef;

export function getActiveScheduleForDate(vars: GetActiveScheduleForDateVariables, options?: ExecuteQueryOptions): QueryPromise<GetActiveScheduleForDateData, GetActiveScheduleForDateVariables>;
export function getActiveScheduleForDate(dc: DataConnect, vars: GetActiveScheduleForDateVariables, options?: ExecuteQueryOptions): QueryPromise<GetActiveScheduleForDateData, GetActiveScheduleForDateVariables>;

interface ListAllRemittanceSchedulesRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListAllRemittanceSchedulesData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<ListAllRemittanceSchedulesData, undefined>;
  operationName: string;
}
export const listAllRemittanceSchedulesRef: ListAllRemittanceSchedulesRef;

export function listAllRemittanceSchedules(options?: ExecuteQueryOptions): QueryPromise<ListAllRemittanceSchedulesData, undefined>;
export function listAllRemittanceSchedules(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListAllRemittanceSchedulesData, undefined>;

interface ListWaiversByRickshawRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: ListWaiversByRickshawVariables): QueryRef<ListWaiversByRickshawData, ListWaiversByRickshawVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: ListWaiversByRickshawVariables): QueryRef<ListWaiversByRickshawData, ListWaiversByRickshawVariables>;
  operationName: string;
}
export const listWaiversByRickshawRef: ListWaiversByRickshawRef;

export function listWaiversByRickshaw(vars: ListWaiversByRickshawVariables, options?: ExecuteQueryOptions): QueryPromise<ListWaiversByRickshawData, ListWaiversByRickshawVariables>;
export function listWaiversByRickshaw(dc: DataConnect, vars: ListWaiversByRickshawVariables, options?: ExecuteQueryOptions): QueryPromise<ListWaiversByRickshawData, ListWaiversByRickshawVariables>;

interface CheckWaiverForRickshawOnDateRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CheckWaiverForRickshawOnDateVariables): QueryRef<CheckWaiverForRickshawOnDateData, CheckWaiverForRickshawOnDateVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CheckWaiverForRickshawOnDateVariables): QueryRef<CheckWaiverForRickshawOnDateData, CheckWaiverForRickshawOnDateVariables>;
  operationName: string;
}
export const checkWaiverForRickshawOnDateRef: CheckWaiverForRickshawOnDateRef;

export function checkWaiverForRickshawOnDate(vars: CheckWaiverForRickshawOnDateVariables, options?: ExecuteQueryOptions): QueryPromise<CheckWaiverForRickshawOnDateData, CheckWaiverForRickshawOnDateVariables>;
export function checkWaiverForRickshawOnDate(dc: DataConnect, vars: CheckWaiverForRickshawOnDateVariables, options?: ExecuteQueryOptions): QueryPromise<CheckWaiverForRickshawOnDateData, CheckWaiverForRickshawOnDateVariables>;

interface ListAllHolidaysRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListAllHolidaysData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<ListAllHolidaysData, undefined>;
  operationName: string;
}
export const listAllHolidaysRef: ListAllHolidaysRef;

export function listAllHolidays(options?: ExecuteQueryOptions): QueryPromise<ListAllHolidaysData, undefined>;
export function listAllHolidays(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListAllHolidaysData, undefined>;

interface GetHolidayByDateRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetHolidayByDateVariables): QueryRef<GetHolidayByDateData, GetHolidayByDateVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: GetHolidayByDateVariables): QueryRef<GetHolidayByDateData, GetHolidayByDateVariables>;
  operationName: string;
}
export const getHolidayByDateRef: GetHolidayByDateRef;

export function getHolidayByDate(vars: GetHolidayByDateVariables, options?: ExecuteQueryOptions): QueryPromise<GetHolidayByDateData, GetHolidayByDateVariables>;
export function getHolidayByDate(dc: DataConnect, vars: GetHolidayByDateVariables, options?: ExecuteQueryOptions): QueryPromise<GetHolidayByDateData, GetHolidayByDateVariables>;

interface ListUpcomingHolidaysRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: ListUpcomingHolidaysVariables): QueryRef<ListUpcomingHolidaysData, ListUpcomingHolidaysVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: ListUpcomingHolidaysVariables): QueryRef<ListUpcomingHolidaysData, ListUpcomingHolidaysVariables>;
  operationName: string;
}
export const listUpcomingHolidaysRef: ListUpcomingHolidaysRef;

export function listUpcomingHolidays(vars: ListUpcomingHolidaysVariables, options?: ExecuteQueryOptions): QueryPromise<ListUpcomingHolidaysData, ListUpcomingHolidaysVariables>;
export function listUpcomingHolidays(dc: DataConnect, vars: ListUpcomingHolidaysVariables, options?: ExecuteQueryOptions): QueryPromise<ListUpcomingHolidaysData, ListUpcomingHolidaysVariables>;

interface ListAllExpensesRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListAllExpensesData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<ListAllExpensesData, undefined>;
  operationName: string;
}
export const listAllExpensesRef: ListAllExpensesRef;

export function listAllExpenses(options?: ExecuteQueryOptions): QueryPromise<ListAllExpensesData, undefined>;
export function listAllExpenses(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListAllExpensesData, undefined>;

interface ListExpensesByRickshawRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: ListExpensesByRickshawVariables): QueryRef<ListExpensesByRickshawData, ListExpensesByRickshawVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: ListExpensesByRickshawVariables): QueryRef<ListExpensesByRickshawData, ListExpensesByRickshawVariables>;
  operationName: string;
}
export const listExpensesByRickshawRef: ListExpensesByRickshawRef;

export function listExpensesByRickshaw(vars: ListExpensesByRickshawVariables, options?: ExecuteQueryOptions): QueryPromise<ListExpensesByRickshawData, ListExpensesByRickshawVariables>;
export function listExpensesByRickshaw(dc: DataConnect, vars: ListExpensesByRickshawVariables, options?: ExecuteQueryOptions): QueryPromise<ListExpensesByRickshawData, ListExpensesByRickshawVariables>;

interface ListExpensesByCategoryRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: ListExpensesByCategoryVariables): QueryRef<ListExpensesByCategoryData, ListExpensesByCategoryVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: ListExpensesByCategoryVariables): QueryRef<ListExpensesByCategoryData, ListExpensesByCategoryVariables>;
  operationName: string;
}
export const listExpensesByCategoryRef: ListExpensesByCategoryRef;

export function listExpensesByCategory(vars: ListExpensesByCategoryVariables, options?: ExecuteQueryOptions): QueryPromise<ListExpensesByCategoryData, ListExpensesByCategoryVariables>;
export function listExpensesByCategory(dc: DataConnect, vars: ListExpensesByCategoryVariables, options?: ExecuteQueryOptions): QueryPromise<ListExpensesByCategoryData, ListExpensesByCategoryVariables>;

interface ListExpensesByDateRangeRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: ListExpensesByDateRangeVariables): QueryRef<ListExpensesByDateRangeData, ListExpensesByDateRangeVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: ListExpensesByDateRangeVariables): QueryRef<ListExpensesByDateRangeData, ListExpensesByDateRangeVariables>;
  operationName: string;
}
export const listExpensesByDateRangeRef: ListExpensesByDateRangeRef;

export function listExpensesByDateRange(vars: ListExpensesByDateRangeVariables, options?: ExecuteQueryOptions): QueryPromise<ListExpensesByDateRangeData, ListExpensesByDateRangeVariables>;
export function listExpensesByDateRange(dc: DataConnect, vars: ListExpensesByDateRangeVariables, options?: ExecuteQueryOptions): QueryPromise<ListExpensesByDateRangeData, ListExpensesByDateRangeVariables>;

interface ListServiceRecordsByRickshawRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: ListServiceRecordsByRickshawVariables): QueryRef<ListServiceRecordsByRickshawData, ListServiceRecordsByRickshawVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: ListServiceRecordsByRickshawVariables): QueryRef<ListServiceRecordsByRickshawData, ListServiceRecordsByRickshawVariables>;
  operationName: string;
}
export const listServiceRecordsByRickshawRef: ListServiceRecordsByRickshawRef;

export function listServiceRecordsByRickshaw(vars: ListServiceRecordsByRickshawVariables, options?: ExecuteQueryOptions): QueryPromise<ListServiceRecordsByRickshawData, ListServiceRecordsByRickshawVariables>;
export function listServiceRecordsByRickshaw(dc: DataConnect, vars: ListServiceRecordsByRickshawVariables, options?: ExecuteQueryOptions): QueryPromise<ListServiceRecordsByRickshawData, ListServiceRecordsByRickshawVariables>;

interface ListServiceRecordsByDateRangeRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: ListServiceRecordsByDateRangeVariables): QueryRef<ListServiceRecordsByDateRangeData, ListServiceRecordsByDateRangeVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: ListServiceRecordsByDateRangeVariables): QueryRef<ListServiceRecordsByDateRangeData, ListServiceRecordsByDateRangeVariables>;
  operationName: string;
}
export const listServiceRecordsByDateRangeRef: ListServiceRecordsByDateRangeRef;

export function listServiceRecordsByDateRange(vars: ListServiceRecordsByDateRangeVariables, options?: ExecuteQueryOptions): QueryPromise<ListServiceRecordsByDateRangeData, ListServiceRecordsByDateRangeVariables>;
export function listServiceRecordsByDateRange(dc: DataConnect, vars: ListServiceRecordsByDateRangeVariables, options?: ExecuteQueryOptions): QueryPromise<ListServiceRecordsByDateRangeData, ListServiceRecordsByDateRangeVariables>;

interface GetLastServiceForRickshawRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetLastServiceForRickshawVariables): QueryRef<GetLastServiceForRickshawData, GetLastServiceForRickshawVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: GetLastServiceForRickshawVariables): QueryRef<GetLastServiceForRickshawData, GetLastServiceForRickshawVariables>;
  operationName: string;
}
export const getLastServiceForRickshawRef: GetLastServiceForRickshawRef;

export function getLastServiceForRickshaw(vars: GetLastServiceForRickshawVariables, options?: ExecuteQueryOptions): QueryPromise<GetLastServiceForRickshawData, GetLastServiceForRickshawVariables>;
export function getLastServiceForRickshaw(dc: DataConnect, vars: GetLastServiceForRickshawVariables, options?: ExecuteQueryOptions): QueryPromise<GetLastServiceForRickshawData, GetLastServiceForRickshawVariables>;

interface GetCurrentInsuranceCoverForRickshawRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetCurrentInsuranceCoverForRickshawVariables): QueryRef<GetCurrentInsuranceCoverForRickshawData, GetCurrentInsuranceCoverForRickshawVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: GetCurrentInsuranceCoverForRickshawVariables): QueryRef<GetCurrentInsuranceCoverForRickshawData, GetCurrentInsuranceCoverForRickshawVariables>;
  operationName: string;
}
export const getCurrentInsuranceCoverForRickshawRef: GetCurrentInsuranceCoverForRickshawRef;

export function getCurrentInsuranceCoverForRickshaw(vars: GetCurrentInsuranceCoverForRickshawVariables, options?: ExecuteQueryOptions): QueryPromise<GetCurrentInsuranceCoverForRickshawData, GetCurrentInsuranceCoverForRickshawVariables>;
export function getCurrentInsuranceCoverForRickshaw(dc: DataConnect, vars: GetCurrentInsuranceCoverForRickshawVariables, options?: ExecuteQueryOptions): QueryPromise<GetCurrentInsuranceCoverForRickshawData, GetCurrentInsuranceCoverForRickshawVariables>;

interface ListAllInsuranceCoversRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListAllInsuranceCoversData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<ListAllInsuranceCoversData, undefined>;
  operationName: string;
}
export const listAllInsuranceCoversRef: ListAllInsuranceCoversRef;

export function listAllInsuranceCovers(options?: ExecuteQueryOptions): QueryPromise<ListAllInsuranceCoversData, undefined>;
export function listAllInsuranceCovers(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListAllInsuranceCoversData, undefined>;

interface ListInsuranceExpiringSoonRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: ListInsuranceExpiringSoonVariables): QueryRef<ListInsuranceExpiringSoonData, ListInsuranceExpiringSoonVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: ListInsuranceExpiringSoonVariables): QueryRef<ListInsuranceExpiringSoonData, ListInsuranceExpiringSoonVariables>;
  operationName: string;
}
export const listInsuranceExpiringSoonRef: ListInsuranceExpiringSoonRef;

export function listInsuranceExpiringSoon(vars: ListInsuranceExpiringSoonVariables, options?: ExecuteQueryOptions): QueryPromise<ListInsuranceExpiringSoonData, ListInsuranceExpiringSoonVariables>;
export function listInsuranceExpiringSoon(dc: DataConnect, vars: ListInsuranceExpiringSoonVariables, options?: ExecuteQueryOptions): QueryPromise<ListInsuranceExpiringSoonData, ListInsuranceExpiringSoonVariables>;

interface ListAllIncidentsRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListAllIncidentsData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<ListAllIncidentsData, undefined>;
  operationName: string;
}
export const listAllIncidentsRef: ListAllIncidentsRef;

export function listAllIncidents(options?: ExecuteQueryOptions): QueryPromise<ListAllIncidentsData, undefined>;
export function listAllIncidents(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListAllIncidentsData, undefined>;

interface ListIncidentsByRickshawRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: ListIncidentsByRickshawVariables): QueryRef<ListIncidentsByRickshawData, ListIncidentsByRickshawVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: ListIncidentsByRickshawVariables): QueryRef<ListIncidentsByRickshawData, ListIncidentsByRickshawVariables>;
  operationName: string;
}
export const listIncidentsByRickshawRef: ListIncidentsByRickshawRef;

export function listIncidentsByRickshaw(vars: ListIncidentsByRickshawVariables, options?: ExecuteQueryOptions): QueryPromise<ListIncidentsByRickshawData, ListIncidentsByRickshawVariables>;
export function listIncidentsByRickshaw(dc: DataConnect, vars: ListIncidentsByRickshawVariables, options?: ExecuteQueryOptions): QueryPromise<ListIncidentsByRickshawData, ListIncidentsByRickshawVariables>;

interface ListUnresolvedIncidentsRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListUnresolvedIncidentsData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<ListUnresolvedIncidentsData, undefined>;
  operationName: string;
}
export const listUnresolvedIncidentsRef: ListUnresolvedIncidentsRef;

export function listUnresolvedIncidents(options?: ExecuteQueryOptions): QueryPromise<ListUnresolvedIncidentsData, undefined>;
export function listUnresolvedIncidents(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListUnresolvedIncidentsData, undefined>;

interface GetUserByIdRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetUserByIdVariables): QueryRef<GetUserByIdData, GetUserByIdVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: GetUserByIdVariables): QueryRef<GetUserByIdData, GetUserByIdVariables>;
  operationName: string;
}
export const getUserByIdRef: GetUserByIdRef;

export function getUserById(vars: GetUserByIdVariables, options?: ExecuteQueryOptions): QueryPromise<GetUserByIdData, GetUserByIdVariables>;
export function getUserById(dc: DataConnect, vars: GetUserByIdVariables, options?: ExecuteQueryOptions): QueryPromise<GetUserByIdData, GetUserByIdVariables>;

interface GetUserByEmailRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetUserByEmailVariables): QueryRef<GetUserByEmailData, GetUserByEmailVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: GetUserByEmailVariables): QueryRef<GetUserByEmailData, GetUserByEmailVariables>;
  operationName: string;
}
export const getUserByEmailRef: GetUserByEmailRef;

export function getUserByEmail(vars: GetUserByEmailVariables, options?: ExecuteQueryOptions): QueryPromise<GetUserByEmailData, GetUserByEmailVariables>;
export function getUserByEmail(dc: DataConnect, vars: GetUserByEmailVariables, options?: ExecuteQueryOptions): QueryPromise<GetUserByEmailData, GetUserByEmailVariables>;

interface ListAllUsersRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListAllUsersData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<ListAllUsersData, undefined>;
  operationName: string;
}
export const listAllUsersRef: ListAllUsersRef;

export function listAllUsers(options?: ExecuteQueryOptions): QueryPromise<ListAllUsersData, undefined>;
export function listAllUsers(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListAllUsersData, undefined>;

interface GetDashboardFleetSummaryRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<GetDashboardFleetSummaryData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<GetDashboardFleetSummaryData, undefined>;
  operationName: string;
}
export const getDashboardFleetSummaryRef: GetDashboardFleetSummaryRef;

export function getDashboardFleetSummary(options?: ExecuteQueryOptions): QueryPromise<GetDashboardFleetSummaryData, undefined>;
export function getDashboardFleetSummary(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<GetDashboardFleetSummaryData, undefined>;

interface GetDashboardTodayRemittancesRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetDashboardTodayRemittancesVariables): QueryRef<GetDashboardTodayRemittancesData, GetDashboardTodayRemittancesVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: GetDashboardTodayRemittancesVariables): QueryRef<GetDashboardTodayRemittancesData, GetDashboardTodayRemittancesVariables>;
  operationName: string;
}
export const getDashboardTodayRemittancesRef: GetDashboardTodayRemittancesRef;

export function getDashboardTodayRemittances(vars: GetDashboardTodayRemittancesVariables, options?: ExecuteQueryOptions): QueryPromise<GetDashboardTodayRemittancesData, GetDashboardTodayRemittancesVariables>;
export function getDashboardTodayRemittances(dc: DataConnect, vars: GetDashboardTodayRemittancesVariables, options?: ExecuteQueryOptions): QueryPromise<GetDashboardTodayRemittancesData, GetDashboardTodayRemittancesVariables>;

interface GetDashboardRecentActivityRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<GetDashboardRecentActivityData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<GetDashboardRecentActivityData, undefined>;
  operationName: string;
}
export const getDashboardRecentActivityRef: GetDashboardRecentActivityRef;

export function getDashboardRecentActivity(options?: ExecuteQueryOptions): QueryPromise<GetDashboardRecentActivityData, undefined>;
export function getDashboardRecentActivity(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<GetDashboardRecentActivityData, undefined>;

interface GetDashboardSystemAlertsRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetDashboardSystemAlertsVariables): QueryRef<GetDashboardSystemAlertsData, GetDashboardSystemAlertsVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: GetDashboardSystemAlertsVariables): QueryRef<GetDashboardSystemAlertsData, GetDashboardSystemAlertsVariables>;
  operationName: string;
}
export const getDashboardSystemAlertsRef: GetDashboardSystemAlertsRef;

export function getDashboardSystemAlerts(vars: GetDashboardSystemAlertsVariables, options?: ExecuteQueryOptions): QueryPromise<GetDashboardSystemAlertsData, GetDashboardSystemAlertsVariables>;
export function getDashboardSystemAlerts(dc: DataConnect, vars: GetDashboardSystemAlertsVariables, options?: ExecuteQueryOptions): QueryPromise<GetDashboardSystemAlertsData, GetDashboardSystemAlertsVariables>;

interface GetFinancialOverviewRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetFinancialOverviewVariables): QueryRef<GetFinancialOverviewData, GetFinancialOverviewVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: GetFinancialOverviewVariables): QueryRef<GetFinancialOverviewData, GetFinancialOverviewVariables>;
  operationName: string;
}
export const getFinancialOverviewRef: GetFinancialOverviewRef;

export function getFinancialOverview(vars: GetFinancialOverviewVariables, options?: ExecuteQueryOptions): QueryPromise<GetFinancialOverviewData, GetFinancialOverviewVariables>;
export function getFinancialOverview(dc: DataConnect, vars: GetFinancialOverviewVariables, options?: ExecuteQueryOptions): QueryPromise<GetFinancialOverviewData, GetFinancialOverviewVariables>;

interface GetExpenseBreakdownRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetExpenseBreakdownVariables): QueryRef<GetExpenseBreakdownData, GetExpenseBreakdownVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: GetExpenseBreakdownVariables): QueryRef<GetExpenseBreakdownData, GetExpenseBreakdownVariables>;
  operationName: string;
}
export const getExpenseBreakdownRef: GetExpenseBreakdownRef;

export function getExpenseBreakdown(vars: GetExpenseBreakdownVariables, options?: ExecuteQueryOptions): QueryPromise<GetExpenseBreakdownData, GetExpenseBreakdownVariables>;
export function getExpenseBreakdown(dc: DataConnect, vars: GetExpenseBreakdownVariables, options?: ExecuteQueryOptions): QueryPromise<GetExpenseBreakdownData, GetExpenseBreakdownVariables>;

interface GetWaiverImpactRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetWaiverImpactVariables): QueryRef<GetWaiverImpactData, GetWaiverImpactVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: GetWaiverImpactVariables): QueryRef<GetWaiverImpactData, GetWaiverImpactVariables>;
  operationName: string;
}
export const getWaiverImpactRef: GetWaiverImpactRef;

export function getWaiverImpact(vars: GetWaiverImpactVariables, options?: ExecuteQueryOptions): QueryPromise<GetWaiverImpactData, GetWaiverImpactVariables>;
export function getWaiverImpact(dc: DataConnect, vars: GetWaiverImpactVariables, options?: ExecuteQueryOptions): QueryPromise<GetWaiverImpactData, GetWaiverImpactVariables>;

interface GetAssetUtilizationRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<GetAssetUtilizationData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<GetAssetUtilizationData, undefined>;
  operationName: string;
}
export const getAssetUtilizationRef: GetAssetUtilizationRef;

export function getAssetUtilization(options?: ExecuteQueryOptions): QueryPromise<GetAssetUtilizationData, undefined>;
export function getAssetUtilization(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<GetAssetUtilizationData, undefined>;

interface GetServiceHistoryRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars?: GetServiceHistoryVariables): QueryRef<GetServiceHistoryData, GetServiceHistoryVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars?: GetServiceHistoryVariables): QueryRef<GetServiceHistoryData, GetServiceHistoryVariables>;
  operationName: string;
}
export const getServiceHistoryRef: GetServiceHistoryRef;

export function getServiceHistory(vars?: GetServiceHistoryVariables, options?: ExecuteQueryOptions): QueryPromise<GetServiceHistoryData, GetServiceHistoryVariables>;
export function getServiceHistory(dc: DataConnect, vars?: GetServiceHistoryVariables, options?: ExecuteQueryOptions): QueryPromise<GetServiceHistoryData, GetServiceHistoryVariables>;

interface GetIncidentAnalysisRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars?: GetIncidentAnalysisVariables): QueryRef<GetIncidentAnalysisData, GetIncidentAnalysisVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars?: GetIncidentAnalysisVariables): QueryRef<GetIncidentAnalysisData, GetIncidentAnalysisVariables>;
  operationName: string;
}
export const getIncidentAnalysisRef: GetIncidentAnalysisRef;

export function getIncidentAnalysis(vars?: GetIncidentAnalysisVariables, options?: ExecuteQueryOptions): QueryPromise<GetIncidentAnalysisData, GetIncidentAnalysisVariables>;
export function getIncidentAnalysis(dc: DataConnect, vars?: GetIncidentAnalysisVariables, options?: ExecuteQueryOptions): QueryPromise<GetIncidentAnalysisData, GetIncidentAnalysisVariables>;

interface GetAssignmentHistoryRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<GetAssignmentHistoryData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<GetAssignmentHistoryData, undefined>;
  operationName: string;
}
export const getAssignmentHistoryRef: GetAssignmentHistoryRef;

export function getAssignmentHistory(options?: ExecuteQueryOptions): QueryPromise<GetAssignmentHistoryData, undefined>;
export function getAssignmentHistory(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<GetAssignmentHistoryData, undefined>;

interface GetInsuranceRiskRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetInsuranceRiskVariables): QueryRef<GetInsuranceRiskData, GetInsuranceRiskVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: GetInsuranceRiskVariables): QueryRef<GetInsuranceRiskData, GetInsuranceRiskVariables>;
  operationName: string;
}
export const getInsuranceRiskRef: GetInsuranceRiskRef;

export function getInsuranceRisk(vars: GetInsuranceRiskVariables, options?: ExecuteQueryOptions): QueryPromise<GetInsuranceRiskData, GetInsuranceRiskVariables>;
export function getInsuranceRisk(dc: DataConnect, vars: GetInsuranceRiskVariables, options?: ExecuteQueryOptions): QueryPromise<GetInsuranceRiskData, GetInsuranceRiskVariables>;

interface GetAssignmentHistoryForOperatorRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetAssignmentHistoryForOperatorVariables): QueryRef<GetAssignmentHistoryForOperatorData, GetAssignmentHistoryForOperatorVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: GetAssignmentHistoryForOperatorVariables): QueryRef<GetAssignmentHistoryForOperatorData, GetAssignmentHistoryForOperatorVariables>;
  operationName: string;
}
export const getAssignmentHistoryForOperatorRef: GetAssignmentHistoryForOperatorRef;

export function getAssignmentHistoryForOperator(vars: GetAssignmentHistoryForOperatorVariables, options?: ExecuteQueryOptions): QueryPromise<GetAssignmentHistoryForOperatorData, GetAssignmentHistoryForOperatorVariables>;
export function getAssignmentHistoryForOperator(dc: DataConnect, vars: GetAssignmentHistoryForOperatorVariables, options?: ExecuteQueryOptions): QueryPromise<GetAssignmentHistoryForOperatorData, GetAssignmentHistoryForOperatorVariables>;

interface GetLicenseRiskRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetLicenseRiskVariables): QueryRef<GetLicenseRiskData, GetLicenseRiskVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: GetLicenseRiskVariables): QueryRef<GetLicenseRiskData, GetLicenseRiskVariables>;
  operationName: string;
}
export const getLicenseRiskRef: GetLicenseRiskRef;

export function getLicenseRisk(vars: GetLicenseRiskVariables, options?: ExecuteQueryOptions): QueryPromise<GetLicenseRiskData, GetLicenseRiskVariables>;
export function getLicenseRisk(dc: DataConnect, vars: GetLicenseRiskVariables, options?: ExecuteQueryOptions): QueryPromise<GetLicenseRiskData, GetLicenseRiskVariables>;

interface CreateUserRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateUserVariables): MutationRef<CreateUserData, CreateUserVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateUserVariables): MutationRef<CreateUserData, CreateUserVariables>;
  operationName: string;
}
export const createUserRef: CreateUserRef;

export function createUser(vars: CreateUserVariables): MutationPromise<CreateUserData, CreateUserVariables>;
export function createUser(dc: DataConnect, vars: CreateUserVariables): MutationPromise<CreateUserData, CreateUserVariables>;

interface UpdateUserRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateUserVariables): MutationRef<UpdateUserData, UpdateUserVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: UpdateUserVariables): MutationRef<UpdateUserData, UpdateUserVariables>;
  operationName: string;
}
export const updateUserRef: UpdateUserRef;

export function updateUser(vars: UpdateUserVariables): MutationPromise<UpdateUserData, UpdateUserVariables>;
export function updateUser(dc: DataConnect, vars: UpdateUserVariables): MutationPromise<UpdateUserData, UpdateUserVariables>;

interface UpdateUserPasswordRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateUserPasswordVariables): MutationRef<UpdateUserPasswordData, UpdateUserPasswordVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: UpdateUserPasswordVariables): MutationRef<UpdateUserPasswordData, UpdateUserPasswordVariables>;
  operationName: string;
}
export const updateUserPasswordRef: UpdateUserPasswordRef;

export function updateUserPassword(vars: UpdateUserPasswordVariables): MutationPromise<UpdateUserPasswordData, UpdateUserPasswordVariables>;
export function updateUserPassword(dc: DataConnect, vars: UpdateUserPasswordVariables): MutationPromise<UpdateUserPasswordData, UpdateUserPasswordVariables>;

interface UpdateUserLastLoginRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateUserLastLoginVariables): MutationRef<UpdateUserLastLoginData, UpdateUserLastLoginVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: UpdateUserLastLoginVariables): MutationRef<UpdateUserLastLoginData, UpdateUserLastLoginVariables>;
  operationName: string;
}
export const updateUserLastLoginRef: UpdateUserLastLoginRef;

export function updateUserLastLogin(vars: UpdateUserLastLoginVariables): MutationPromise<UpdateUserLastLoginData, UpdateUserLastLoginVariables>;
export function updateUserLastLogin(dc: DataConnect, vars: UpdateUserLastLoginVariables): MutationPromise<UpdateUserLastLoginData, UpdateUserLastLoginVariables>;

interface DeactivateUserRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeactivateUserVariables): MutationRef<DeactivateUserData, DeactivateUserVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: DeactivateUserVariables): MutationRef<DeactivateUserData, DeactivateUserVariables>;
  operationName: string;
}
export const deactivateUserRef: DeactivateUserRef;

export function deactivateUser(vars: DeactivateUserVariables): MutationPromise<DeactivateUserData, DeactivateUserVariables>;
export function deactivateUser(dc: DataConnect, vars: DeactivateUserVariables): MutationPromise<DeactivateUserData, DeactivateUserVariables>;

interface ReactivateUserRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: ReactivateUserVariables): MutationRef<ReactivateUserData, ReactivateUserVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: ReactivateUserVariables): MutationRef<ReactivateUserData, ReactivateUserVariables>;
  operationName: string;
}
export const reactivateUserRef: ReactivateUserRef;

export function reactivateUser(vars: ReactivateUserVariables): MutationPromise<ReactivateUserData, ReactivateUserVariables>;
export function reactivateUser(dc: DataConnect, vars: ReactivateUserVariables): MutationPromise<ReactivateUserData, ReactivateUserVariables>;

interface DeleteUserRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteUserVariables): MutationRef<DeleteUserData, DeleteUserVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: DeleteUserVariables): MutationRef<DeleteUserData, DeleteUserVariables>;
  operationName: string;
}
export const deleteUserRef: DeleteUserRef;

export function deleteUser(vars: DeleteUserVariables): MutationPromise<DeleteUserData, DeleteUserVariables>;
export function deleteUser(dc: DataConnect, vars: DeleteUserVariables): MutationPromise<DeleteUserData, DeleteUserVariables>;

interface CreateRickshawRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateRickshawVariables): MutationRef<CreateRickshawData, CreateRickshawVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateRickshawVariables): MutationRef<CreateRickshawData, CreateRickshawVariables>;
  operationName: string;
}
export const createRickshawRef: CreateRickshawRef;

export function createRickshaw(vars: CreateRickshawVariables): MutationPromise<CreateRickshawData, CreateRickshawVariables>;
export function createRickshaw(dc: DataConnect, vars: CreateRickshawVariables): MutationPromise<CreateRickshawData, CreateRickshawVariables>;

interface CreateRickshawWithDetailsRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateRickshawWithDetailsVariables): MutationRef<CreateRickshawWithDetailsData, CreateRickshawWithDetailsVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateRickshawWithDetailsVariables): MutationRef<CreateRickshawWithDetailsData, CreateRickshawWithDetailsVariables>;
  operationName: string;
}
export const createRickshawWithDetailsRef: CreateRickshawWithDetailsRef;

export function createRickshawWithDetails(vars: CreateRickshawWithDetailsVariables): MutationPromise<CreateRickshawWithDetailsData, CreateRickshawWithDetailsVariables>;
export function createRickshawWithDetails(dc: DataConnect, vars: CreateRickshawWithDetailsVariables): MutationPromise<CreateRickshawWithDetailsData, CreateRickshawWithDetailsVariables>;

interface CreateRickshawWithInsuranceRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateRickshawWithInsuranceVariables): MutationRef<CreateRickshawWithInsuranceData, CreateRickshawWithInsuranceVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateRickshawWithInsuranceVariables): MutationRef<CreateRickshawWithInsuranceData, CreateRickshawWithInsuranceVariables>;
  operationName: string;
}
export const createRickshawWithInsuranceRef: CreateRickshawWithInsuranceRef;

export function createRickshawWithInsurance(vars: CreateRickshawWithInsuranceVariables): MutationPromise<CreateRickshawWithInsuranceData, CreateRickshawWithInsuranceVariables>;
export function createRickshawWithInsurance(dc: DataConnect, vars: CreateRickshawWithInsuranceVariables): MutationPromise<CreateRickshawWithInsuranceData, CreateRickshawWithInsuranceVariables>;

interface UpdateRickshawRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateRickshawVariables): MutationRef<UpdateRickshawData, UpdateRickshawVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: UpdateRickshawVariables): MutationRef<UpdateRickshawData, UpdateRickshawVariables>;
  operationName: string;
}
export const updateRickshawRef: UpdateRickshawRef;

export function updateRickshaw(vars: UpdateRickshawVariables): MutationPromise<UpdateRickshawData, UpdateRickshawVariables>;
export function updateRickshaw(dc: DataConnect, vars: UpdateRickshawVariables): MutationPromise<UpdateRickshawData, UpdateRickshawVariables>;

interface UpdateRickshawStatusRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateRickshawStatusVariables): MutationRef<UpdateRickshawStatusData, UpdateRickshawStatusVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: UpdateRickshawStatusVariables): MutationRef<UpdateRickshawStatusData, UpdateRickshawStatusVariables>;
  operationName: string;
}
export const updateRickshawStatusRef: UpdateRickshawStatusRef;

export function updateRickshawStatus(vars: UpdateRickshawStatusVariables): MutationPromise<UpdateRickshawStatusData, UpdateRickshawStatusVariables>;
export function updateRickshawStatus(dc: DataConnect, vars: UpdateRickshawStatusVariables): MutationPromise<UpdateRickshawStatusData, UpdateRickshawStatusVariables>;

interface UpdateRickshawImageRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateRickshawImageVariables): MutationRef<UpdateRickshawImageData, UpdateRickshawImageVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: UpdateRickshawImageVariables): MutationRef<UpdateRickshawImageData, UpdateRickshawImageVariables>;
  operationName: string;
}
export const updateRickshawImageRef: UpdateRickshawImageRef;

export function updateRickshawImage(vars: UpdateRickshawImageVariables): MutationPromise<UpdateRickshawImageData, UpdateRickshawImageVariables>;
export function updateRickshawImage(dc: DataConnect, vars: UpdateRickshawImageVariables): MutationPromise<UpdateRickshawImageData, UpdateRickshawImageVariables>;

interface UpdateRickshawDocumentRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateRickshawDocumentVariables): MutationRef<UpdateRickshawDocumentData, UpdateRickshawDocumentVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: UpdateRickshawDocumentVariables): MutationRef<UpdateRickshawDocumentData, UpdateRickshawDocumentVariables>;
  operationName: string;
}
export const updateRickshawDocumentRef: UpdateRickshawDocumentRef;

export function updateRickshawDocument(vars: UpdateRickshawDocumentVariables): MutationPromise<UpdateRickshawDocumentData, UpdateRickshawDocumentVariables>;
export function updateRickshawDocument(dc: DataConnect, vars: UpdateRickshawDocumentVariables): MutationPromise<UpdateRickshawDocumentData, UpdateRickshawDocumentVariables>;

interface DeleteRickshawRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteRickshawVariables): MutationRef<DeleteRickshawData, DeleteRickshawVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: DeleteRickshawVariables): MutationRef<DeleteRickshawData, DeleteRickshawVariables>;
  operationName: string;
}
export const deleteRickshawRef: DeleteRickshawRef;

export function deleteRickshaw(vars: DeleteRickshawVariables): MutationPromise<DeleteRickshawData, DeleteRickshawVariables>;
export function deleteRickshaw(dc: DataConnect, vars: DeleteRickshawVariables): MutationPromise<DeleteRickshawData, DeleteRickshawVariables>;

interface CreateHolidayRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateHolidayVariables): MutationRef<CreateHolidayData, CreateHolidayVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateHolidayVariables): MutationRef<CreateHolidayData, CreateHolidayVariables>;
  operationName: string;
}
export const createHolidayRef: CreateHolidayRef;

export function createHoliday(vars: CreateHolidayVariables): MutationPromise<CreateHolidayData, CreateHolidayVariables>;
export function createHoliday(dc: DataConnect, vars: CreateHolidayVariables): MutationPromise<CreateHolidayData, CreateHolidayVariables>;

interface UpdateHolidayRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateHolidayVariables): MutationRef<UpdateHolidayData, UpdateHolidayVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: UpdateHolidayVariables): MutationRef<UpdateHolidayData, UpdateHolidayVariables>;
  operationName: string;
}
export const updateHolidayRef: UpdateHolidayRef;

export function updateHoliday(vars: UpdateHolidayVariables): MutationPromise<UpdateHolidayData, UpdateHolidayVariables>;
export function updateHoliday(dc: DataConnect, vars: UpdateHolidayVariables): MutationPromise<UpdateHolidayData, UpdateHolidayVariables>;

interface DeleteHolidayRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteHolidayVariables): MutationRef<DeleteHolidayData, DeleteHolidayVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: DeleteHolidayVariables): MutationRef<DeleteHolidayData, DeleteHolidayVariables>;
  operationName: string;
}
export const deleteHolidayRef: DeleteHolidayRef;

export function deleteHoliday(vars: DeleteHolidayVariables): MutationPromise<DeleteHolidayData, DeleteHolidayVariables>;
export function deleteHoliday(dc: DataConnect, vars: DeleteHolidayVariables): MutationPromise<DeleteHolidayData, DeleteHolidayVariables>;

interface CreateInsuranceCoverRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateInsuranceCoverVariables): MutationRef<CreateInsuranceCoverData, CreateInsuranceCoverVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateInsuranceCoverVariables): MutationRef<CreateInsuranceCoverData, CreateInsuranceCoverVariables>;
  operationName: string;
}
export const createInsuranceCoverRef: CreateInsuranceCoverRef;

export function createInsuranceCover(vars: CreateInsuranceCoverVariables): MutationPromise<CreateInsuranceCoverData, CreateInsuranceCoverVariables>;
export function createInsuranceCover(dc: DataConnect, vars: CreateInsuranceCoverVariables): MutationPromise<CreateInsuranceCoverData, CreateInsuranceCoverVariables>;

interface UpdateInsuranceCoverRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateInsuranceCoverVariables): MutationRef<UpdateInsuranceCoverData, UpdateInsuranceCoverVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: UpdateInsuranceCoverVariables): MutationRef<UpdateInsuranceCoverData, UpdateInsuranceCoverVariables>;
  operationName: string;
}
export const updateInsuranceCoverRef: UpdateInsuranceCoverRef;

export function updateInsuranceCover(vars: UpdateInsuranceCoverVariables): MutationPromise<UpdateInsuranceCoverData, UpdateInsuranceCoverVariables>;
export function updateInsuranceCover(dc: DataConnect, vars: UpdateInsuranceCoverVariables): MutationPromise<UpdateInsuranceCoverData, UpdateInsuranceCoverVariables>;

interface UpdateInsuranceCoverDocumentRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateInsuranceCoverDocumentVariables): MutationRef<UpdateInsuranceCoverDocumentData, UpdateInsuranceCoverDocumentVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: UpdateInsuranceCoverDocumentVariables): MutationRef<UpdateInsuranceCoverDocumentData, UpdateInsuranceCoverDocumentVariables>;
  operationName: string;
}
export const updateInsuranceCoverDocumentRef: UpdateInsuranceCoverDocumentRef;

export function updateInsuranceCoverDocument(vars: UpdateInsuranceCoverDocumentVariables): MutationPromise<UpdateInsuranceCoverDocumentData, UpdateInsuranceCoverDocumentVariables>;
export function updateInsuranceCoverDocument(dc: DataConnect, vars: UpdateInsuranceCoverDocumentVariables): MutationPromise<UpdateInsuranceCoverDocumentData, UpdateInsuranceCoverDocumentVariables>;

interface DeleteInsuranceCoverRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteInsuranceCoverVariables): MutationRef<DeleteInsuranceCoverData, DeleteInsuranceCoverVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: DeleteInsuranceCoverVariables): MutationRef<DeleteInsuranceCoverData, DeleteInsuranceCoverVariables>;
  operationName: string;
}
export const deleteInsuranceCoverRef: DeleteInsuranceCoverRef;

export function deleteInsuranceCover(vars: DeleteInsuranceCoverVariables): MutationPromise<DeleteInsuranceCoverData, DeleteInsuranceCoverVariables>;
export function deleteInsuranceCover(dc: DataConnect, vars: DeleteInsuranceCoverVariables): MutationPromise<DeleteInsuranceCoverData, DeleteInsuranceCoverVariables>;

interface CreateOperatorRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateOperatorVariables): MutationRef<CreateOperatorData, CreateOperatorVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateOperatorVariables): MutationRef<CreateOperatorData, CreateOperatorVariables>;
  operationName: string;
}
export const createOperatorRef: CreateOperatorRef;

export function createOperator(vars: CreateOperatorVariables): MutationPromise<CreateOperatorData, CreateOperatorVariables>;
export function createOperator(dc: DataConnect, vars: CreateOperatorVariables): MutationPromise<CreateOperatorData, CreateOperatorVariables>;

interface UpdateOperatorRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateOperatorVariables): MutationRef<UpdateOperatorData, UpdateOperatorVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: UpdateOperatorVariables): MutationRef<UpdateOperatorData, UpdateOperatorVariables>;
  operationName: string;
}
export const updateOperatorRef: UpdateOperatorRef;

export function updateOperator(vars: UpdateOperatorVariables): MutationPromise<UpdateOperatorData, UpdateOperatorVariables>;
export function updateOperator(dc: DataConnect, vars: UpdateOperatorVariables): MutationPromise<UpdateOperatorData, UpdateOperatorVariables>;

interface UpdateOperatorAvatarRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateOperatorAvatarVariables): MutationRef<UpdateOperatorAvatarData, UpdateOperatorAvatarVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: UpdateOperatorAvatarVariables): MutationRef<UpdateOperatorAvatarData, UpdateOperatorAvatarVariables>;
  operationName: string;
}
export const updateOperatorAvatarRef: UpdateOperatorAvatarRef;

export function updateOperatorAvatar(vars: UpdateOperatorAvatarVariables): MutationPromise<UpdateOperatorAvatarData, UpdateOperatorAvatarVariables>;
export function updateOperatorAvatar(dc: DataConnect, vars: UpdateOperatorAvatarVariables): MutationPromise<UpdateOperatorAvatarData, UpdateOperatorAvatarVariables>;

interface UpdateOperatorLicenseDocumentRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateOperatorLicenseDocumentVariables): MutationRef<UpdateOperatorLicenseDocumentData, UpdateOperatorLicenseDocumentVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: UpdateOperatorLicenseDocumentVariables): MutationRef<UpdateOperatorLicenseDocumentData, UpdateOperatorLicenseDocumentVariables>;
  operationName: string;
}
export const updateOperatorLicenseDocumentRef: UpdateOperatorLicenseDocumentRef;

export function updateOperatorLicenseDocument(vars: UpdateOperatorLicenseDocumentVariables): MutationPromise<UpdateOperatorLicenseDocumentData, UpdateOperatorLicenseDocumentVariables>;
export function updateOperatorLicenseDocument(dc: DataConnect, vars: UpdateOperatorLicenseDocumentVariables): MutationPromise<UpdateOperatorLicenseDocumentData, UpdateOperatorLicenseDocumentVariables>;

interface RenewOperatorLicenseRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: RenewOperatorLicenseVariables): MutationRef<RenewOperatorLicenseData, RenewOperatorLicenseVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: RenewOperatorLicenseVariables): MutationRef<RenewOperatorLicenseData, RenewOperatorLicenseVariables>;
  operationName: string;
}
export const renewOperatorLicenseRef: RenewOperatorLicenseRef;

export function renewOperatorLicense(vars: RenewOperatorLicenseVariables): MutationPromise<RenewOperatorLicenseData, RenewOperatorLicenseVariables>;
export function renewOperatorLicense(dc: DataConnect, vars: RenewOperatorLicenseVariables): MutationPromise<RenewOperatorLicenseData, RenewOperatorLicenseVariables>;

interface DeactivateOperatorRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeactivateOperatorVariables): MutationRef<DeactivateOperatorData, DeactivateOperatorVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: DeactivateOperatorVariables): MutationRef<DeactivateOperatorData, DeactivateOperatorVariables>;
  operationName: string;
}
export const deactivateOperatorRef: DeactivateOperatorRef;

export function deactivateOperator(vars: DeactivateOperatorVariables): MutationPromise<DeactivateOperatorData, DeactivateOperatorVariables>;
export function deactivateOperator(dc: DataConnect, vars: DeactivateOperatorVariables): MutationPromise<DeactivateOperatorData, DeactivateOperatorVariables>;

interface ReactivateOperatorRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: ReactivateOperatorVariables): MutationRef<ReactivateOperatorData, ReactivateOperatorVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: ReactivateOperatorVariables): MutationRef<ReactivateOperatorData, ReactivateOperatorVariables>;
  operationName: string;
}
export const reactivateOperatorRef: ReactivateOperatorRef;

export function reactivateOperator(vars: ReactivateOperatorVariables): MutationPromise<ReactivateOperatorData, ReactivateOperatorVariables>;
export function reactivateOperator(dc: DataConnect, vars: ReactivateOperatorVariables): MutationPromise<ReactivateOperatorData, ReactivateOperatorVariables>;

interface DeleteOperatorRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteOperatorVariables): MutationRef<DeleteOperatorData, DeleteOperatorVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: DeleteOperatorVariables): MutationRef<DeleteOperatorData, DeleteOperatorVariables>;
  operationName: string;
}
export const deleteOperatorRef: DeleteOperatorRef;

export function deleteOperator(vars: DeleteOperatorVariables): MutationPromise<DeleteOperatorData, DeleteOperatorVariables>;
export function deleteOperator(dc: DataConnect, vars: DeleteOperatorVariables): MutationPromise<DeleteOperatorData, DeleteOperatorVariables>;

interface CreateAssignmentRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateAssignmentVariables): MutationRef<CreateAssignmentData, CreateAssignmentVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateAssignmentVariables): MutationRef<CreateAssignmentData, CreateAssignmentVariables>;
  operationName: string;
}
export const createAssignmentRef: CreateAssignmentRef;

export function createAssignment(vars: CreateAssignmentVariables): MutationPromise<CreateAssignmentData, CreateAssignmentVariables>;
export function createAssignment(dc: DataConnect, vars: CreateAssignmentVariables): MutationPromise<CreateAssignmentData, CreateAssignmentVariables>;

interface EndAssignmentRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: EndAssignmentVariables): MutationRef<EndAssignmentData, EndAssignmentVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: EndAssignmentVariables): MutationRef<EndAssignmentData, EndAssignmentVariables>;
  operationName: string;
}
export const endAssignmentRef: EndAssignmentRef;

export function endAssignment(vars: EndAssignmentVariables): MutationPromise<EndAssignmentData, EndAssignmentVariables>;
export function endAssignment(dc: DataConnect, vars: EndAssignmentVariables): MutationPromise<EndAssignmentData, EndAssignmentVariables>;

interface UpdateAssignmentStartDateRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateAssignmentStartDateVariables): MutationRef<UpdateAssignmentStartDateData, UpdateAssignmentStartDateVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: UpdateAssignmentStartDateVariables): MutationRef<UpdateAssignmentStartDateData, UpdateAssignmentStartDateVariables>;
  operationName: string;
}
export const updateAssignmentStartDateRef: UpdateAssignmentStartDateRef;

export function updateAssignmentStartDate(vars: UpdateAssignmentStartDateVariables): MutationPromise<UpdateAssignmentStartDateData, UpdateAssignmentStartDateVariables>;
export function updateAssignmentStartDate(dc: DataConnect, vars: UpdateAssignmentStartDateVariables): MutationPromise<UpdateAssignmentStartDateData, UpdateAssignmentStartDateVariables>;

interface DeleteAssignmentRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteAssignmentVariables): MutationRef<DeleteAssignmentData, DeleteAssignmentVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: DeleteAssignmentVariables): MutationRef<DeleteAssignmentData, DeleteAssignmentVariables>;
  operationName: string;
}
export const deleteAssignmentRef: DeleteAssignmentRef;

export function deleteAssignment(vars: DeleteAssignmentVariables): MutationPromise<DeleteAssignmentData, DeleteAssignmentVariables>;
export function deleteAssignment(dc: DataConnect, vars: DeleteAssignmentVariables): MutationPromise<DeleteAssignmentData, DeleteAssignmentVariables>;

interface CreateRemittanceRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateRemittanceVariables): MutationRef<CreateRemittanceData, CreateRemittanceVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateRemittanceVariables): MutationRef<CreateRemittanceData, CreateRemittanceVariables>;
  operationName: string;
}
export const createRemittanceRef: CreateRemittanceRef;

export function createRemittance(vars: CreateRemittanceVariables): MutationPromise<CreateRemittanceData, CreateRemittanceVariables>;
export function createRemittance(dc: DataConnect, vars: CreateRemittanceVariables): MutationPromise<CreateRemittanceData, CreateRemittanceVariables>;

interface UpdateRemittanceRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateRemittanceVariables): MutationRef<UpdateRemittanceData, UpdateRemittanceVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: UpdateRemittanceVariables): MutationRef<UpdateRemittanceData, UpdateRemittanceVariables>;
  operationName: string;
}
export const updateRemittanceRef: UpdateRemittanceRef;

export function updateRemittance(vars: UpdateRemittanceVariables): MutationPromise<UpdateRemittanceData, UpdateRemittanceVariables>;
export function updateRemittance(dc: DataConnect, vars: UpdateRemittanceVariables): MutationPromise<UpdateRemittanceData, UpdateRemittanceVariables>;

interface DeleteRemittanceRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteRemittanceVariables): MutationRef<DeleteRemittanceData, DeleteRemittanceVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: DeleteRemittanceVariables): MutationRef<DeleteRemittanceData, DeleteRemittanceVariables>;
  operationName: string;
}
export const deleteRemittanceRef: DeleteRemittanceRef;

export function deleteRemittance(vars: DeleteRemittanceVariables): MutationPromise<DeleteRemittanceData, DeleteRemittanceVariables>;
export function deleteRemittance(dc: DataConnect, vars: DeleteRemittanceVariables): MutationPromise<DeleteRemittanceData, DeleteRemittanceVariables>;

interface CreateRemittanceScheduleRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateRemittanceScheduleVariables): MutationRef<CreateRemittanceScheduleData, CreateRemittanceScheduleVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateRemittanceScheduleVariables): MutationRef<CreateRemittanceScheduleData, CreateRemittanceScheduleVariables>;
  operationName: string;
}
export const createRemittanceScheduleRef: CreateRemittanceScheduleRef;

export function createRemittanceSchedule(vars: CreateRemittanceScheduleVariables): MutationPromise<CreateRemittanceScheduleData, CreateRemittanceScheduleVariables>;
export function createRemittanceSchedule(dc: DataConnect, vars: CreateRemittanceScheduleVariables): MutationPromise<CreateRemittanceScheduleData, CreateRemittanceScheduleVariables>;

interface UpdateRemittanceScheduleRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateRemittanceScheduleVariables): MutationRef<UpdateRemittanceScheduleData, UpdateRemittanceScheduleVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: UpdateRemittanceScheduleVariables): MutationRef<UpdateRemittanceScheduleData, UpdateRemittanceScheduleVariables>;
  operationName: string;
}
export const updateRemittanceScheduleRef: UpdateRemittanceScheduleRef;

export function updateRemittanceSchedule(vars: UpdateRemittanceScheduleVariables): MutationPromise<UpdateRemittanceScheduleData, UpdateRemittanceScheduleVariables>;
export function updateRemittanceSchedule(dc: DataConnect, vars: UpdateRemittanceScheduleVariables): MutationPromise<UpdateRemittanceScheduleData, UpdateRemittanceScheduleVariables>;

interface ExpireRemittanceScheduleRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: ExpireRemittanceScheduleVariables): MutationRef<ExpireRemittanceScheduleData, ExpireRemittanceScheduleVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: ExpireRemittanceScheduleVariables): MutationRef<ExpireRemittanceScheduleData, ExpireRemittanceScheduleVariables>;
  operationName: string;
}
export const expireRemittanceScheduleRef: ExpireRemittanceScheduleRef;

export function expireRemittanceSchedule(vars: ExpireRemittanceScheduleVariables): MutationPromise<ExpireRemittanceScheduleData, ExpireRemittanceScheduleVariables>;
export function expireRemittanceSchedule(dc: DataConnect, vars: ExpireRemittanceScheduleVariables): MutationPromise<ExpireRemittanceScheduleData, ExpireRemittanceScheduleVariables>;

interface DeleteRemittanceScheduleRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteRemittanceScheduleVariables): MutationRef<DeleteRemittanceScheduleData, DeleteRemittanceScheduleVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: DeleteRemittanceScheduleVariables): MutationRef<DeleteRemittanceScheduleData, DeleteRemittanceScheduleVariables>;
  operationName: string;
}
export const deleteRemittanceScheduleRef: DeleteRemittanceScheduleRef;

export function deleteRemittanceSchedule(vars: DeleteRemittanceScheduleVariables): MutationPromise<DeleteRemittanceScheduleData, DeleteRemittanceScheduleVariables>;
export function deleteRemittanceSchedule(dc: DataConnect, vars: DeleteRemittanceScheduleVariables): MutationPromise<DeleteRemittanceScheduleData, DeleteRemittanceScheduleVariables>;

interface CreateRemittanceWaiverRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateRemittanceWaiverVariables): MutationRef<CreateRemittanceWaiverData, CreateRemittanceWaiverVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateRemittanceWaiverVariables): MutationRef<CreateRemittanceWaiverData, CreateRemittanceWaiverVariables>;
  operationName: string;
}
export const createRemittanceWaiverRef: CreateRemittanceWaiverRef;

export function createRemittanceWaiver(vars: CreateRemittanceWaiverVariables): MutationPromise<CreateRemittanceWaiverData, CreateRemittanceWaiverVariables>;
export function createRemittanceWaiver(dc: DataConnect, vars: CreateRemittanceWaiverVariables): MutationPromise<CreateRemittanceWaiverData, CreateRemittanceWaiverVariables>;

interface UpdateRemittanceWaiverReasonRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateRemittanceWaiverReasonVariables): MutationRef<UpdateRemittanceWaiverReasonData, UpdateRemittanceWaiverReasonVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: UpdateRemittanceWaiverReasonVariables): MutationRef<UpdateRemittanceWaiverReasonData, UpdateRemittanceWaiverReasonVariables>;
  operationName: string;
}
export const updateRemittanceWaiverReasonRef: UpdateRemittanceWaiverReasonRef;

export function updateRemittanceWaiverReason(vars: UpdateRemittanceWaiverReasonVariables): MutationPromise<UpdateRemittanceWaiverReasonData, UpdateRemittanceWaiverReasonVariables>;
export function updateRemittanceWaiverReason(dc: DataConnect, vars: UpdateRemittanceWaiverReasonVariables): MutationPromise<UpdateRemittanceWaiverReasonData, UpdateRemittanceWaiverReasonVariables>;

interface DeleteRemittanceWaiverRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteRemittanceWaiverVariables): MutationRef<DeleteRemittanceWaiverData, DeleteRemittanceWaiverVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: DeleteRemittanceWaiverVariables): MutationRef<DeleteRemittanceWaiverData, DeleteRemittanceWaiverVariables>;
  operationName: string;
}
export const deleteRemittanceWaiverRef: DeleteRemittanceWaiverRef;

export function deleteRemittanceWaiver(vars: DeleteRemittanceWaiverVariables): MutationPromise<DeleteRemittanceWaiverData, DeleteRemittanceWaiverVariables>;
export function deleteRemittanceWaiver(dc: DataConnect, vars: DeleteRemittanceWaiverVariables): MutationPromise<DeleteRemittanceWaiverData, DeleteRemittanceWaiverVariables>;

interface CreateExpenseRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateExpenseVariables): MutationRef<CreateExpenseData, CreateExpenseVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateExpenseVariables): MutationRef<CreateExpenseData, CreateExpenseVariables>;
  operationName: string;
}
export const createExpenseRef: CreateExpenseRef;

export function createExpense(vars: CreateExpenseVariables): MutationPromise<CreateExpenseData, CreateExpenseVariables>;
export function createExpense(dc: DataConnect, vars: CreateExpenseVariables): MutationPromise<CreateExpenseData, CreateExpenseVariables>;

interface UpdateExpenseRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateExpenseVariables): MutationRef<UpdateExpenseData, UpdateExpenseVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: UpdateExpenseVariables): MutationRef<UpdateExpenseData, UpdateExpenseVariables>;
  operationName: string;
}
export const updateExpenseRef: UpdateExpenseRef;

export function updateExpense(vars: UpdateExpenseVariables): MutationPromise<UpdateExpenseData, UpdateExpenseVariables>;
export function updateExpense(dc: DataConnect, vars: UpdateExpenseVariables): MutationPromise<UpdateExpenseData, UpdateExpenseVariables>;

interface UpdateExpenseRickshawRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateExpenseRickshawVariables): MutationRef<UpdateExpenseRickshawData, UpdateExpenseRickshawVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: UpdateExpenseRickshawVariables): MutationRef<UpdateExpenseRickshawData, UpdateExpenseRickshawVariables>;
  operationName: string;
}
export const updateExpenseRickshawRef: UpdateExpenseRickshawRef;

export function updateExpenseRickshaw(vars: UpdateExpenseRickshawVariables): MutationPromise<UpdateExpenseRickshawData, UpdateExpenseRickshawVariables>;
export function updateExpenseRickshaw(dc: DataConnect, vars: UpdateExpenseRickshawVariables): MutationPromise<UpdateExpenseRickshawData, UpdateExpenseRickshawVariables>;

interface DeleteExpenseRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteExpenseVariables): MutationRef<DeleteExpenseData, DeleteExpenseVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: DeleteExpenseVariables): MutationRef<DeleteExpenseData, DeleteExpenseVariables>;
  operationName: string;
}
export const deleteExpenseRef: DeleteExpenseRef;

export function deleteExpense(vars: DeleteExpenseVariables): MutationPromise<DeleteExpenseData, DeleteExpenseVariables>;
export function deleteExpense(dc: DataConnect, vars: DeleteExpenseVariables): MutationPromise<DeleteExpenseData, DeleteExpenseVariables>;

interface CreateServiceRecordRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateServiceRecordVariables): MutationRef<CreateServiceRecordData, CreateServiceRecordVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateServiceRecordVariables): MutationRef<CreateServiceRecordData, CreateServiceRecordVariables>;
  operationName: string;
}
export const createServiceRecordRef: CreateServiceRecordRef;

export function createServiceRecord(vars: CreateServiceRecordVariables): MutationPromise<CreateServiceRecordData, CreateServiceRecordVariables>;
export function createServiceRecord(dc: DataConnect, vars: CreateServiceRecordVariables): MutationPromise<CreateServiceRecordData, CreateServiceRecordVariables>;

interface UpdateServiceRecordRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateServiceRecordVariables): MutationRef<UpdateServiceRecordData, UpdateServiceRecordVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: UpdateServiceRecordVariables): MutationRef<UpdateServiceRecordData, UpdateServiceRecordVariables>;
  operationName: string;
}
export const updateServiceRecordRef: UpdateServiceRecordRef;

export function updateServiceRecord(vars: UpdateServiceRecordVariables): MutationPromise<UpdateServiceRecordData, UpdateServiceRecordVariables>;
export function updateServiceRecord(dc: DataConnect, vars: UpdateServiceRecordVariables): MutationPromise<UpdateServiceRecordData, UpdateServiceRecordVariables>;

interface UpdateServiceRecordReceiptRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateServiceRecordReceiptVariables): MutationRef<UpdateServiceRecordReceiptData, UpdateServiceRecordReceiptVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: UpdateServiceRecordReceiptVariables): MutationRef<UpdateServiceRecordReceiptData, UpdateServiceRecordReceiptVariables>;
  operationName: string;
}
export const updateServiceRecordReceiptRef: UpdateServiceRecordReceiptRef;

export function updateServiceRecordReceipt(vars: UpdateServiceRecordReceiptVariables): MutationPromise<UpdateServiceRecordReceiptData, UpdateServiceRecordReceiptVariables>;
export function updateServiceRecordReceipt(dc: DataConnect, vars: UpdateServiceRecordReceiptVariables): MutationPromise<UpdateServiceRecordReceiptData, UpdateServiceRecordReceiptVariables>;

interface DeleteServiceRecordRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteServiceRecordVariables): MutationRef<DeleteServiceRecordData, DeleteServiceRecordVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: DeleteServiceRecordVariables): MutationRef<DeleteServiceRecordData, DeleteServiceRecordVariables>;
  operationName: string;
}
export const deleteServiceRecordRef: DeleteServiceRecordRef;

export function deleteServiceRecord(vars: DeleteServiceRecordVariables): MutationPromise<DeleteServiceRecordData, DeleteServiceRecordVariables>;
export function deleteServiceRecord(dc: DataConnect, vars: DeleteServiceRecordVariables): MutationPromise<DeleteServiceRecordData, DeleteServiceRecordVariables>;

interface CreateIncidentRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateIncidentVariables): MutationRef<CreateIncidentData, CreateIncidentVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateIncidentVariables): MutationRef<CreateIncidentData, CreateIncidentVariables>;
  operationName: string;
}
export const createIncidentRef: CreateIncidentRef;

export function createIncident(vars: CreateIncidentVariables): MutationPromise<CreateIncidentData, CreateIncidentVariables>;
export function createIncident(dc: DataConnect, vars: CreateIncidentVariables): MutationPromise<CreateIncidentData, CreateIncidentVariables>;

interface UpdateIncidentRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateIncidentVariables): MutationRef<UpdateIncidentData, UpdateIncidentVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: UpdateIncidentVariables): MutationRef<UpdateIncidentData, UpdateIncidentVariables>;
  operationName: string;
}
export const updateIncidentRef: UpdateIncidentRef;

export function updateIncident(vars: UpdateIncidentVariables): MutationPromise<UpdateIncidentData, UpdateIncidentVariables>;
export function updateIncident(dc: DataConnect, vars: UpdateIncidentVariables): MutationPromise<UpdateIncidentData, UpdateIncidentVariables>;

interface ResolveIncidentRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: ResolveIncidentVariables): MutationRef<ResolveIncidentData, ResolveIncidentVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: ResolveIncidentVariables): MutationRef<ResolveIncidentData, ResolveIncidentVariables>;
  operationName: string;
}
export const resolveIncidentRef: ResolveIncidentRef;

export function resolveIncident(vars: ResolveIncidentVariables): MutationPromise<ResolveIncidentData, ResolveIncidentVariables>;
export function resolveIncident(dc: DataConnect, vars: ResolveIncidentVariables): MutationPromise<ResolveIncidentData, ResolveIncidentVariables>;

interface ReopenIncidentRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: ReopenIncidentVariables): MutationRef<ReopenIncidentData, ReopenIncidentVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: ReopenIncidentVariables): MutationRef<ReopenIncidentData, ReopenIncidentVariables>;
  operationName: string;
}
export const reopenIncidentRef: ReopenIncidentRef;

export function reopenIncident(vars: ReopenIncidentVariables): MutationPromise<ReopenIncidentData, ReopenIncidentVariables>;
export function reopenIncident(dc: DataConnect, vars: ReopenIncidentVariables): MutationPromise<ReopenIncidentData, ReopenIncidentVariables>;

interface DeleteIncidentRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteIncidentVariables): MutationRef<DeleteIncidentData, DeleteIncidentVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: DeleteIncidentVariables): MutationRef<DeleteIncidentData, DeleteIncidentVariables>;
  operationName: string;
}
export const deleteIncidentRef: DeleteIncidentRef;

export function deleteIncident(vars: DeleteIncidentVariables): MutationPromise<DeleteIncidentData, DeleteIncidentVariables>;
export function deleteIncident(dc: DataConnect, vars: DeleteIncidentVariables): MutationPromise<DeleteIncidentData, DeleteIncidentVariables>;

