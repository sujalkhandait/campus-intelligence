import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import React, { useEffect, useMemo, useState } from 'react';
import { SafeImage } from '../components/SafeImage';
import { usePortal } from '../context/PortalContext';
import { ACM_COVER_IMAGE, CAMPUS_HERO_IMAGE, CULTURAL_COVER_IMAGE, LITERARY_COVER_IMAGE, ROBOTICS_COVER_IMAGE, } from '../data/campusData';
const PRESET_PHOTOS = [
    { label: 'ACM Hackathon', url: ACM_COVER_IMAGE },
    { label: 'Robotics Lab', url: ROBOTICS_COVER_IMAGE },
    { label: 'Cultural Stage', url: CULTURAL_COVER_IMAGE },
    { label: 'Literary Hall', url: LITERARY_COVER_IMAGE },
    { label: 'NIT Campus', url: CAMPUS_HERO_IMAGE },
];
export function ClubManagementPage() {
    const { clubs, clubMembers, clubApplicants, clubNotices, recruitmentDrives, isAdmin, managedClubId, focusedClubId, setFocusedClubId, canManageClub, updateClubInfo, addClubMember, removeClubMember, updateClubMemberPosition, respondToApplicant, addClubNotice, updateClubNotice, deleteClubNotice, addClubPastEvent, removeClubPastEvent, addClubGalleryPhoto, removeClubGalleryPhoto, addRecruitmentDrive, updateRecruitmentDrive, deleteRecruitmentDrive, } = usePortal();
    const effectiveClubId = useMemo(() => {
        if (!isAdmin && managedClubId)
            return managedClubId;
        if (clubs.some((c) => c.id === focusedClubId))
            return focusedClubId;
        return clubs[0]?.id ?? 'acm';
    }, [isAdmin, managedClubId, focusedClubId, clubs]);
    const activeClub = useMemo(() => clubs.find((c) => c.id === effectiveClubId) ?? clubs[0], [clubs, effectiveClubId]);
    const [activeTab, setActiveTab] = useState('members');
    // Member form state
    const [newMemberName, setNewMemberName] = useState('');
    const [newMemberEnroll, setNewMemberEnroll] = useState('');
    const [newMemberPos, setNewMemberPos] = useState('Member');
    // Notice / Event update form state
    const [editingNotice, setEditingNotice] = useState(null);
    const [noticeKind, setNoticeKind] = useState('Notice');
    const [noticeTitle, setNoticeTitle] = useState('');
    const [noticeDate, setNoticeDate] = useState('');
    const [noticeDesc, setNoticeDesc] = useState('');
    // Past event & gallery state
    const [pastEventTitle, setPastEventTitle] = useState('');
    const [pastEventWinner, setPastEventWinner] = useState('');
    const [pastEventImg, setPastEventImg] = useState(ACM_COVER_IMAGE);
    const [galleryUrl, setGalleryUrl] = useState('');
    // Club profile edit state
    const [motto, setMotto] = useState(activeClub?.motto ?? '');
    const [goal, setGoal] = useState(activeClub?.goal ?? '');
    const [objectives, setObjectives] = useState(activeClub?.objectives ?? '');
    const [president, setPresident] = useState(activeClub?.president ?? '');
    const [profileSaved, setProfileSaved] = useState(false);
    // Recruitment drive form state
    const [editingDrive, setEditingDrive] = useState(null);
    const [driveTitle, setDriveTitle] = useState('');
    const [driveStatus, setDriveStatus] = useState('Open');
    const [driveElig, setDriveElig] = useState('');
    const [driveDeadline, setDriveDeadline] = useState('');
    const [driveHint, setDriveHint] = useState('GitHub / Portfolio Link');
    useEffect(() => {
        if (activeClub) {
            setMotto(activeClub.motto);
            setGoal(activeClub.goal);
            setObjectives(activeClub.objectives);
            setPresident(activeClub.president);
            setProfileSaved(false);
        }
    }, [activeClub]);
    if (!activeClub || !canManageClub(activeClub.id)) {
        return (_jsxs("section", { className: "bg-light-surface-container-lowest border border-light-outline-variant rounded p-gutter-xl text-center flex flex-col items-center gap-gutter-sm", children: [_jsx("span", { className: "material-symbols-outlined text-[32px] text-light-error", children: "lock" }), _jsx("h1", { className: "font-headline text-title-lg text-light-on-surface", children: "Club Management Access Restricted" }), _jsx("p", { className: "font-body text-body-md text-light-on-surface-variant", children: "Only authorized Club Management team members for their assigned club or Institute Admins can access this workspace." })] }));
    }
    const scopedMembers = clubMembers.filter((m) => m.clubId === activeClub.id);
    const scopedApplicants = clubApplicants.filter((a) => a.clubId === activeClub.id);
    const pendingCount = scopedApplicants.filter((a) => a.status === 'Pending').length;
    const scopedNotices = clubNotices.filter((n) => n.clubId === activeClub.id);
    const scopedDrives = recruitmentDrives.filter((d) => d.clubId === activeClub.id);
    const handleAddMember = (e) => {
        e.preventDefault();
        if (!newMemberName.trim() || !newMemberEnroll.trim())
            return;
        addClubMember(activeClub.id, {
            name: newMemberName.trim(),
            enrollmentNo: newMemberEnroll.trim(),
            position: newMemberPos.trim() || 'Member',
        });
        setNewMemberName('');
        setNewMemberEnroll('');
        setNewMemberPos('Member');
    };
    const handleSaveNotice = (e) => {
        e.preventDefault();
        if (!noticeTitle.trim() || !noticeDesc.trim())
            return;
        const tagStyle = activeClub.id === 'robotics' ? 'secondary' : 'primary';
        if (editingNotice) {
            updateClubNotice(editingNotice.id, {
                kind: noticeKind,
                title: noticeTitle.trim(),
                dateLabel: noticeDate.trim() || 'Today',
                description: noticeDesc.trim(),
            });
            setEditingNotice(null);
        }
        else {
            addClubNotice({
                clubId: activeClub.id,
                clubTag: activeClub.name,
                tagStyle,
                kind: noticeKind,
                title: noticeTitle.trim(),
                dateLabel: noticeDate.trim() || '02 Dec',
                description: noticeDesc.trim(),
            });
        }
        setNoticeTitle('');
        setNoticeDate('');
        setNoticeDesc('');
    };
    const handleAddPastEvent = (e) => {
        e.preventDefault();
        if (!pastEventTitle.trim() || !pastEventWinner.trim())
            return;
        addClubPastEvent(activeClub.id, {
            title: pastEventTitle.trim(),
            winner: pastEventWinner.trim(),
            img: pastEventImg || activeClub.coverImg,
        });
        setPastEventTitle('');
        setPastEventWinner('');
    };
    const handleFileUpload = (e) => {
        const file = e.target.files?.[0];
        if (!file)
            return;
        const reader = new FileReader();
        reader.onload = () => {
            if (typeof reader.result === 'string') {
                addClubGalleryPhoto(activeClub.id, reader.result);
            }
        };
        reader.readAsDataURL(file);
        e.target.value = '';
    };
    const handleSaveProfile = (e) => {
        e.preventDefault();
        updateClubInfo(activeClub.id, {
            motto: motto.trim(),
            goal: goal.trim(),
            objectives: objectives.trim(),
            president: president.trim(),
        });
        setProfileSaved(true);
    };
    const handleSaveDrive = (e) => {
        e.preventDefault();
        if (!driveTitle.trim())
            return;
        if (editingDrive) {
            updateRecruitmentDrive(editingDrive.id, {
                title: driveTitle.trim(),
                status: driveStatus,
                eligibility: driveElig.trim(),
                deadline: driveDeadline.trim(),
                promptHint: driveHint.trim(),
            });
            setEditingDrive(null);
        }
        else {
            addRecruitmentDrive({
                clubId: activeClub.id,
                logo: activeClub.logo,
                logoBgClass: activeClub.avatarBgClass,
                title: driveTitle.trim(),
                status: driveStatus,
                eligibility: driveElig.trim() || 'Eligibility: Open to all UG students',
                deadline: driveDeadline.trim() || 'Deadline: 20 Dec 2026',
                steps: [
                    { stepTitle: 'Step 1 · Application Review', description: 'Submit portfolio & statement.' },
                    { stepTitle: 'Step 2 · Domain Assessment', description: 'Short task or interaction.' },
                    { stepTitle: 'Step 3 · Panel Interview', description: 'Meet club core coordinators.' },
                ],
                promptHint: driveHint.trim() || 'Portfolio / Role Preference',
            });
        }
        setDriveTitle('');
        setDriveElig('');
        setDriveDeadline('');
    };
    return (_jsxs(_Fragment, { children: [_jsxs("section", { className: "flex flex-col md:flex-row md:items-end justify-between gap-gutter-md", children: [_jsxs("div", { className: "flex items-center gap-gutter-md", children: [_jsx("div", { className: `w-12 h-12 rounded-full ${activeClub.avatarBgClass} flex items-center justify-center font-headline text-title-md shrink-0`, children: activeClub.logo }), _jsxs("div", { children: [_jsxs("div", { className: "flex flex-wrap items-center gap-gutter-sm", children: [_jsxs("h1", { className: "font-headline text-headline-lg text-light-on-surface", children: [activeClub.name, " \u2014 Management"] }), _jsx("span", { className: "px-gutter-sm py-0.5 rounded-full bg-light-primary-container text-light-on-primary-container font-mono text-label-sm", children: isAdmin ? 'Admin Override: All Clubs' : `Scoped to ${activeClub.logo}` })] }), _jsx("p", { className: "font-body text-body-md text-light-on-surface-variant", children: "Add, accept, or remove members, post club notices and event updates, and manage event photos and recruitment drives." })] })] }), isAdmin && (_jsxs("label", { className: "flex items-center gap-gutter-xs shrink-0", children: [_jsx("span", { className: "font-body text-label-lg text-light-on-surface-variant", children: "Club:" }), _jsx("select", { value: activeClub.id, onChange: (e) => setFocusedClubId(e.target.value), className: "rounded border border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-1.5 font-body text-body-md", children: clubs.map((c) => (_jsx("option", { value: c.id, children: c.name }, c.id))) })] }))] }), _jsx("section", { className: "inline-flex flex-wrap p-1 rounded bg-light-surface-container border border-light-outline-variant gap-1 self-start", children: [
                    { id: 'members', label: `Members & Applicants (${pendingCount} Pending)` },
                    { id: 'notices', label: `Notices & Updates (${scopedNotices.length})` },
                    { id: 'gallery', label: `Events & Photos (${activeClub.gallery.length})` },
                    { id: 'profile', label: `Profile & Drives (${scopedDrives.length})` },
                ].map((tab) => (_jsx("button", { type: "button", onClick: () => setActiveTab(tab.id), className: activeTab === tab.id
                        ? 'px-gutter-md py-1.5 rounded-sm bg-light-surface-container-lowest text-light-primary font-body text-label-lg cursor-pointer'
                        : 'px-gutter-md py-1.5 rounded-sm text-light-on-surface-variant hover:text-light-on-surface font-body text-label-lg cursor-pointer', children: tab.label }, tab.id))) }), activeTab === 'members' && (_jsxs("section", { className: "grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start", children: [_jsxs("article", { className: "lg:col-span-5 bg-light-surface-container-lowest border border-light-outline-variant rounded p-gutter-lg flex flex-col gap-gutter-md", children: [_jsxs("div", { className: "flex items-center justify-between", children: [_jsx("h2", { className: "font-headline text-title-lg text-light-on-surface", children: "Recruitment Applications" }), _jsxs("span", { className: "px-gutter-sm py-0.5 rounded-full bg-warning-container text-on-warning-container font-body text-label-sm", children: [pendingCount, " Pending"] })] }), scopedApplicants.length === 0 ? (_jsxs("p", { className: "p-gutter-md rounded bg-light-surface-container-low font-body text-body-md text-light-on-surface-variant", children: ["No recruitment applications for ", activeClub.name, " yet."] })) : (_jsx("div", { className: "flex flex-col gap-gutter-sm", children: scopedApplicants.map((app) => (_jsxs("div", { className: "p-gutter-md rounded border border-light-outline-variant flex flex-col gap-gutter-xs", children: [_jsxs("div", { className: "flex items-center justify-between gap-gutter-sm", children: [_jsxs("div", { children: [_jsx("p", { className: "font-body text-label-lg text-light-on-surface", children: app.applicantName }), _jsxs("p", { className: "font-mono text-label-sm text-light-on-surface-variant", children: [app.enrollmentNo, " \u00B7 ", app.submittedAt] })] }), _jsx("span", { className: `px-gutter-sm py-0.5 rounded-full font-body text-label-sm ${app.status === 'Accepted'
                                                        ? 'bg-success-container text-on-success-container'
                                                        : app.status === 'Removed'
                                                            ? 'bg-light-error-container text-light-on-error-container'
                                                            : 'bg-warning-container text-on-warning-container'}`, children: app.status })] }), _jsx("p", { className: "font-body text-label-sm text-light-primary", children: app.portfolio }), _jsx("p", { className: "font-body text-body-md text-light-on-surface-variant", children: app.statement }), app.status === 'Pending' && (_jsxs("div", { className: "flex items-center gap-gutter-sm pt-gutter-xs", children: [_jsx("button", { type: "button", onClick: () => respondToApplicant(app.id, 'Accepted'), className: "px-gutter-md py-1 rounded bg-light-primary text-light-on-primary font-body text-label-sm hover:opacity-95 cursor-pointer", children: "Accept Member" }), _jsx("button", { type: "button", onClick: () => respondToApplicant(app.id, 'Removed'), className: "px-gutter-md py-1 rounded bg-light-error-container text-light-on-error-container font-body text-label-sm hover:opacity-90 cursor-pointer", children: "Remove" })] }))] }, app.id))) }))] }), _jsxs("article", { className: "lg:col-span-7 bg-light-surface-container-lowest border border-light-outline-variant rounded p-gutter-lg flex flex-col gap-gutter-md", children: [_jsxs("h2", { className: "font-headline text-title-lg text-light-on-surface", children: ["Club Roster (", scopedMembers.length, ")"] }), _jsxs("form", { onSubmit: handleAddMember, className: "p-gutter-md rounded bg-light-surface-container-low border border-light-outline-variant grid grid-cols-1 sm:grid-cols-4 gap-gutter-sm items-end", children: [_jsxs("label", { className: "flex flex-col gap-1", children: [_jsx("span", { className: "font-body text-label-sm text-light-on-surface-variant", children: "Full Name" }), _jsx("input", { required: true, value: newMemberName, onChange: (e) => setNewMemberName(e.target.value), placeholder: "Student Name", className: "rounded border border-light-outline-variant bg-light-surface-container-lowest px-gutter-sm py-1.5 font-body text-body-md" })] }), _jsxs("label", { className: "flex flex-col gap-1", children: [_jsx("span", { className: "font-body text-label-sm text-light-on-surface-variant", children: "Enrollment ID" }), _jsx("input", { required: true, value: newMemberEnroll, onChange: (e) => setNewMemberEnroll(e.target.value), placeholder: "2025BCS0101", className: "rounded border border-light-outline-variant bg-light-surface-container-lowest px-gutter-sm py-1.5 font-mono text-label-sm" })] }), _jsxs("label", { className: "flex flex-col gap-1", children: [_jsx("span", { className: "font-body text-label-sm text-light-on-surface-variant", children: "Role" }), _jsx("input", { value: newMemberPos, onChange: (e) => setNewMemberPos(e.target.value), placeholder: "Member / Lead", className: "rounded border border-light-outline-variant bg-light-surface-container-lowest px-gutter-sm py-1.5 font-body text-body-md" })] }), _jsx("button", { type: "submit", className: "px-gutter-md py-1.5 rounded bg-light-primary text-light-on-primary font-body text-label-lg hover:opacity-95 cursor-pointer", children: "Add Member" })] }), _jsx("div", { className: "divide-y divide-light-outline-variant/60", children: scopedMembers.map((mem) => (_jsxs("div", { className: "py-gutter-sm flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-sm", children: [_jsxs("div", { children: [_jsx("p", { className: "font-body text-label-lg text-light-on-surface", children: mem.name }), _jsxs("p", { className: "font-mono text-label-sm text-light-on-surface-variant", children: [mem.enrollmentNo, " \u00B7 Joined ", mem.joinedDate] })] }), _jsxs("div", { className: "flex items-center gap-gutter-sm", children: [_jsxs("select", { "aria-label": `Position for ${mem.name}`, value: mem.position, onChange: (e) => updateClubMemberPosition(mem.id, activeClub.id, e.target.value), className: "rounded border border-light-outline-variant bg-light-surface-container-lowest px-gutter-sm py-1 font-body text-label-sm", children: [_jsx("option", { value: "President", children: "President" }), _jsx("option", { value: "Vice President", children: "Vice President" }), _jsx("option", { value: "Technical Lead", children: "Technical Lead" }), _jsx("option", { value: "Coordinator", children: "Coordinator" }), _jsx("option", { value: "Treasurer", children: "Treasurer" }), _jsx("option", { value: "Member", children: "Member" })] }), _jsx("button", { type: "button", onClick: () => removeClubMember(mem.id, activeClub.id), className: "px-gutter-sm py-1 rounded bg-light-error-container text-light-on-error-container font-body text-label-sm hover:opacity-90 cursor-pointer", children: "Remove" })] })] }, mem.id))) })] })] })), activeTab === 'notices' && (_jsxs("section", { className: "grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start", children: [_jsxs("form", { onSubmit: handleSaveNotice, className: "lg:col-span-5 bg-light-surface-container-lowest border border-light-outline-variant rounded p-gutter-lg flex flex-col gap-gutter-md", children: [_jsx("h2", { className: "font-headline text-title-lg text-light-on-surface", children: editingNotice ? 'Edit Club Notice / Update' : 'Post Notice, Event or Club Update' }), _jsxs("div", { className: "grid grid-cols-2 gap-gutter-sm", children: [_jsxs("label", { className: "flex flex-col gap-1", children: [_jsx("span", { className: "font-body text-label-lg text-light-on-surface", children: "Type" }), _jsxs("select", { value: noticeKind, onChange: (e) => setNoticeKind(e.target.value), className: "rounded border border-light-outline-variant px-gutter-sm py-1.5 font-body text-body-md", children: [_jsx("option", { value: "Notice", children: "Notice" }), _jsx("option", { value: "Event", children: "Event" }), _jsx("option", { value: "Club Update", children: "Club Update" })] })] }), _jsxs("label", { className: "flex flex-col gap-1", children: [_jsx("span", { className: "font-body text-label-lg text-light-on-surface", children: "Date & Time" }), _jsx("input", { required: true, value: noticeDate, onChange: (e) => setNoticeDate(e.target.value), placeholder: "09 Dec \u00B7 05:00 PM", className: "rounded border border-light-outline-variant px-gutter-sm py-1.5 font-mono text-label-sm" })] })] }), _jsxs("label", { className: "flex flex-col gap-1", children: [_jsx("span", { className: "font-body text-label-lg text-light-on-surface", children: "Headline" }), _jsx("input", { required: true, value: noticeTitle, onChange: (e) => setNoticeTitle(e.target.value), placeholder: "e.g. Winter Hackathon Team Shortlist Released", className: "rounded border border-light-outline-variant px-gutter-sm py-1.5 font-body text-body-md" })] }), _jsxs("label", { className: "flex flex-col gap-1", children: [_jsx("span", { className: "font-body text-label-lg text-light-on-surface", children: "Details" }), _jsx("textarea", { rows: 3, required: true, value: noticeDesc, onChange: (e) => setNoticeDesc(e.target.value), placeholder: "Venue, agenda, or announcement details...", className: "rounded border border-light-outline-variant px-gutter-sm py-1.5 font-body text-body-md" })] }), _jsxs("div", { className: "flex items-center justify-end gap-gutter-sm", children: [editingNotice && (_jsx("button", { type: "button", onClick: () => {
                                            setEditingNotice(null);
                                            setNoticeTitle('');
                                            setNoticeDate('');
                                            setNoticeDesc('');
                                        }, className: "px-gutter-md py-gutter-xs rounded border border-light-outline-variant font-body text-label-lg cursor-pointer", children: "Cancel" })), _jsx("button", { type: "submit", className: "px-gutter-md py-gutter-xs rounded bg-light-primary text-light-on-primary font-body text-label-lg hover:opacity-95 cursor-pointer", children: editingNotice ? 'Update Post' : 'Publish to Portal' })] })] }), _jsxs("article", { className: "lg:col-span-7 bg-light-surface-container-lowest border border-light-outline-variant rounded p-gutter-lg flex flex-col gap-gutter-md", children: [_jsxs("h2", { className: "font-headline text-title-lg text-light-on-surface", children: ["Published Posts for ", activeClub.name] }), scopedNotices.length === 0 ? (_jsx("p", { className: "p-gutter-md rounded bg-light-surface-container-low font-body text-body-md text-light-on-surface-variant", children: "No notices or event updates published yet." })) : (_jsx("div", { className: "flex flex-col gap-gutter-sm", children: scopedNotices.map((n) => (_jsxs("div", { className: "p-gutter-md rounded border border-light-outline-variant flex flex-col gap-gutter-xs", children: [_jsxs("div", { className: "flex items-center justify-between gap-gutter-sm", children: [_jsxs("div", { className: "flex items-center gap-gutter-sm", children: [_jsx("span", { className: "px-gutter-sm py-0.5 rounded-full bg-light-primary-container text-light-on-primary-container font-body text-label-sm", children: n.kind }), _jsx("span", { className: "font-mono text-label-sm text-light-on-surface-variant", children: n.dateLabel })] }), _jsxs("div", { className: "flex items-center gap-gutter-xs", children: [_jsx("button", { type: "button", onClick: () => {
                                                                setEditingNotice(n);
                                                                setNoticeKind(n.kind);
                                                                setNoticeTitle(n.title);
                                                                setNoticeDate(n.dateLabel);
                                                                setNoticeDesc(n.description);
                                                            }, className: "px-gutter-sm py-0.5 rounded border border-light-outline-variant text-light-primary font-body text-label-sm cursor-pointer", children: "Edit" }), _jsx("button", { type: "button", onClick: () => deleteClubNotice(n.id), className: "px-gutter-sm py-0.5 rounded bg-light-error-container text-light-on-error-container font-body text-label-sm cursor-pointer", children: "Delete" })] })] }), _jsx("h3", { className: "font-body text-title-md text-light-on-surface", children: n.title }), _jsx("p", { className: "font-body text-body-md text-light-on-surface-variant", children: n.description })] }, n.id))) }))] })] })), activeTab === 'gallery' && (_jsxs("section", { className: "grid grid-cols-1 lg:grid-cols-2 gap-gutter-lg items-start", children: [_jsxs("article", { className: "bg-light-surface-container-lowest border border-light-outline-variant rounded p-gutter-lg flex flex-col gap-gutter-md", children: [_jsx("h2", { className: "font-headline text-title-lg text-light-on-surface", children: "Past Events & Winners" }), _jsxs("form", { onSubmit: handleAddPastEvent, className: "p-gutter-md rounded bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-gutter-sm", children: [_jsx("input", { required: true, value: pastEventTitle, onChange: (e) => setPastEventTitle(e.target.value), placeholder: "Event Title (e.g. CodeSprint 2026)", className: "rounded border border-light-outline-variant bg-light-surface-container-lowest px-gutter-sm py-1.5 font-body text-body-md" }), _jsx("input", { required: true, value: pastEventWinner, onChange: (e) => setPastEventWinner(e.target.value), placeholder: "Winner / Highlight (e.g. Team Alpha)", className: "rounded border border-light-outline-variant bg-light-surface-container-lowest px-gutter-sm py-1.5 font-body text-body-md" }), _jsx("select", { value: pastEventImg, onChange: (e) => setPastEventImg(e.target.value), className: "rounded border border-light-outline-variant bg-light-surface-container-lowest px-gutter-sm py-1.5 font-body text-body-md", children: PRESET_PHOTOS.map((p) => (_jsxs("option", { value: p.url, children: ["Thumbnail: ", p.label] }, p.label))) }), _jsx("button", { type: "submit", className: "self-end px-gutter-md py-1.5 rounded bg-light-primary text-light-on-primary font-body text-label-lg cursor-pointer", children: "Add Past Event" })] }), _jsx("div", { className: "flex flex-col gap-gutter-sm", children: activeClub.events.map((ev) => (_jsxs("div", { className: "rounded border border-light-outline-variant overflow-hidden flex items-center justify-between gap-gutter-sm pr-gutter-sm", children: [_jsxs("div", { className: "flex items-center gap-gutter-sm", children: [_jsx(SafeImage, { src: ev.img, alt: ev.title, className: "w-20 h-16 object-cover shrink-0" }), _jsxs("div", { children: [_jsx("p", { className: "font-body text-label-lg text-light-on-surface", children: ev.title }), _jsxs("p", { className: "font-body text-label-sm text-light-secondary", children: ["Winner: ", ev.winner] })] })] }), _jsx("button", { type: "button", onClick: () => removeClubPastEvent(activeClub.id, ev.title), className: "px-gutter-sm py-1 rounded bg-light-error-container text-light-on-error-container font-body text-label-sm cursor-pointer", children: "Remove" })] }, ev.title))) })] }), _jsxs("article", { className: "bg-light-surface-container-lowest border border-light-outline-variant rounded p-gutter-lg flex flex-col gap-gutter-md", children: [_jsx("h2", { className: "font-headline text-title-lg text-light-on-surface", children: "Club Event Photos Gallery" }), _jsxs("div", { className: "p-gutter-md rounded bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-gutter-sm", children: [_jsxs("div", { className: "flex gap-gutter-sm", children: [_jsx("input", { value: galleryUrl, onChange: (e) => setGalleryUrl(e.target.value), placeholder: "Paste event photo URL...", className: "flex-1 rounded border border-light-outline-variant bg-light-surface-container-lowest px-gutter-sm py-1.5 font-body text-body-md" }), _jsx("button", { type: "button", onClick: () => {
                                                    if (galleryUrl.trim()) {
                                                        addClubGalleryPhoto(activeClub.id, galleryUrl);
                                                        setGalleryUrl('');
                                                    }
                                                }, className: "px-gutter-md py-1.5 rounded bg-light-primary text-light-on-primary font-body text-label-lg cursor-pointer", children: "Add URL" })] }), _jsxs("div", { className: "flex flex-wrap items-center justify-between gap-gutter-sm", children: [_jsxs("label", { className: "inline-flex items-center gap-gutter-xs px-gutter-sm py-1 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-primary font-body text-label-sm cursor-pointer hover:bg-light-surface-container", children: [_jsx("span", { className: "material-symbols-outlined text-[16px]", children: "upload" }), _jsx("span", { children: "Upload Image File" }), _jsx("input", { type: "file", accept: "image/*", onChange: handleFileUpload, className: "sr-only" })] }), _jsx("div", { className: "flex flex-wrap items-center gap-1", children: PRESET_PHOTOS.slice(0, 3).map((p) => (_jsxs("button", { type: "button", onClick: () => addClubGalleryPhoto(activeClub.id, p.url), className: "px-2 py-0.5 rounded bg-light-surface-container text-light-on-surface-variant font-body text-label-sm hover:text-light-on-surface cursor-pointer", children: ["+ ", p.label] }, p.label))) })] })] }), _jsx("div", { className: "grid grid-cols-2 sm:grid-cols-3 gap-gutter-sm", children: activeClub.gallery.map((src, idx) => (_jsxs("div", { className: "relative group rounded overflow-hidden border border-light-outline-variant", children: [_jsx(SafeImage, { src: src, alt: `${activeClub.name} photo ${idx + 1}`, className: "w-full h-28 object-cover" }), _jsx("button", { type: "button", onClick: () => removeClubGalleryPhoto(activeClub.id, idx), className: "absolute top-1.5 right-1.5 px-2 py-0.5 rounded bg-light-error text-light-on-error font-body text-label-sm cursor-pointer", children: "Remove" })] }, `${activeClub.id}-photo-${idx}`))) })] })] })), activeTab === 'profile' && (_jsxs("section", { className: "grid grid-cols-1 lg:grid-cols-2 gap-gutter-lg items-start", children: [_jsxs("form", { onSubmit: handleSaveProfile, className: "bg-light-surface-container-lowest border border-light-outline-variant rounded p-gutter-lg flex flex-col gap-gutter-md", children: [_jsx("h2", { className: "font-headline text-title-lg text-light-on-surface", children: "Club Profile & Objectives" }), _jsxs("label", { className: "flex flex-col gap-1", children: [_jsx("span", { className: "font-body text-label-lg text-light-on-surface", children: "President Name" }), _jsx("input", { required: true, value: president, onChange: (e) => setPresident(e.target.value), className: "rounded border border-light-outline-variant px-gutter-sm py-1.5 font-body text-body-md" })] }), _jsxs("label", { className: "flex flex-col gap-1", children: [_jsx("span", { className: "font-body text-label-lg text-light-on-surface", children: "Club Motto" }), _jsx("input", { required: true, value: motto, onChange: (e) => setMotto(e.target.value), className: "rounded border border-light-outline-variant px-gutter-sm py-1.5 font-body text-body-md" })] }), _jsxs("label", { className: "flex flex-col gap-1", children: [_jsx("span", { className: "font-body text-label-lg text-light-on-surface", children: "Domain & Goal" }), _jsx("textarea", { rows: 2, required: true, value: goal, onChange: (e) => setGoal(e.target.value), className: "rounded border border-light-outline-variant px-gutter-sm py-1.5 font-body text-body-md" })] }), _jsxs("label", { className: "flex flex-col gap-1", children: [_jsx("span", { className: "font-body text-label-lg text-light-on-surface", children: "Core Objectives" }), _jsx("textarea", { rows: 2, required: true, value: objectives, onChange: (e) => setObjectives(e.target.value), className: "rounded border border-light-outline-variant px-gutter-sm py-1.5 font-body text-body-md" })] }), _jsxs("div", { className: "flex items-center justify-between", children: [profileSaved ? (_jsx("span", { className: "font-body text-label-sm text-success", children: "Club profile saved and reflected in Club Directory." })) : (_jsx("span", {})), _jsx("button", { type: "submit", className: "px-gutter-md py-gutter-xs rounded bg-light-primary text-light-on-primary font-body text-label-lg cursor-pointer", children: "Save Club Profile" })] })] }), _jsxs("article", { className: "bg-light-surface-container-lowest border border-light-outline-variant rounded p-gutter-lg flex flex-col gap-gutter-md", children: [_jsx("h2", { className: "font-headline text-title-lg text-light-on-surface", children: "Club Recruitment Drives" }), _jsxs("form", { onSubmit: handleSaveDrive, className: "p-gutter-md rounded bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-gutter-sm", children: [_jsx("input", { required: true, value: driveTitle, onChange: (e) => setDriveTitle(e.target.value), placeholder: "Drive Title (e.g. ACM Systems & ML Core)", className: "rounded border border-light-outline-variant bg-light-surface-container-lowest px-gutter-sm py-1.5 font-body text-body-md" }), _jsxs("div", { className: "grid grid-cols-2 gap-gutter-sm", children: [_jsxs("select", { value: driveStatus, onChange: (e) => setDriveStatus(e.target.value), className: "rounded border border-light-outline-variant bg-light-surface-container-lowest px-gutter-sm py-1.5 font-body text-body-md", children: [_jsx("option", { value: "Open", children: "Open" }), _jsx("option", { value: "Closing Soon", children: "Closing Soon" })] }), _jsx("input", { value: driveDeadline, onChange: (e) => setDriveDeadline(e.target.value), placeholder: "Deadline: 18 Dec 2026", className: "rounded border border-light-outline-variant bg-light-surface-container-lowest px-gutter-sm py-1.5 font-mono text-label-sm" })] }), _jsx("input", { value: driveElig, onChange: (e) => setDriveElig(e.target.value), placeholder: "Eligibility: 1st\u20133rd Year \u00B7 All Branches", className: "rounded border border-light-outline-variant bg-light-surface-container-lowest px-gutter-sm py-1.5 font-body text-body-md" }), _jsx("input", { value: driveHint, onChange: (e) => setDriveHint(e.target.value), placeholder: "Application Prompt Hint", className: "rounded border border-light-outline-variant bg-light-surface-container-lowest px-gutter-sm py-1.5 font-body text-body-md" }), _jsxs("div", { className: "flex justify-end gap-gutter-sm", children: [editingDrive && (_jsx("button", { type: "button", onClick: () => {
                                                    setEditingDrive(null);
                                                    setDriveTitle('');
                                                }, className: "px-gutter-sm py-1 rounded border border-light-outline-variant font-body text-label-sm cursor-pointer", children: "Cancel" })), _jsx("button", { type: "submit", className: "px-gutter-md py-1.5 rounded bg-light-primary text-light-on-primary font-body text-label-lg cursor-pointer", children: editingDrive ? 'Update Drive' : 'Post Recruitment Drive' })] })] }), _jsx("div", { className: "flex flex-col gap-gutter-sm", children: scopedDrives.map((d) => (_jsxs("div", { className: "p-gutter-sm rounded border border-light-outline-variant flex items-center justify-between gap-gutter-sm", children: [_jsxs("div", { children: [_jsx("p", { className: "font-body text-label-lg text-light-on-surface", children: d.title }), _jsxs("p", { className: "font-body text-label-sm text-light-on-surface-variant", children: [d.status, " \u00B7 ", d.deadline] })] }), _jsxs("div", { className: "flex items-center gap-gutter-xs shrink-0", children: [_jsx("button", { type: "button", onClick: () => {
                                                        setEditingDrive(d);
                                                        setDriveTitle(d.title);
                                                        setDriveStatus(d.status);
                                                        setDriveElig(d.eligibility);
                                                        setDriveDeadline(d.deadline);
                                                        setDriveHint(d.promptHint);
                                                    }, className: "px-gutter-sm py-0.5 rounded border border-light-outline-variant text-light-primary font-body text-label-sm cursor-pointer", children: "Edit" }), _jsx("button", { type: "button", onClick: () => deleteRecruitmentDrive(d.id), className: "px-gutter-sm py-0.5 rounded bg-light-error-container text-light-on-error-container font-body text-label-sm cursor-pointer", children: "Delete" })] })] }, d.id))) })] })] }))] }));
}
