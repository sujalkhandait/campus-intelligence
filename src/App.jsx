import { jsx as _jsx } from "react/jsx-runtime";
import { PortalShell } from './components/PortalShell';
import { PortalProvider, usePortal } from './context/PortalContext';
import { AdminConsolePage } from './pages/AdminConsolePage';
import { AIAnalysisPage } from './pages/AIAnalysisPage';
import { AlumniConnectPage } from './pages/AlumniConnectPage';
import { ClubDirectoryPage } from './pages/ClubDirectoryPage';
import { ClubManagementPage } from './pages/ClubManagementPage';
import { CompanyDirectoryPage } from './pages/CompanyDirectoryPage';
import { DashboardPage } from './pages/DashboardPage';
import { LoginPage } from './pages/LoginPage';
import { MyClubPage } from './pages/MyClubPage';
import { MyPrepPage } from './pages/MyPrepPage';
import { PastDataPage } from './pages/PastDataPage';
import { ProfilePage } from './pages/ProfilePage';
import { QuestionBankPage } from './pages/QuestionBankPage';
import { RecruitmentPortalPage } from './pages/RecruitmentPortalPage';
import { TnpManagementPage } from './pages/TnpManagementPage';
import { PortalPage } from './types';
function PortalRouter() {
    const { currentPage } = usePortal();
    if (currentPage === PortalPage.LOGIN) {
        return _jsx(LoginPage, {});
    }
    switch (currentPage) {
        case PortalPage.CLUB_DIRECTORY:
            return (_jsx(PortalShell, { breadcrumbParent: "Clubs", breadcrumbCurrent: "Club Directory", children: _jsx(ClubDirectoryPage, {}) }));
        case PortalPage.RECRUITMENT_PORTAL:
            return (_jsx(PortalShell, { breadcrumbParent: "Clubs", breadcrumbCurrent: "Recruitment Portal", children: _jsx(RecruitmentPortalPage, {}) }));
        case PortalPage.MY_CLUB:
            return (_jsx(PortalShell, { breadcrumbParent: "Clubs", breadcrumbCurrent: "My Club", children: _jsx(MyClubPage, {}) }));
        case PortalPage.CLUB_MANAGEMENT:
            return (_jsx(PortalShell, { breadcrumbParent: "Clubs", breadcrumbCurrent: "Club Management", children: _jsx(ClubManagementPage, {}) }));
        case PortalPage.COMPANY_DIRECTORY:
            return (_jsx(PortalShell, { breadcrumbParent: "Placement", breadcrumbCurrent: "Company Directory", children: _jsx(CompanyDirectoryPage, {}) }));
        case PortalPage.PAST_DATA:
            return (_jsx(PortalShell, { breadcrumbParent: "Placement", breadcrumbCurrent: "Past Data", children: _jsx(PastDataPage, {}) }));
        case PortalPage.QUESTION_BANK:
            return (_jsx(PortalShell, { breadcrumbParent: "Placement", breadcrumbCurrent: "Question Bank", children: _jsx(QuestionBankPage, {}) }));
        case PortalPage.ALUMNI_CONNECT:
            return (_jsx(PortalShell, { breadcrumbParent: "Placement", breadcrumbCurrent: "Alumni Connect", children: _jsx(AlumniConnectPage, {}) }));
        case PortalPage.MY_PREP:
            return (_jsx(PortalShell, { breadcrumbParent: "Placement", breadcrumbCurrent: "My Prep", children: _jsx(MyPrepPage, {}) }));
        case PortalPage.TNP_MANAGEMENT:
            return (_jsx(PortalShell, { breadcrumbParent: "Placement", breadcrumbCurrent: "T&P Management", children: _jsx(TnpManagementPage, {}) }));
        case PortalPage.AI_ANALYSIS:
            return (_jsx(PortalShell, { breadcrumbParent: "Analytics", breadcrumbCurrent: "AI Analysis", children: _jsx(AIAnalysisPage, {}) }));
        case PortalPage.PROFILE:
            return (_jsx(PortalShell, { breadcrumbParent: "Account", breadcrumbCurrent: "Profile", children: _jsx(ProfilePage, {}) }));
        case PortalPage.ADMIN_CONSOLE:
            return (_jsx(PortalShell, { breadcrumbParent: "Administration", breadcrumbCurrent: "Admin Console", children: _jsx(AdminConsolePage, {}) }));
        case PortalPage.DASHBOARD:
        default:
            return (_jsx(PortalShell, { breadcrumbParent: "Academic Year 2026\u201327", breadcrumbCurrent: "Dashboard", children: _jsx(DashboardPage, {}) }));
    }
}
export default function App() {
    return (_jsx(PortalProvider, { children: _jsx(PortalRouter, {}) }));
}
