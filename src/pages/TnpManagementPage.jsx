import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import React, { useState } from 'react';
import { usePortal } from '../context/PortalContext';
import { AVATAR_1 } from '../data/campusData';
export function TnpManagementPage() {
    const { canManagePlacement, placementNotices, companies, placedRecords, mockSlots, alumniSessions, workshopRequests, addPlacementNotice, updatePlacementNotice, deletePlacementNotice, addCompany, updateCompany, deleteCompany, addPlacedRecord, updatePlacedRecord, deletePlacedRecord, addMockSlot, deleteMockSlot, addAlumniSession, deleteAlumniSession, updateWorkshopRequestStatus, } = usePortal();
    const [activeTab, setActiveTab] = useState('notices');
    // Placement notices state
    const [editingNotice, setEditingNotice] = useState(null);
    const [noticeType, setNoticeType] = useState('Notice');
    const [noticeTitle, setNoticeTitle] = useState('');
    const [noticeScope, setNoticeScope] = useState('');
    const [noticeDate, setNoticeDate] = useState('');
    const [noticeMessage, setNoticeMessage] = useState('');
    // Company form state
    const [editingComp, setEditingComp] = useState(null);
    const [compName, setCompName] = useState('');
    const [compRole, setCompRole] = useState('');
    const [compPkg, setCompPkg] = useState('');
    const [compCgpa, setCompCgpa] = useState('7.0');
    const [compIntake, setCompIntake] = useState('~10 Students');
    const [compRounds, setCompRounds] = useState('Round 1: OA\nRound 2: Technical\nRound 3: HR');
    const [compTopics, setCompTopics] = useState('DSA, SQL, System Design');
    const [compDate, setCompDate] = useState('');
    const [compFeatured, setCompFeatured] = useState(true);
    // Placed alumni record form state
    const [editingRec, setEditingRec] = useState(null);
    const [recName, setRecName] = useState('');
    const [recBranch, setRecBranch] = useState('CSE');
    const [recCompany, setRecCompany] = useState('');
    const [recYear, setRecYear] = useState('2026');
    const [recPkg, setRecPkg] = useState('');
    const [recEmail, setRecEmail] = useState('');
    const [recPhone, setRecPhone] = useState('');
    // Mentorship form states
    const [slotName, setSlotName] = useState('');
    const [slotRole, setSlotRole] = useState('');
    const [slotFocus, setSlotFocus] = useState('');
    const [slotSched, setSlotSched] = useState('');
    const [sessTitle, setSessTitle] = useState('');
    const [sessSched, setSessSched] = useState('');
    const [sessPlatform, setSessPlatform] = useState('Google Meet');
    const [sessSpeaker, setSessSpeaker] = useState('');
    const [sessAgenda, setSessAgenda] = useState('');
    if (!canManagePlacement) {
        return (_jsxs("section", { className: "bg-light-surface-container-lowest border border-light-outline-variant rounded p-gutter-xl text-center flex flex-col items-center gap-gutter-sm", children: [_jsx("span", { className: "material-symbols-outlined text-[32px] text-light-error", children: "lock" }), _jsx("h1", { className: "font-headline text-title-lg text-light-on-surface", children: "T&P Coordinator Access Required" }), _jsx("p", { className: "font-body text-body-md text-light-on-surface-variant", children: "Only T&P Coordinators, T&P Management, and Institute Admins can manage placement records, companies, alumni contacts, and alerts." })] }));
    }
    const handleSaveNotice = (e) => {
        e.preventDefault();
        if (!noticeTitle.trim())
            return;
        if (editingNotice) {
            updatePlacementNotice(editingNotice.id, {
                type: noticeType,
                title: noticeTitle.trim(),
                companyOrScope: noticeScope.trim() || 'All Eligible Branches',
                dateLabel: noticeDate.trim() || 'Today',
                message: noticeMessage.trim(),
            });
            setEditingNotice(null);
        }
        else {
            addPlacementNotice({
                type: noticeType,
                title: noticeTitle.trim(),
                companyOrScope: noticeScope.trim() || 'All Eligible Branches',
                dateLabel: noticeDate.trim() || '02 Dec',
                message: noticeMessage.trim(),
            });
        }
        setNoticeTitle('');
        setNoticeScope('');
        setNoticeDate('');
        setNoticeMessage('');
    };
    const handleSaveCompany = (e) => {
        e.preventDefault();
        if (!compName.trim())
            return;
        const rounds = compRounds
            .split('\n')
            .map((s) => s.trim())
            .filter(Boolean);
        const topics = compTopics
            .split(',')
            .map((s) => s.trim())
            .filter(Boolean);
        const logo = compName
            .trim()
            .split(/\s+/)
            .map((w) => w[0])
            .join('')
            .slice(0, 2)
            .toUpperCase() || 'CO';
        if (editingComp) {
            updateCompany(editingComp.id, {
                name: compName.trim(),
                role: compRole.trim(),
                pkg: compPkg.trim(),
                cgpa: compCgpa.trim(),
                hiresDetail: compIntake.trim(),
                hiresSummary: `${compIntake.replace('Students', 'Hires / Year')} · ${rounds.length} Rounds`,
                rounds,
                topics,
                assessmentDate: compDate.trim(),
                showOnDashboard: compFeatured,
                branchSummary: `${compRole.trim()} · Eligible Branches`,
            });
            setEditingComp(null);
        }
        else {
            addCompany({
                logo,
                logoBgClass: 'bg-light-primary text-light-on-primary',
                name: compName.trim(),
                role: compRole.trim(),
                pkg: compPkg.trim(),
                hiresSummary: `${compIntake.replace('Students', 'Hires / Year')} · ${rounds.length} Rounds`,
                hiresDetail: compIntake.trim(),
                cgpa: compCgpa.trim(),
                rounds,
                topics,
                assessmentDate: compDate.trim() || `Min CGPA ${compCgpa.trim()}`,
                showOnDashboard: compFeatured,
                dashboardBadge: 'Eligible',
                dashboardBadgeStyle: 'success',
                dashboardCta: 'Register Now',
                branchSummary: `${compRole.trim()} · Eligible Branches`,
            });
        }
        setCompName('');
        setCompRole('');
        setCompPkg('');
        setCompDate('');
    };
    const handleSaveRecord = (e) => {
        e.preventDefault();
        if (!recName.trim())
            return;
        const payload = {
            name: recName.trim(),
            branch: recBranch.trim(),
            company: recCompany.trim(),
            year: Number(recYear) || 2026,
            pkg: Number(recPkg) || 12,
            email: recEmail.trim(),
            phone: recPhone.trim(),
        };
        if (editingRec) {
            updatePlacedRecord(editingRec.id, payload);
            setEditingRec(null);
        }
        else {
            addPlacedRecord({ ...payload, img: AVATAR_1 });
        }
        setRecName('');
        setRecCompany('');
        setRecPkg('');
        setRecEmail('');
        setRecPhone('');
    };
    const handleAddSlot = (e) => {
        e.preventDefault();
        if (!slotName.trim())
            return;
        const newSlot = {
            name: `${slotName.trim()} · ${slotRole.trim()}`,
            role: slotRole.trim(),
            focus: `Focus: ${slotFocus.trim()} · ${slotSched.trim()}`,
            schedule: slotSched.trim(),
            img: AVATAR_1,
        };
        addMockSlot(newSlot);
        setSlotName('');
        setSlotRole('');
        setSlotFocus('');
        setSlotSched('');
    };
    const handleAddSession = (e) => {
        e.preventDefault();
        if (!sessTitle.trim())
            return;
        const newSess = {
            title: sessTitle.trim(),
            schedule: `${sessSched.trim()} · ${sessPlatform.trim()}`,
            platform: sessPlatform.trim(),
            speaker: sessSpeaker.trim(),
            agenda: sessAgenda.trim(),
        };
        addAlumniSession(newSess);
        setSessTitle('');
        setSessSched('');
        setSessSpeaker('');
        setSessAgenda('');
    };
    return (_jsxs(_Fragment, { children: [_jsxs("section", { className: "flex flex-col sm:flex-row sm:items-end justify-between gap-gutter-md", children: [_jsxs("div", { children: [_jsx("h1", { className: "font-headline text-headline-lg text-light-on-surface", children: "T&P Coordinator Management Desk" }), _jsx("p", { className: "font-body text-body-md text-light-on-surface-variant", children: "Add, update, or remove placement notices, company drives, alumni contacts, and mentorship schedules." })] }), _jsx("span", { className: "px-gutter-sm py-gutter-xs rounded-full bg-light-primary-container text-light-on-primary-container font-mono text-label-sm shrink-0", children: "Placement Cell Access" })] }), _jsx("section", { className: "inline-flex flex-wrap p-1 rounded bg-light-surface-container border border-light-outline-variant gap-1 self-start", children: [
                    { id: 'notices', label: `Notices & Alerts (${placementNotices.length})` },
                    { id: 'companies', label: `Companies (${companies.length})` },
                    { id: 'alumni', label: `Alumni & Past Data (${placedRecords.length})` },
                    { id: 'mentorship', label: `Mentorship & Workshops (${mockSlots.length})` },
                ].map((tab) => (_jsx("button", { type: "button", onClick: () => setActiveTab(tab.id), className: activeTab === tab.id
                        ? 'px-gutter-md py-1.5 rounded-sm bg-light-surface-container-lowest text-light-primary font-body text-label-lg cursor-pointer'
                        : 'px-gutter-md py-1.5 rounded-sm text-light-on-surface-variant hover:text-light-on-surface font-body text-label-lg cursor-pointer', children: tab.label }, tab.id))) }), activeTab === 'notices' && (_jsxs("section", { className: "grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start", children: [_jsxs("form", { onSubmit: handleSaveNotice, className: "lg:col-span-5 bg-light-surface-container-lowest border border-light-outline-variant rounded p-gutter-lg flex flex-col gap-gutter-md", children: [_jsx("h2", { className: "font-headline text-title-lg text-light-on-surface", children: editingNotice ? 'Edit Placement Notice / Alert' : 'Post Placement Notice or Alert' }), _jsxs("div", { className: "grid grid-cols-2 gap-gutter-sm", children: [_jsxs("label", { className: "flex flex-col gap-1", children: [_jsx("span", { className: "font-body text-label-lg text-light-on-surface", children: "Type" }), _jsxs("select", { value: noticeType, onChange: (e) => setNoticeType(e.target.value), className: "rounded border border-light-outline-variant px-gutter-sm py-1.5 font-body text-body-md", children: [_jsx("option", { value: "Notice", children: "Notice" }), _jsx("option", { value: "Alert", children: "Alert" }), _jsx("option", { value: "Update", children: "Update" })] })] }), _jsxs("label", { className: "flex flex-col gap-1", children: [_jsx("span", { className: "font-body text-label-lg text-light-on-surface", children: "Date / Deadline" }), _jsx("input", { required: true, value: noticeDate, onChange: (e) => setNoticeDate(e.target.value), placeholder: "Closes 09 Dec", className: "rounded border border-light-outline-variant px-gutter-sm py-1.5 font-mono text-label-sm" })] })] }), _jsxs("label", { className: "flex flex-col gap-1", children: [_jsx("span", { className: "font-body text-label-lg text-light-on-surface", children: "Title" }), _jsx("input", { required: true, value: noticeTitle, onChange: (e) => setNoticeTitle(e.target.value), placeholder: "e.g. Microsoft Shortlist Announced", className: "rounded border border-light-outline-variant px-gutter-sm py-1.5 font-body text-body-md" })] }), _jsxs("label", { className: "flex flex-col gap-1", children: [_jsx("span", { className: "font-body text-label-lg text-light-on-surface", children: "Company / Branch Scope" }), _jsx("input", { value: noticeScope, onChange: (e) => setNoticeScope(e.target.value), placeholder: "Microsoft \u00B7 CSE / IT", className: "rounded border border-light-outline-variant px-gutter-sm py-1.5 font-body text-body-md" })] }), _jsxs("label", { className: "flex flex-col gap-1", children: [_jsx("span", { className: "font-body text-label-lg text-light-on-surface", children: "Message" }), _jsx("textarea", { rows: 3, required: true, value: noticeMessage, onChange: (e) => setNoticeMessage(e.target.value), placeholder: "Instructions for eligible candidates...", className: "rounded border border-light-outline-variant px-gutter-sm py-1.5 font-body text-body-md" })] }), _jsxs("div", { className: "flex justify-end gap-gutter-sm", children: [editingNotice && (_jsx("button", { type: "button", onClick: () => {
                                            setEditingNotice(null);
                                            setNoticeTitle('');
                                            setNoticeMessage('');
                                        }, className: "px-gutter-md py-gutter-xs rounded border border-light-outline-variant font-body text-label-lg cursor-pointer", children: "Cancel" })), _jsx("button", { type: "submit", className: "px-gutter-md py-gutter-xs rounded bg-light-primary text-light-on-primary font-body text-label-lg cursor-pointer", children: editingNotice ? 'Save Changes' : 'Publish Notice' })] })] }), _jsxs("article", { className: "lg:col-span-7 bg-light-surface-container-lowest border border-light-outline-variant rounded p-gutter-lg flex flex-col gap-gutter-md", children: [_jsx("h2", { className: "font-headline text-title-lg text-light-on-surface", children: "Active Placement Notices & Alerts" }), _jsx("div", { className: "flex flex-col gap-gutter-sm", children: placementNotices.map((n) => (_jsxs("div", { className: "p-gutter-md rounded border border-light-outline-variant flex flex-col gap-gutter-xs", children: [_jsxs("div", { className: "flex items-center justify-between gap-gutter-sm", children: [_jsxs("div", { className: "flex items-center gap-gutter-sm", children: [_jsx("span", { className: "px-gutter-sm py-0.5 rounded-full bg-warning-container text-on-warning-container font-body text-label-sm", children: n.type }), _jsxs("span", { className: "font-mono text-label-sm text-light-on-surface-variant", children: [n.companyOrScope, " \u00B7 ", n.dateLabel] })] }), _jsxs("div", { className: "flex items-center gap-gutter-xs", children: [_jsx("button", { type: "button", onClick: () => {
                                                                setEditingNotice(n);
                                                                setNoticeType(n.type);
                                                                setNoticeTitle(n.title);
                                                                setNoticeScope(n.companyOrScope);
                                                                setNoticeDate(n.dateLabel);
                                                                setNoticeMessage(n.message);
                                                            }, className: "px-gutter-sm py-0.5 rounded border border-light-outline-variant text-light-primary font-body text-label-sm cursor-pointer", children: "Edit" }), _jsx("button", { type: "button", onClick: () => deletePlacementNotice(n.id), className: "px-gutter-sm py-0.5 rounded bg-light-error-container text-light-on-error-container font-body text-label-sm cursor-pointer", children: "Delete" })] })] }), _jsx("h3", { className: "font-body text-title-md text-light-on-surface", children: n.title }), _jsx("p", { className: "font-body text-body-md text-light-on-surface-variant", children: n.message })] }, n.id))) })] })] })), activeTab === 'companies' && (_jsxs("section", { className: "grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start", children: [_jsxs("form", { onSubmit: handleSaveCompany, className: "lg:col-span-5 bg-light-surface-container-lowest border border-light-outline-variant rounded p-gutter-lg flex flex-col gap-gutter-sm", children: [_jsx("h2", { className: "font-headline text-title-lg text-light-on-surface", children: editingComp ? `Edit ${editingComp.name}` : 'Add Company Drive' }), _jsxs("div", { className: "grid grid-cols-2 gap-gutter-sm", children: [_jsx("input", { required: true, value: compName, onChange: (e) => setCompName(e.target.value), placeholder: "Company Name", className: "rounded border border-light-outline-variant px-gutter-sm py-1.5 font-body text-body-md" }), _jsx("input", { required: true, value: compRole, onChange: (e) => setCompRole(e.target.value), placeholder: "Role Title", className: "rounded border border-light-outline-variant px-gutter-sm py-1.5 font-body text-body-md" }), _jsx("input", { required: true, value: compPkg, onChange: (e) => setCompPkg(e.target.value), placeholder: "CTC (e.g. 38 LPA)", className: "rounded border border-light-outline-variant px-gutter-sm py-1.5 font-mono text-mono-md" }), _jsx("input", { required: true, value: compCgpa, onChange: (e) => setCompCgpa(e.target.value), placeholder: "Min CGPA", className: "rounded border border-light-outline-variant px-gutter-sm py-1.5 font-mono text-mono-md" })] }), _jsxs("div", { className: "grid grid-cols-2 gap-gutter-sm", children: [_jsx("input", { value: compIntake, onChange: (e) => setCompIntake(e.target.value), placeholder: "~10 Students", className: "rounded border border-light-outline-variant px-gutter-sm py-1.5 font-body text-body-md" }), _jsx("input", { value: compDate, onChange: (e) => setCompDate(e.target.value), placeholder: "Assessment Date Note", className: "rounded border border-light-outline-variant px-gutter-sm py-1.5 font-body text-body-md" })] }), _jsx("textarea", { rows: 3, value: compRounds, onChange: (e) => setCompRounds(e.target.value), placeholder: "Selection rounds (one per line)", className: "rounded border border-light-outline-variant px-gutter-sm py-1.5 font-body text-body-md" }), _jsx("input", { value: compTopics, onChange: (e) => setCompTopics(e.target.value), placeholder: "Topics (comma-separated)", className: "rounded border border-light-outline-variant px-gutter-sm py-1.5 font-body text-body-md" }), _jsxs("label", { className: "inline-flex items-center gap-gutter-sm cursor-pointer", children: [_jsx("input", { type: "checkbox", checked: compFeatured, onChange: (e) => setCompFeatured(e.target.checked) }), _jsx("span", { className: "font-body text-label-sm text-light-on-surface", children: "Show on Dashboard" })] }), _jsxs("div", { className: "flex justify-end gap-gutter-sm", children: [editingComp && (_jsx("button", { type: "button", onClick: () => {
                                            setEditingComp(null);
                                            setCompName('');
                                            setCompRole('');
                                            setCompPkg('');
                                        }, className: "px-gutter-md py-gutter-xs rounded border border-light-outline-variant font-body text-label-lg cursor-pointer", children: "Cancel" })), _jsx("button", { type: "submit", className: "px-gutter-md py-gutter-xs rounded bg-light-primary text-light-on-primary font-body text-label-lg cursor-pointer", children: editingComp ? 'Update Company' : 'Add Company' })] })] }), _jsxs("article", { className: "lg:col-span-7 bg-light-surface-container-lowest border border-light-outline-variant rounded p-gutter-lg flex flex-col gap-gutter-sm", children: [_jsxs("h2", { className: "font-headline text-title-lg text-light-on-surface", children: ["Visiting Companies (", companies.length, ")"] }), _jsx("div", { className: "divide-y divide-light-outline-variant/60", children: companies.map((c) => (_jsxs("div", { className: "py-gutter-sm flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-sm", children: [_jsxs("div", { children: [_jsxs("p", { className: "font-body text-label-lg text-light-on-surface", children: [c.name, " \u00B7 ", _jsx("span", { className: "font-mono text-light-primary", children: c.pkg })] }), _jsxs("p", { className: "font-body text-label-sm text-light-on-surface-variant", children: [c.role, " \u00B7 Min CGPA ", c.cgpa, " \u00B7 ", c.hiresDetail] })] }), _jsxs("div", { className: "flex items-center gap-gutter-xs shrink-0", children: [_jsx("button", { type: "button", onClick: () => {
                                                        setEditingComp(c);
                                                        setCompName(c.name);
                                                        setCompRole(c.role);
                                                        setCompPkg(c.pkg);
                                                        setCompCgpa(c.cgpa);
                                                        setCompIntake(c.hiresDetail);
                                                        setCompRounds(c.rounds.join('\n'));
                                                        setCompTopics(c.topics.join(', '));
                                                        setCompDate(c.assessmentDate ?? '');
                                                        setCompFeatured(Boolean(c.showOnDashboard));
                                                    }, className: "px-gutter-sm py-1 rounded border border-light-outline-variant text-light-primary font-body text-label-sm cursor-pointer", children: "Edit Info" }), _jsx("button", { type: "button", onClick: () => deleteCompany(c.id), className: "px-gutter-sm py-1 rounded bg-light-error-container text-light-on-error-container font-body text-label-sm cursor-pointer", children: "Remove" })] })] }, c.id))) })] })] })), activeTab === 'alumni' && (_jsxs("section", { className: "grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start", children: [_jsxs("form", { onSubmit: handleSaveRecord, className: "lg:col-span-5 bg-light-surface-container-lowest border border-light-outline-variant rounded p-gutter-lg flex flex-col gap-gutter-sm", children: [_jsx("h2", { className: "font-headline text-title-lg text-light-on-surface", children: editingRec ? `Edit ${editingRec.name}` : 'Add Placed Alumni Record' }), _jsxs("div", { className: "grid grid-cols-2 gap-gutter-sm", children: [_jsx("input", { required: true, value: recName, onChange: (e) => setRecName(e.target.value), placeholder: "Alumni Name", className: "rounded border border-light-outline-variant px-gutter-sm py-1.5 font-body text-body-md" }), _jsx("input", { required: true, value: recBranch, onChange: (e) => setRecBranch(e.target.value), placeholder: "Branch (e.g. CSE)", className: "rounded border border-light-outline-variant px-gutter-sm py-1.5 font-body text-body-md" }), _jsx("input", { required: true, value: recCompany, onChange: (e) => setRecCompany(e.target.value), placeholder: "Company", className: "rounded border border-light-outline-variant px-gutter-sm py-1.5 font-body text-body-md" }), _jsx("input", { type: "number", required: true, value: recYear, onChange: (e) => setRecYear(e.target.value), placeholder: "Batch Year", className: "rounded border border-light-outline-variant px-gutter-sm py-1.5 font-mono text-mono-md" })] }), _jsx("input", { type: "number", step: "0.1", required: true, value: recPkg, onChange: (e) => setRecPkg(e.target.value), placeholder: "Package (LPA)", className: "rounded border border-light-outline-variant px-gutter-sm py-1.5 font-mono text-mono-md" }), _jsx("input", { type: "email", required: true, value: recEmail, onChange: (e) => setRecEmail(e.target.value), placeholder: "Alumni Email", className: "rounded border border-light-outline-variant px-gutter-sm py-1.5 font-mono text-label-sm" }), _jsx("input", { required: true, value: recPhone, onChange: (e) => setRecPhone(e.target.value), placeholder: "Alumni Phone (+91 ...)", className: "rounded border border-light-outline-variant px-gutter-sm py-1.5 font-mono text-label-sm" }), _jsxs("div", { className: "flex justify-end gap-gutter-sm", children: [editingRec && (_jsx("button", { type: "button", onClick: () => {
                                            setEditingRec(null);
                                            setRecName('');
                                            setRecEmail('');
                                            setRecPhone('');
                                        }, className: "px-gutter-md py-gutter-xs rounded border border-light-outline-variant font-body text-label-lg cursor-pointer", children: "Cancel" })), _jsx("button", { type: "submit", className: "px-gutter-md py-gutter-xs rounded bg-light-primary text-light-on-primary font-body text-label-lg cursor-pointer", children: editingRec ? 'Save Contact & Data' : 'Add Record' })] })] }), _jsxs("article", { className: "lg:col-span-7 bg-light-surface-container-lowest border border-light-outline-variant rounded p-gutter-lg flex flex-col gap-gutter-sm", children: [_jsx("h2", { className: "font-headline text-title-lg text-light-on-surface", children: "Alumni Contact & Placement Archive" }), _jsx("div", { className: "divide-y divide-light-outline-variant/60", children: placedRecords.map((r) => (_jsxs("div", { className: "py-gutter-sm flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-sm", children: [_jsxs("div", { children: [_jsxs("p", { className: "font-body text-label-lg text-light-on-surface", children: [r.name, " \u00B7 ", r.company, " (", r.year, ") \u00B7", ' ', _jsxs("span", { className: "font-mono text-light-primary", children: [r.pkg, " LPA"] })] }), _jsxs("p", { className: "font-mono text-label-sm text-light-on-surface-variant", children: [r.email, " \u00B7 ", r.phone] })] }), _jsxs("div", { className: "flex items-center gap-gutter-xs shrink-0", children: [_jsx("button", { type: "button", onClick: () => {
                                                        setEditingRec(r);
                                                        setRecName(r.name);
                                                        setRecBranch(r.branch);
                                                        setRecCompany(r.company);
                                                        setRecYear(String(r.year));
                                                        setRecPkg(String(r.pkg));
                                                        setRecEmail(r.email);
                                                        setRecPhone(r.phone);
                                                    }, className: "px-gutter-sm py-1 rounded border border-light-outline-variant text-light-primary font-body text-label-sm cursor-pointer", children: "Edit Contact" }), _jsx("button", { type: "button", onClick: () => deletePlacedRecord(r.id), className: "px-gutter-sm py-1 rounded bg-light-error-container text-light-on-error-container font-body text-label-sm cursor-pointer", children: "Remove" })] })] }, r.id))) })] })] })), activeTab === 'mentorship' && (_jsxs("section", { className: "grid grid-cols-1 lg:grid-cols-2 gap-gutter-lg items-start", children: [_jsxs("article", { className: "bg-light-surface-container-lowest border border-light-outline-variant rounded p-gutter-lg flex flex-col gap-gutter-md", children: [_jsx("h2", { className: "font-headline text-title-lg text-light-on-surface", children: "Mock Interview Slots" }), _jsxs("form", { onSubmit: handleAddSlot, className: "p-gutter-md rounded bg-light-surface-container-low border border-light-outline-variant grid grid-cols-2 gap-gutter-sm", children: [_jsx("input", { required: true, value: slotName, onChange: (e) => setSlotName(e.target.value), placeholder: "Alumnus Name", className: "rounded border border-light-outline-variant bg-light-surface-container-lowest px-gutter-sm py-1.5 font-body text-body-md" }), _jsx("input", { required: true, value: slotRole, onChange: (e) => setSlotRole(e.target.value), placeholder: "Role (e.g. SWE at Google)", className: "rounded border border-light-outline-variant bg-light-surface-container-lowest px-gutter-sm py-1.5 font-body text-body-md" }), _jsx("input", { required: true, value: slotFocus, onChange: (e) => setSlotFocus(e.target.value), placeholder: "Focus (e.g. Graphs + LLD)", className: "rounded border border-light-outline-variant bg-light-surface-container-lowest px-gutter-sm py-1.5 font-body text-body-md" }), _jsx("input", { required: true, value: slotSched, onChange: (e) => setSlotSched(e.target.value), placeholder: "Sat, 13 Dec \u00B7 04:00 PM", className: "rounded border border-light-outline-variant bg-light-surface-container-lowest px-gutter-sm py-1.5 font-body text-body-md" }), _jsx("button", { type: "submit", className: "col-span-2 py-1.5 rounded bg-light-primary text-light-on-primary font-body text-label-lg cursor-pointer", children: "Add Mock Slot" })] }), _jsx("div", { className: "flex flex-col gap-gutter-xs", children: mockSlots.map((s) => (_jsxs("div", { className: "p-gutter-sm rounded border border-light-outline-variant flex items-center justify-between gap-gutter-sm", children: [_jsxs("div", { children: [_jsx("p", { className: "font-body text-label-lg text-light-on-surface", children: s.name }), _jsx("p", { className: "font-body text-label-sm text-light-on-surface-variant", children: s.focus })] }), _jsx("button", { type: "button", onClick: () => deleteMockSlot(s.id), className: "px-gutter-sm py-0.5 rounded bg-light-error-container text-light-on-error-container font-body text-label-sm cursor-pointer shrink-0", children: "Remove" })] }, s.id))) })] }), _jsxs("article", { className: "bg-light-surface-container-lowest border border-light-outline-variant rounded p-gutter-lg flex flex-col gap-gutter-md", children: [_jsx("h2", { className: "font-headline text-title-lg text-light-on-surface", children: "Alumni Sessions & Workshop Requests" }), _jsxs("form", { onSubmit: handleAddSession, className: "p-gutter-md rounded bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-gutter-sm", children: [_jsx("input", { required: true, value: sessTitle, onChange: (e) => setSessTitle(e.target.value), placeholder: "Session Title", className: "rounded border border-light-outline-variant bg-light-surface-container-lowest px-gutter-sm py-1.5 font-body text-body-md" }), _jsxs("div", { className: "grid grid-cols-2 gap-gutter-sm", children: [_jsx("input", { required: true, value: sessSched, onChange: (e) => setSessSched(e.target.value), placeholder: "16 Dec \u00B7 07:00 PM", className: "rounded border border-light-outline-variant bg-light-surface-container-lowest px-gutter-sm py-1.5 font-body text-body-md" }), _jsx("input", { required: true, value: sessPlatform, onChange: (e) => setSessPlatform(e.target.value), placeholder: "Google Meet", className: "rounded border border-light-outline-variant bg-light-surface-container-lowest px-gutter-sm py-1.5 font-body text-body-md" })] }), _jsx("input", { required: true, value: sessSpeaker, onChange: (e) => setSessSpeaker(e.target.value), placeholder: "Speaker Name & Batch", className: "rounded border border-light-outline-variant bg-light-surface-container-lowest px-gutter-sm py-1.5 font-body text-body-md" }), _jsx("input", { required: true, value: sessAgenda, onChange: (e) => setSessAgenda(e.target.value), placeholder: "Session agenda...", className: "rounded border border-light-outline-variant bg-light-surface-container-lowest px-gutter-sm py-1.5 font-body text-body-md" }), _jsx("button", { type: "submit", className: "py-1.5 rounded bg-light-primary text-light-on-primary font-body text-label-lg cursor-pointer", children: "Publish Alumni Session" })] }), _jsx("div", { className: "flex flex-col gap-gutter-xs", children: alumniSessions.map((sess) => (_jsxs("div", { className: "p-gutter-sm rounded border border-light-outline-variant flex items-center justify-between gap-gutter-sm", children: [_jsxs("div", { children: [_jsx("p", { className: "font-body text-label-lg text-light-on-surface", children: sess.title }), _jsx("p", { className: "font-body text-label-sm text-light-on-surface-variant", children: sess.schedule })] }), _jsx("button", { type: "button", onClick: () => deleteAlumniSession(sess.id), className: "px-gutter-sm py-0.5 rounded bg-light-error-container text-light-on-error-container font-body text-label-sm cursor-pointer shrink-0", children: "Remove" })] }, sess.id))) }), workshopRequests.length > 0 && (_jsxs("div", { className: "pt-gutter-sm border-t border-light-outline-variant/60 flex flex-col gap-gutter-xs", children: [_jsx("h3", { className: "font-body text-label-lg text-light-on-surface", children: "Student Workshop Requests" }), workshopRequests.map((req) => (_jsxs("div", { className: "p-gutter-sm rounded bg-light-surface-container-low flex items-center justify-between gap-gutter-sm", children: [_jsxs("div", { children: [_jsx("p", { className: "font-body text-label-lg text-light-on-surface", children: req.topic }), _jsxs("p", { className: "font-body text-label-sm text-light-on-surface-variant", children: [req.domain, " \u00B7 ", req.timeline] })] }), _jsxs("select", { "aria-label": `Status for ${req.topic}`, value: req.status ?? 'Pending', onChange: (e) => updateWorkshopRequestStatus(req.id, e.target.value), className: "rounded border border-light-outline-variant bg-light-surface-container-lowest px-gutter-sm py-1 font-body text-label-sm", children: [_jsx("option", { value: "Pending", children: "Pending" }), _jsx("option", { value: "Scheduled", children: "Scheduled" }), _jsx("option", { value: "Declined", children: "Declined" })] })] }, req.id)))] }))] })] }))] }));
}
