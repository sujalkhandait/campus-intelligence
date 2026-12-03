import { jsx as _jsx } from "react/jsx-runtime";
import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { ALUMNI_SESSIONS, CLUBS_DATA, COMPANIES_DATA, INITIAL_CLUB_APPLICANTS, INITIAL_CLUB_MEMBERS, INITIAL_CLUB_NOTICES, INITIAL_EXAMS, INITIAL_HOLIDAYS, INITIAL_PLACEMENT_NOTICES, INITIAL_PORTAL_USERS, MOCK_SLOTS, PLACED_RECORDS, PREP_SECTIONS, QUESTION_BANK_ITEMS, RECRUITMENT_DRIVES, ROLE_CONFIGS, } from '../data/campusData';
import { PortalPage, PortalRole, } from '../types';
const STORAGE_KEY = 'campussphere_portal_state_v2';
const defaultCompletedPrep = PREP_SECTIONS.flatMap((s) => s.problems)
    .filter((p) => p.defaultChecked)
    .map((p) => p.id);
const DEFAULT_STATE = {
    currentPage: PortalPage.DASHBOARD,
    activeRole: PortalRole.STUDENT,
    userId: '2023BCS0418',
    isSignedIn: true,
    focusedClubId: 'acm',
    registeredDrives: [],
    appliedRecruitments: [],
    bookedMocks: [],
    rsvpedSessions: [],
    completedPrepIds: defaultCompletedPrep,
    actionItems: [
        { id: 'act-1', label: 'Approve hackathon sponsor deck', status: 'Due Today' },
        { id: 'act-2', label: 'Shortlist 1st-year recruitment forms', status: 'In Progress' },
    ],
    workshopRequests: [],
    clubs: CLUBS_DATA,
    clubMembers: INITIAL_CLUB_MEMBERS,
    clubApplicants: INITIAL_CLUB_APPLICANTS,
    clubNotices: INITIAL_CLUB_NOTICES,
    recruitmentDrives: RECRUITMENT_DRIVES,
    companies: COMPANIES_DATA,
    placedRecords: PLACED_RECORDS,
    questions: QUESTION_BANK_ITEMS,
    mockSlots: MOCK_SLOTS,
    alumniSessions: ALUMNI_SESSIONS,
    placementNotices: INITIAL_PLACEMENT_NOTICES,
    exams: INITIAL_EXAMS,
    holidays: INITIAL_HOLIDAYS,
    portalUsers: INITIAL_PORTAL_USERS,
};
const PortalContext = createContext(null);
export function PortalProvider({ children }) {
    const [state, setState] = useState(() => {
        try {
            const raw = localStorage.getItem(STORAGE_KEY);
            if (raw) {
                const parsed = JSON.parse(raw);
                return {
                    ...DEFAULT_STATE,
                    ...parsed,
                    currentPage: parsed.currentPage ?? PortalPage.DASHBOARD,
                    clubs: parsed.clubs?.length ? parsed.clubs : DEFAULT_STATE.clubs,
                    portalUsers: parsed.portalUsers?.length ? parsed.portalUsers : DEFAULT_STATE.portalUsers,
                };
            }
        }
        catch {
            // Ignore storage parsing errors
        }
        return DEFAULT_STATE;
    });
    useEffect(() => {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
        }
        catch {
            // Ignore storage write errors
        }
    }, [state]);
    const activeRoleMeta = ROLE_CONFIGS[state.activeRole];
    const currentUserAccount = useMemo(() => {
        const byCred = state.portalUsers.find((u) => u.credentialId.toLowerCase() === state.userId.trim().toLowerCase());
        if (byCred)
            return byCred;
        return state.portalUsers.find((u) => u.role === state.activeRole) ?? null;
    }, [state.portalUsers, state.userId, state.activeRole]);
    const isAdmin = state.activeRole === PortalRole.ADMIN;
    const managedClubId = useMemo(() => {
        if (isAdmin)
            return null;
        if (state.activeRole !== PortalRole.CLUB)
            return null;
        return currentUserAccount?.managedClubId ?? 'acm';
    }, [isAdmin, state.activeRole, currentUserAccount]);
    const canManageClub = (clubId) => {
        if (isAdmin)
            return true;
        return state.activeRole === PortalRole.CLUB && managedClubId === clubId;
    };
    const canManagePlacement = isAdmin || state.activeRole === PortalRole.TNP;
    const isVerifiedAlumni = isAdmin || state.activeRole === PortalRole.ALUMNI || Boolean(currentUserAccount?.isAlumni);
    const activeUserDisplay = useMemo(() => {
        if (currentUserAccount) {
            const alumniSuffix = currentUserAccount.isAlumni && currentUserAccount.role === PortalRole.STUDENT
                ? ' · Verified Alumni'
                : '';
            return {
                id: currentUserAccount.id,
                name: currentUserAccount.name,
                initials: currentUserAccount.initials,
                subtitle: `${currentUserAccount.credentialId} · ${currentUserAccount.semesterOrBatch}${alumniSuffix}`,
                credentialId: currentUserAccount.credentialId,
                email: currentUserAccount.email,
                phone: currentUserAccount.phone,
                branch: currentUserAccount.branch,
                semesterOrBatch: currentUserAccount.semesterOrBatch,
                currentCompany: currentUserAccount.currentCompany,
            };
        }
        return {
            id: 'custom',
            name: activeRoleMeta.userName,
            initials: activeRoleMeta.userInitials,
            subtitle: state.userId === activeRoleMeta.sampleId ? activeRoleMeta.userSubtitle : state.userId,
            credentialId: state.userId,
            email: `${state.userId}@college.edu`,
            phone: '+91 98765 00000',
            branch: 'CSE',
            semesterOrBatch: activeRoleMeta.userSubtitle,
        };
    }, [currentUserAccount, activeRoleMeta, state.userId]);
    const navigate = (page) => {
        setState((prev) => ({ ...prev, currentPage: page }));
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    const setFocusedClubId = (clubId) => {
        setState((prev) => ({ ...prev, focusedClubId: clubId }));
    };
    const signIn = (role, userId) => {
        const trimmed = userId.trim() || ROLE_CONFIGS[role].sampleId;
        setState((prev) => {
            const matched = prev.portalUsers.find((u) => u.credentialId.toLowerCase() === trimmed.toLowerCase());
            const resolvedClub = role === PortalRole.CLUB
                ? matched?.managedClubId ?? prev.focusedClubId ?? 'acm'
                : prev.focusedClubId;
            return {
                ...prev,
                activeRole: role,
                userId: trimmed,
                isSignedIn: true,
                focusedClubId: resolvedClub,
                currentPage: PortalPage.DASHBOARD,
            };
        });
    };
    const toggleDriveRegistration = (companyId) => {
        setState((prev) => {
            const exists = prev.registeredDrives.includes(companyId);
            return {
                ...prev,
                registeredDrives: exists
                    ? prev.registeredDrives.filter((id) => id !== companyId)
                    : [...prev.registeredDrives, companyId],
            };
        });
    };
    const submitRecruitmentApplication = (driveId, portfolio = '', statement = '') => {
        setState((prev) => {
            const drive = prev.recruitmentDrives.find((d) => d.id === driveId);
            const nextApplied = prev.appliedRecruitments.includes(driveId)
                ? prev.appliedRecruitments
                : [...prev.appliedRecruitments, driveId];
            if (!drive) {
                return { ...prev, appliedRecruitments: nextApplied };
            }
            const alreadySubmitted = prev.clubApplicants.some((a) => a.driveId === driveId &&
                a.enrollmentNo.toLowerCase() === activeUserDisplay.credentialId.toLowerCase());
            const nextApplicants = alreadySubmitted
                ? prev.clubApplicants
                : [
                    {
                        id: `app-${Date.now()}`,
                        clubId: drive.clubId,
                        driveId: drive.id,
                        driveTitle: drive.title,
                        applicantName: activeUserDisplay.name,
                        enrollmentNo: activeUserDisplay.credentialId,
                        portfolio: portfolio.trim() || 'Submitted via Recruitment Portal',
                        statement: statement.trim() || 'Interested in contributing to club activities.',
                        submittedAt: '02 Dec 2026',
                        status: 'Pending',
                    },
                    ...prev.clubApplicants,
                ];
            return {
                ...prev,
                appliedRecruitments: nextApplied,
                clubApplicants: nextApplicants,
            };
        });
    };
    const toggleMockBooking = (slotId) => {
        setState((prev) => {
            const exists = prev.bookedMocks.includes(slotId);
            return {
                ...prev,
                bookedMocks: exists
                    ? prev.bookedMocks.filter((id) => id !== slotId)
                    : [...prev.bookedMocks, slotId],
            };
        });
    };
    const toggleSessionRsvp = (sessionId) => {
        setState((prev) => {
            const exists = prev.rsvpedSessions.includes(sessionId);
            return {
                ...prev,
                rsvpedSessions: exists
                    ? prev.rsvpedSessions.filter((id) => id !== sessionId)
                    : [...prev.rsvpedSessions, sessionId],
            };
        });
    };
    const togglePrepItem = (problemId) => {
        setState((prev) => {
            const exists = prev.completedPrepIds.includes(problemId);
            return {
                ...prev,
                completedPrepIds: exists
                    ? prev.completedPrepIds.filter((id) => id !== problemId)
                    : [...prev.completedPrepIds, problemId],
            };
        });
    };
    const cycleActionItemStatus = (itemId) => {
        setState((prev) => ({
            ...prev,
            actionItems: prev.actionItems.map((item) => {
                if (item.id !== itemId)
                    return item;
                const nextStatus = item.status === 'Due Today'
                    ? 'In Progress'
                    : item.status === 'In Progress'
                        ? 'Completed'
                        : 'Due Today';
                return { ...item, status: nextStatus };
            }),
        }));
    };
    const addWorkshopRequest = (topic, domain, timeline) => {
        setState((prev) => ({
            ...prev,
            workshopRequests: [
                {
                    id: `ws-${Date.now()}`,
                    topic,
                    domain,
                    timeline,
                    submittedAt: '02 Dec 2026',
                    status: 'Pending',
                },
                ...prev.workshopRequests,
            ],
        }));
    };
    // --- Club Management & Admin Actions ---
    const updateClubInfo = (clubId, updates) => {
        if (!canManageClub(clubId))
            return;
        setState((prev) => ({
            ...prev,
            clubs: prev.clubs.map((c) => (c.id === clubId ? { ...c, ...updates } : c)),
        }));
    };
    const addClubMember = (clubId, member) => {
        if (!canManageClub(clubId))
            return;
        setState((prev) => ({
            ...prev,
            clubMembers: [
                {
                    id: `mem-${Date.now()}`,
                    clubId,
                    name: member.name,
                    enrollmentNo: member.enrollmentNo,
                    position: member.position,
                    joinedDate: member.joinedDate ?? 'Dec 2026',
                },
                ...prev.clubMembers,
            ],
        }));
    };
    const removeClubMember = (memberId, clubId) => {
        if (!canManageClub(clubId))
            return;
        setState((prev) => ({
            ...prev,
            clubMembers: prev.clubMembers.filter((m) => !(m.id === memberId && m.clubId === clubId)),
        }));
    };
    const updateClubMemberPosition = (memberId, clubId, position) => {
        if (!canManageClub(clubId))
            return;
        setState((prev) => ({
            ...prev,
            clubMembers: prev.clubMembers.map((m) => m.id === memberId && m.clubId === clubId ? { ...m, position } : m),
        }));
    };
    const respondToApplicant = (applicantId, status) => {
        setState((prev) => {
            const target = prev.clubApplicants.find((a) => a.id === applicantId);
            if (!target || !canManageClub(target.clubId))
                return prev;
            const updatedApplicants = prev.clubApplicants.map((a) => a.id === applicantId ? { ...a, status } : a);
            let nextMembers = prev.clubMembers;
            if (status === 'Accepted') {
                const exists = prev.clubMembers.some((m) => m.clubId === target.clubId &&
                    m.enrollmentNo.toLowerCase() === target.enrollmentNo.toLowerCase());
                if (!exists) {
                    nextMembers = [
                        {
                            id: `mem-${Date.now()}`,
                            clubId: target.clubId,
                            name: target.applicantName,
                            enrollmentNo: target.enrollmentNo,
                            position: 'Member',
                            joinedDate: 'Dec 2026',
                        },
                        ...prev.clubMembers,
                    ];
                }
            }
            return {
                ...prev,
                clubApplicants: updatedApplicants,
                clubMembers: nextMembers,
            };
        });
    };
    const addClubNotice = (notice) => {
        if (!(isAdmin || canManageClub(notice.clubId)))
            return;
        setState((prev) => ({
            ...prev,
            clubNotices: [{ ...notice, id: `cn-${Date.now()}` }, ...prev.clubNotices],
        }));
    };
    const updateClubNotice = (noticeId, updates) => {
        setState((prev) => {
            const existing = prev.clubNotices.find((n) => n.id === noticeId);
            if (!existing || !(isAdmin || canManageClub(existing.clubId)))
                return prev;
            return {
                ...prev,
                clubNotices: prev.clubNotices.map((n) => (n.id === noticeId ? { ...n, ...updates } : n)),
            };
        });
    };
    const deleteClubNotice = (noticeId) => {
        setState((prev) => {
            const existing = prev.clubNotices.find((n) => n.id === noticeId);
            if (!existing || !(isAdmin || canManageClub(existing.clubId)))
                return prev;
            return {
                ...prev,
                clubNotices: prev.clubNotices.filter((n) => n.id !== noticeId),
            };
        });
    };
    const addClubPastEvent = (clubId, event) => {
        if (!canManageClub(clubId))
            return;
        setState((prev) => ({
            ...prev,
            clubs: prev.clubs.map((c) => c.id === clubId ? { ...c, events: [event, ...c.events] } : c),
        }));
    };
    const removeClubPastEvent = (clubId, title) => {
        if (!canManageClub(clubId))
            return;
        setState((prev) => ({
            ...prev,
            clubs: prev.clubs.map((c) => c.id === clubId ? { ...c, events: c.events.filter((e) => e.title !== title) } : c),
        }));
    };
    const addClubGalleryPhoto = (clubId, imgUrl) => {
        if (!canManageClub(clubId) || !imgUrl.trim())
            return;
        setState((prev) => ({
            ...prev,
            clubs: prev.clubs.map((c) => c.id === clubId ? { ...c, gallery: [imgUrl.trim(), ...c.gallery] } : c),
        }));
    };
    const removeClubGalleryPhoto = (clubId, index) => {
        if (!canManageClub(clubId))
            return;
        setState((prev) => ({
            ...prev,
            clubs: prev.clubs.map((c) => c.id === clubId
                ? { ...c, gallery: c.gallery.filter((_, idx) => idx !== index) }
                : c),
        }));
    };
    const addRecruitmentDrive = (drive) => {
        if (!canManageClub(drive.clubId))
            return;
        setState((prev) => ({
            ...prev,
            recruitmentDrives: [
                { ...drive, id: `drive-${Date.now()}` },
                ...prev.recruitmentDrives,
            ],
        }));
    };
    const updateRecruitmentDrive = (driveId, updates) => {
        setState((prev) => {
            const existing = prev.recruitmentDrives.find((d) => d.id === driveId);
            if (!existing || !canManageClub(existing.clubId))
                return prev;
            return {
                ...prev,
                recruitmentDrives: prev.recruitmentDrives.map((d) => d.id === driveId ? { ...d, ...updates } : d),
            };
        });
    };
    const deleteRecruitmentDrive = (driveId) => {
        setState((prev) => {
            const existing = prev.recruitmentDrives.find((d) => d.id === driveId);
            if (!existing || !canManageClub(existing.clubId))
                return prev;
            return {
                ...prev,
                recruitmentDrives: prev.recruitmentDrives.filter((d) => d.id !== driveId),
            };
        });
    };
    // --- TNP & Admin Actions ---
    const addPlacementNotice = (notice) => {
        if (!canManagePlacement)
            return;
        setState((prev) => ({
            ...prev,
            placementNotices: [{ ...notice, id: `pn-${Date.now()}` }, ...prev.placementNotices],
        }));
    };
    const updatePlacementNotice = (id, updates) => {
        if (!canManagePlacement)
            return;
        setState((prev) => ({
            ...prev,
            placementNotices: prev.placementNotices.map((n) => (n.id === id ? { ...n, ...updates } : n)),
        }));
    };
    const deletePlacementNotice = (id) => {
        if (!canManagePlacement)
            return;
        setState((prev) => ({
            ...prev,
            placementNotices: prev.placementNotices.filter((n) => n.id !== id),
        }));
    };
    const addCompany = (company) => {
        if (!canManagePlacement)
            return;
        setState((prev) => ({
            ...prev,
            companies: [{ ...company, id: `comp-${Date.now()}` }, ...prev.companies],
        }));
    };
    const updateCompany = (id, updates) => {
        if (!canManagePlacement)
            return;
        setState((prev) => ({
            ...prev,
            companies: prev.companies.map((c) => (c.id === id ? { ...c, ...updates } : c)),
        }));
    };
    const deleteCompany = (id) => {
        if (!canManagePlacement)
            return;
        setState((prev) => ({
            ...prev,
            companies: prev.companies.filter((c) => c.id !== id),
        }));
    };
    const addPlacedRecord = (record) => {
        if (!canManagePlacement)
            return;
        setState((prev) => ({
            ...prev,
            placedRecords: [{ ...record, id: `pl-${Date.now()}` }, ...prev.placedRecords],
        }));
    };
    const updatePlacedRecord = (id, updates) => {
        if (!canManagePlacement)
            return;
        setState((prev) => ({
            ...prev,
            placedRecords: prev.placedRecords.map((r) => (r.id === id ? { ...r, ...updates } : r)),
        }));
    };
    const deletePlacedRecord = (id) => {
        if (!canManagePlacement)
            return;
        setState((prev) => ({
            ...prev,
            placedRecords: prev.placedRecords.filter((r) => r.id !== id),
        }));
    };
    const addMockSlot = (slot) => {
        if (!(canManagePlacement || isVerifiedAlumni))
            return;
        setState((prev) => ({
            ...prev,
            mockSlots: [
                { ...slot, id: `slot-${Date.now()}`, ownerId: activeUserDisplay.credentialId },
                ...prev.mockSlots,
            ],
        }));
    };
    const updateMockSlot = (id, updates) => {
        setState((prev) => {
            const target = prev.mockSlots.find((s) => s.id === id);
            if (!target)
                return prev;
            const isOwner = isVerifiedAlumni &&
                target.ownerId?.toLowerCase() === activeUserDisplay.credentialId.toLowerCase();
            if (!(canManagePlacement || isOwner))
                return prev;
            return {
                ...prev,
                mockSlots: prev.mockSlots.map((s) => (s.id === id ? { ...s, ...updates } : s)),
            };
        });
    };
    const deleteMockSlot = (id) => {
        setState((prev) => {
            const target = prev.mockSlots.find((s) => s.id === id);
            if (!target)
                return prev;
            const isOwner = isVerifiedAlumni &&
                target.ownerId?.toLowerCase() === activeUserDisplay.credentialId.toLowerCase();
            if (!(canManagePlacement || isOwner))
                return prev;
            return {
                ...prev,
                mockSlots: prev.mockSlots.filter((s) => s.id !== id),
            };
        });
    };
    const addAlumniSession = (session) => {
        if (!canManagePlacement)
            return;
        setState((prev) => ({
            ...prev,
            alumniSessions: [{ ...session, id: `sess-${Date.now()}` }, ...prev.alumniSessions],
        }));
    };
    const updateAlumniSession = (id, updates) => {
        if (!canManagePlacement)
            return;
        setState((prev) => ({
            ...prev,
            alumniSessions: prev.alumniSessions.map((s) => (s.id === id ? { ...s, ...updates } : s)),
        }));
    };
    const deleteAlumniSession = (id) => {
        if (!canManagePlacement)
            return;
        setState((prev) => ({
            ...prev,
            alumniSessions: prev.alumniSessions.filter((s) => s.id !== id),
        }));
    };
    const updateWorkshopRequestStatus = (id, status) => {
        if (!canManagePlacement)
            return;
        setState((prev) => ({
            ...prev,
            workshopRequests: prev.workshopRequests.map((w) => (w.id === id ? { ...w, status } : w)),
        }));
    };
    // --- Alumni & Admin Question Bank Actions ---
    const addQuestionItem = (item) => {
        if (!isVerifiedAlumni)
            return;
        setState((prev) => ({
            ...prev,
            questions: [
                {
                    ...item,
                    id: `q-${Date.now()}`,
                    authorName: activeUserDisplay.name,
                    authorId: activeUserDisplay.credentialId,
                },
                ...prev.questions,
            ],
        }));
    };
    const updateQuestionItem = (id, updates) => {
        if (!isVerifiedAlumni)
            return;
        setState((prev) => {
            const target = prev.questions.find((q) => q.id === id);
            if (!target)
                return prev;
            const canEdit = isAdmin ||
                !target.authorId ||
                target.authorId.toLowerCase() === activeUserDisplay.credentialId.toLowerCase() ||
                state.activeRole === PortalRole.ALUMNI ||
                Boolean(currentUserAccount?.isAlumni);
            if (!canEdit)
                return prev;
            return {
                ...prev,
                questions: prev.questions.map((q) => (q.id === id ? { ...q, ...updates } : q)),
            };
        });
    };
    const deleteQuestionItem = (id) => {
        if (!isVerifiedAlumni)
            return;
        setState((prev) => {
            const target = prev.questions.find((q) => q.id === id);
            if (!target)
                return prev;
            const canDelete = isAdmin ||
                target.authorId?.toLowerCase() === activeUserDisplay.credentialId.toLowerCase();
            if (!canDelete)
                return prev;
            return {
                ...prev,
                questions: prev.questions.filter((q) => q.id !== id),
            };
        });
    };
    const updateOwnAlumniProfile = (updates) => {
        if (!isVerifiedAlumni)
            return;
        setState((prev) => ({
            ...prev,
            portalUsers: prev.portalUsers.map((u) => u.credentialId.toLowerCase() === activeUserDisplay.credentialId.toLowerCase()
                ? { ...u, ...updates }
                : u),
            placedRecords: prev.placedRecords.map((r) => r.email.toLowerCase() === activeUserDisplay.email.toLowerCase() ||
                r.name.toLowerCase() === activeUserDisplay.name.toLowerCase()
                ? {
                    ...r,
                    email: updates.email ?? r.email,
                    phone: updates.phone ?? r.phone,
                    company: updates.currentCompany ?? r.company,
                }
                : r),
        }));
    };
    // --- Admin Academic Calendar & User Actions ---
    const addExam = (exam) => {
        if (!isAdmin)
            return;
        setState((prev) => ({
            ...prev,
            exams: [...prev.exams, { ...exam, id: `ex-${Date.now()}` }],
        }));
    };
    const updateExam = (id, updates) => {
        if (!isAdmin)
            return;
        setState((prev) => ({
            ...prev,
            exams: prev.exams.map((e) => (e.id === id ? { ...e, ...updates } : e)),
        }));
    };
    const deleteExam = (id) => {
        if (!isAdmin)
            return;
        setState((prev) => ({
            ...prev,
            exams: prev.exams.filter((e) => e.id !== id),
        }));
    };
    const addHoliday = (holiday) => {
        if (!isAdmin)
            return;
        setState((prev) => ({
            ...prev,
            holidays: [...prev.holidays, { ...holiday, id: `hol-${Date.now()}` }],
        }));
    };
    const updateHoliday = (id, updates) => {
        if (!isAdmin)
            return;
        setState((prev) => ({
            ...prev,
            holidays: prev.holidays.map((h) => (h.id === id ? { ...h, ...updates } : h)),
        }));
    };
    const deleteHoliday = (id) => {
        if (!isAdmin)
            return;
        setState((prev) => ({
            ...prev,
            holidays: prev.holidays.filter((h) => h.id !== id),
        }));
    };
    const updateUserAccount = (userId, updates) => {
        if (!isAdmin)
            return;
        setState((prev) => ({
            ...prev,
            portalUsers: prev.portalUsers.map((u) => (u.id === userId ? { ...u, ...updates } : u)),
        }));
    };
    const resetPortalDemoData = () => {
        if (!isAdmin)
            return;
        localStorage.removeItem(STORAGE_KEY);
        setState({ ...DEFAULT_STATE, activeRole: PortalRole.ADMIN, userId: 'registrar@college.edu' });
    };
    return (_jsx(PortalContext.Provider, { value: {
            ...state,
            navigate,
            setFocusedClubId,
            signIn,
            toggleDriveRegistration,
            submitRecruitmentApplication,
            toggleMockBooking,
            toggleSessionRsvp,
            togglePrepItem,
            cycleActionItemStatus,
            addWorkshopRequest,
            activeRoleMeta,
            currentUserAccount,
            activeUserDisplay,
            isAdmin,
            managedClubId,
            canManageClub,
            canManagePlacement,
            isVerifiedAlumni,
            updateClubInfo,
            addClubMember,
            removeClubMember,
            updateClubMemberPosition,
            respondToApplicant,
            addClubNotice,
            updateClubNotice,
            deleteClubNotice,
            addClubPastEvent,
            removeClubPastEvent,
            addClubGalleryPhoto,
            removeClubGalleryPhoto,
            addRecruitmentDrive,
            updateRecruitmentDrive,
            deleteRecruitmentDrive,
            addPlacementNotice,
            updatePlacementNotice,
            deletePlacementNotice,
            addCompany,
            updateCompany,
            deleteCompany,
            addPlacedRecord,
            updatePlacedRecord,
            deletePlacedRecord,
            addMockSlot,
            updateMockSlot,
            deleteMockSlot,
            addAlumniSession,
            updateAlumniSession,
            deleteAlumniSession,
            updateWorkshopRequestStatus,
            addQuestionItem,
            updateQuestionItem,
            deleteQuestionItem,
            updateOwnAlumniProfile,
            addExam,
            updateExam,
            deleteExam,
            addHoliday,
            updateHoliday,
            deleteHoliday,
            updateUserAccount,
            resetPortalDemoData,
        }, children: children }));
}
export function usePortal() {
    const ctx = useContext(PortalContext);
    if (!ctx) {
        throw new Error('usePortal must be used inside PortalProvider');
    }
    return ctx;
}
