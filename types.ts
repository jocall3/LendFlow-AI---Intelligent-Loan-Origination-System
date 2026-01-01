
export enum ApplicationStatus {
    PENDING_REVIEW = 'PENDING_REVIEW',
    AI_PRE_SCREEN = 'AI_PRE_SCREEN',
    DOCUMENT_VERIFICATION = 'DOCUMENT_VERIFICATION',
    UNDERWRITING = 'UNDERWRITING',
    APPROVED = 'APPROVED',
    REJECTED = 'REJECTED',
    FUNDED = 'FUNDED',
    WITHDRAWN = 'WITHDRAWN',
}

export enum LoanType {
    PERSONAL = 'PERSONAL',
    BUSINESS = 'BUSINESS',
    MORTGAGE = 'MORTGAGE',
    AUTO = 'AUTO',
    SME = 'SME',
}

export enum RiskLevel {
    LOW = 'LOW',
    MEDIUM = 'MEDIUM',
    HIGH = 'HIGH',
    CRITICAL = 'CRITICAL',
    UNKNOWN = 'UNKNOWN',
}

export enum DocumentType {
    IDENTIFICATION = 'IDENTIFICATION',
    PROOF_OF_ADDRESS = 'PROOF_OF_ADDRESS',
    INCOME_STATEMENT = 'INCOME_STATEMENT',
    BANK_STATEMENT = 'BANK_STATEMENT',
    TAX_RETURNS = 'TAX_RETURNS',
    OTHER = 'OTHER',
}

export interface LoanApplicant {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    annualIncome: number;
    creditScore: number;
    employmentStatus: string;
}

export interface LoanApplication {
    id: string;
    applicantId: string;
    applicantName: string;
    loanType: LoanType;
    amountRequested: number;
    termMonths: number;
    purpose: string;
    applicationDate: string;
    status: ApplicationStatus;
    aiScore: number;
    riskLevel: RiskLevel;
    assignedUnderwriterName?: string;
    lastUpdated: string;
    documents: LoanDocument[];
    notes: ApplicationNote[];
    aiInsight?: string;
}

export interface LoanDocument {
    id: string;
    documentType: DocumentType;
    fileName: string;
    uploadDate: string;
    verificationStatus: 'PENDING' | 'VERIFIED' | 'REJECTED';
}

export interface ApplicationNote {
    id: string;
    authorName: string;
    timestamp: string;
    content: string;
    isPrivate: boolean;
}

export interface DashboardStats {
    totalApplications: number;
    totalAmountRequested: number;
    approvalRate: number;
    pendingCount: number;
}
