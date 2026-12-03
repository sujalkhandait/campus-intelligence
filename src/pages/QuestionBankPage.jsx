import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import React, { useMemo, useState } from 'react';
import { usePortal } from '../context/PortalContext';
const CATEGORY_CARDS = [
    {
        cat: 'Alumni Feedback',
        icon: 'forum',
        iconColor: 'text-light-primary',
        title: 'Alumni Feedback',
        subtitle: 'Real interview experiences & round tips',
    },
    {
        cat: 'Aptitude',
        icon: 'calculate',
        iconColor: 'text-light-secondary',
        title: 'Aptitude Questions',
        subtitle: 'Quant, probability & logical reasoning',
    },
    {
        cat: 'Coding',
        icon: 'code',
        iconColor: 'text-light-primary',
        title: 'Coding & DSA',
        subtitle: 'OA & live whiteboard problems',
    },
    {
        cat: 'SQL',
        icon: 'database',
        iconColor: 'text-accent',
        title: 'SQL & DBMS',
        subtitle: 'Joins, window functions & indexing',
    },
];
export function QuestionBankPage() {
    const { questions, isVerifiedAlumni, isAdmin, activeUserDisplay, addQuestionItem, updateQuestionItem, deleteQuestionItem, } = usePortal();
    const [companyFilter, setCompanyFilter] = useState('all');
    const [diffFilter, setDiffFilter] = useState('all');
    const [yearFilter, setYearFilter] = useState('all');
    const [activeCat, setActiveCat] = useState('all');
    const [expandedId, setExpandedId] = useState(null);
    const [modalOpen, setModalOpen] = useState(false);
    const [editingItem, setEditingItem] = useState(null);
    const [cat, setCat] = useState('Alumni Feedback');
    const [title, setTitle] = useState('');
    const [company, setCompany] = useState('Atlassian');
    const [diff, setDiff] = useState('Medium');
    const [year, setYear] = useState('2026');
    const [topic, setTopic] = useState('');
    const [hint, setHint] = useState('');
    const availableCompanies = useMemo(() => Array.from(new Set(questions.map((q) => q.company))).sort(), [questions]);
    const availableYears = useMemo(() => Array.from(new Set(questions.map((q) => q.year))).sort((a, b) => b - a), [questions]);
    const filteredQuestions = useMemo(() => {
        return questions.filter((item) => (activeCat === 'all' || item.cat === activeCat) &&
            (companyFilter === 'all' || item.company === companyFilter) &&
            (diffFilter === 'all' || item.diff === diffFilter) &&
            (yearFilter === 'all' || String(item.year) === yearFilter));
    }, [questions, activeCat, companyFilter, diffFilter, yearFilter]);
    const openAddModal = () => {
        setEditingItem(null);
        setCat('Alumni Feedback');
        setTitle('');
        setCompany('Atlassian');
        setDiff('Medium');
        setYear('2026');
        setTopic('');
        setHint('');
        setModalOpen(true);
    };
    const openEditModal = (item) => {
        setEditingItem(item);
        setCat(item.cat);
        setTitle(item.title);
        setCompany(item.company);
        setDiff(item.diff);
        setYear(String(item.year));
        setTopic(item.topic);
        setHint(item.hint);
        setModalOpen(true);
    };
    const handleSave = (e) => {
        e.preventDefault();
        if (!isVerifiedAlumni)
            return;
        const payload = {
            cat,
            title: title.trim(),
            company: company.trim(),
            diff,
            year: Number(year) || 2026,
            topic: topic.trim(),
            hint: hint.trim(),
        };
        if (editingItem) {
            updateQuestionItem(editingItem.id, payload);
        }
        else {
            addQuestionItem(payload);
        }
        setModalOpen(false);
        setEditingItem(null);
    };
    return (_jsxs(_Fragment, { children: [_jsxs("section", { className: "flex flex-col md:flex-row md:items-end justify-between gap-gutter-md", children: [_jsxs("div", { children: [_jsx("h1", { className: "font-headline text-headline-lg text-light-on-surface", children: "Placement Question Bank" }), _jsx("p", { className: "font-body text-body-md text-light-on-surface-variant", children: "Browse alumni interview feedback, aptitude, coding, and SQL questions sorted by company, difficulty, or year." })] }), _jsxs("div", { className: "flex flex-wrap items-center gap-gutter-sm", children: [_jsxs("select", { "aria-label": "Filter by company", value: companyFilter, onChange: (e) => setCompanyFilter(e.target.value), className: "rounded border border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-1.5 font-body text-body-md", children: [_jsx("option", { value: "all", children: "All Companies" }), availableCompanies.map((c) => (_jsx("option", { value: c, children: c }, c)))] }), _jsxs("select", { "aria-label": "Filter by difficulty", value: diffFilter, onChange: (e) => setDiffFilter(e.target.value), className: "rounded border border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-1.5 font-body text-body-md", children: [_jsx("option", { value: "all", children: "All Difficulties" }), _jsx("option", { value: "Easy", children: "Easy" }), _jsx("option", { value: "Medium", children: "Medium" }), _jsx("option", { value: "Hard", children: "Hard" })] }), _jsxs("select", { "aria-label": "Filter by year", value: yearFilter, onChange: (e) => setYearFilter(e.target.value), className: "rounded border border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-1.5 font-body text-body-md", children: [_jsx("option", { value: "all", children: "All Years" }), availableYears.map((y) => (_jsx("option", { value: String(y), children: y }, y)))] }), isVerifiedAlumni && (_jsxs("button", { type: "button", onClick: openAddModal, className: "inline-flex items-center gap-gutter-xs px-gutter-md py-1.5 rounded bg-light-primary text-light-on-primary font-body text-label-lg hover:opacity-95 cursor-pointer", children: [_jsx("span", { className: "material-symbols-outlined text-[18px]", children: "add" }), _jsx("span", { children: "Add Question / Feedback" })] }))] })] }), !isVerifiedAlumni && (_jsxs("section", { className: "p-gutter-md rounded bg-light-surface-container-low border border-light-outline-variant flex items-center justify-between gap-gutter-md", children: [_jsxs("div", { className: "flex items-center gap-gutter-sm", children: [_jsx("span", { className: "material-symbols-outlined text-[20px] text-light-primary shrink-0", children: "verified_user" }), _jsxs("p", { className: "font-body text-body-md text-light-on-surface-variant", children: ["Students have read-only access here. Adding or updating placement questions, interview rounds, and feedback unlocks once your account graduates to", ' ', _jsx("span", { className: "text-light-on-surface font-medium", children: "Alumni" }), " status."] })] }), _jsx("span", { className: "px-gutter-sm py-0.5 rounded-full bg-light-surface-container text-light-on-surface-variant font-mono text-label-sm shrink-0", children: "Read-Only" })] })), _jsx("section", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md items-stretch", children: CATEGORY_CARDS.map((card) => {
                    const isSelected = activeCat === card.cat;
                    const count = questions.filter((q) => q.cat === card.cat).length;
                    return (_jsxs("button", { type: "button", onClick: () => setActiveCat((prev) => (prev === card.cat ? 'all' : card.cat)), className: `text-left bg-light-surface-container-lowest border rounded p-gutter-md flex flex-col justify-between gap-gutter-sm h-full transition-colors cursor-pointer ${isSelected
                            ? 'border-light-primary ring-1 ring-light-primary'
                            : 'border-light-outline-variant hover:border-light-primary'}`, children: [_jsxs("div", { className: "flex items-center justify-between w-full", children: [_jsx("span", { className: `material-symbols-outlined text-[22px] ${card.iconColor}`, children: card.icon }), _jsxs("span", { className: "font-mono text-label-sm text-light-on-surface-variant tabular-nums", children: [count, " ", card.cat === 'Alumni Feedback' ? 'Notes' : 'Qs'] })] }), _jsxs("div", { children: [_jsx("h2", { className: "font-headline text-title-md text-light-on-surface", children: card.title }), _jsx("p", { className: "font-body text-label-sm text-light-on-surface-variant", children: card.subtitle })] })] }, card.cat));
                }) }), _jsx("section", { className: "flex flex-col gap-gutter-sm", children: filteredQuestions.length === 0 ? (_jsxs("div", { className: "bg-light-surface-container-lowest border border-light-outline-variant rounded p-gutter-xl text-center flex flex-col items-center gap-gutter-sm", children: [_jsx("p", { className: "font-headline text-title-md text-light-on-surface", children: "No questions match these filters" }), _jsx("button", { type: "button", onClick: () => {
                                setActiveCat('all');
                                setCompanyFilter('all');
                                setDiffFilter('all');
                                setYearFilter('all');
                            }, className: "px-gutter-md py-gutter-xs rounded bg-light-primary text-light-on-primary font-body text-label-lg cursor-pointer", children: "Reset All Filters" })] })) : (filteredQuestions.map((item) => {
                    const isExpanded = expandedId === item.id;
                    const diffBadge = item.diff === 'Hard'
                        ? 'bg-light-error-container text-light-on-error-container'
                        : item.diff === 'Medium'
                            ? 'bg-warning-container text-on-warning-container'
                            : 'bg-success-container text-on-success-container';
                    const canDeleteThis = isAdmin ||
                        (isVerifiedAlumni &&
                            item.authorId?.toLowerCase() === activeUserDisplay.credentialId.toLowerCase());
                    return (_jsxs("article", { className: "bg-light-surface-container-lowest border border-light-outline-variant rounded overflow-hidden", children: [_jsxs("button", { type: "button", onClick: () => setExpandedId(isExpanded ? null : item.id), className: "w-full p-gutter-md flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md text-left hover:bg-light-surface-container-low/50 transition-colors cursor-pointer", children: [_jsxs("div", { children: [_jsxs("div", { className: "flex items-center gap-gutter-sm mb-1", children: [_jsx("span", { className: "px-gutter-sm py-0.5 rounded-full bg-light-primary-container text-light-on-primary-container font-body text-label-sm", children: item.cat }), _jsx("span", { className: "font-body text-label-sm text-light-on-surface-variant", children: item.topic })] }), _jsx("h3", { className: "font-body text-title-md text-light-on-surface", children: item.title })] }), _jsxs("div", { className: "flex items-center gap-gutter-sm shrink-0", children: [_jsx("span", { className: "font-body text-label-lg text-light-on-surface", children: item.company }), _jsx("span", { className: `px-gutter-sm py-0.5 rounded-full font-body text-label-sm ${diffBadge}`, children: item.diff }), _jsx("span", { className: "font-mono text-label-sm text-light-on-surface-variant tabular-nums", children: item.year }), _jsx("span", { className: "material-symbols-outlined text-[18px] text-light-on-surface-variant", children: isExpanded ? 'expand_less' : 'expand_more' })] })] }), isExpanded && (_jsxs("div", { className: "px-gutter-md pb-gutter-md pt-gutter-sm border-t border-light-outline-variant/60 bg-light-surface-container-low flex flex-col gap-gutter-sm", children: [_jsxs("div", { className: "flex items-center justify-between gap-gutter-sm", children: [_jsxs("p", { className: "font-body text-label-sm text-light-primary", children: ["Approach & Interviewer Hint", item.authorName ? ` · Contributed by ${item.authorName}` : ''] }), isVerifiedAlumni && (_jsxs("div", { className: "flex items-center gap-gutter-xs shrink-0", children: [_jsx("button", { type: "button", onClick: () => openEditModal(item), className: "px-gutter-sm py-0.5 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-primary font-body text-label-sm hover:bg-light-surface-container cursor-pointer", children: "Edit / Update" }), canDeleteThis && (_jsx("button", { type: "button", onClick: () => deleteQuestionItem(item.id), className: "px-gutter-sm py-0.5 rounded bg-light-error-container text-light-on-error-container font-body text-label-sm hover:opacity-90 cursor-pointer", children: "Delete" }))] }))] }), _jsx("p", { className: "font-body text-body-md text-light-on-surface-variant", children: item.hint })] }))] }, item.id));
                })) }), modalOpen && isVerifiedAlumni && (_jsx("div", { className: "fixed inset-0 z-50 bg-light-on-surface/50 flex items-center justify-center p-gutter-lg", onClick: (e) => {
                    if (e.target === e.currentTarget)
                        setModalOpen(false);
                }, children: _jsxs("div", { className: "bg-light-surface-container-lowest border border-light-outline-variant rounded-lg max-w-xl w-full overflow-hidden flex flex-col", children: [_jsxs("div", { className: "p-gutter-lg border-b border-light-outline-variant flex items-center justify-between", children: [_jsxs("div", { children: [_jsx("h2", { className: "font-headline text-headline-md text-light-on-surface", children: editingItem ? 'Update Question / Feedback' : 'Add Placement Question or Feedback' }), _jsxs("p", { className: "font-body text-label-sm text-light-on-surface-variant", children: ["Posting as ", activeUserDisplay.name, " (", activeUserDisplay.credentialId, ")"] })] }), _jsx("button", { type: "button", onClick: () => setModalOpen(false), className: "w-9 h-9 rounded flex items-center justify-center hover:bg-light-surface-container cursor-pointer", children: _jsx("span", { className: "material-symbols-outlined text-[20px]", children: "close" }) })] }), _jsxs("form", { onSubmit: handleSave, className: "p-gutter-lg flex flex-col gap-gutter-md", children: [_jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-gutter-md", children: [_jsxs("label", { className: "flex flex-col gap-1", children: [_jsx("span", { className: "font-body text-label-lg text-light-on-surface", children: "Category" }), _jsxs("select", { value: cat, onChange: (e) => setCat(e.target.value), className: "rounded border border-light-outline-variant px-gutter-sm py-1.5 font-body text-body-md", children: [_jsx("option", { value: "Alumni Feedback", children: "Alumni Feedback" }), _jsx("option", { value: "Coding", children: "Coding" }), _jsx("option", { value: "SQL", children: "SQL" }), _jsx("option", { value: "Aptitude", children: "Aptitude" })] })] }), _jsxs("label", { className: "flex flex-col gap-1", children: [_jsx("span", { className: "font-body text-label-lg text-light-on-surface", children: "Company" }), _jsx("input", { required: true, value: company, onChange: (e) => setCompany(e.target.value), placeholder: "e.g. Atlassian", className: "rounded border border-light-outline-variant px-gutter-sm py-1.5 font-body text-body-md" })] }), _jsxs("label", { className: "flex flex-col gap-1", children: [_jsx("span", { className: "font-body text-label-lg text-light-on-surface", children: "Difficulty" }), _jsxs("select", { value: diff, onChange: (e) => setDiff(e.target.value), className: "rounded border border-light-outline-variant px-gutter-sm py-1.5 font-body text-body-md", children: [_jsx("option", { value: "Easy", children: "Easy" }), _jsx("option", { value: "Medium", children: "Medium" }), _jsx("option", { value: "Hard", children: "Hard" })] })] }), _jsxs("label", { className: "flex flex-col gap-1", children: [_jsx("span", { className: "font-body text-label-lg text-light-on-surface", children: "Year" }), _jsx("input", { type: "number", required: true, value: year, onChange: (e) => setYear(e.target.value), className: "rounded border border-light-outline-variant px-gutter-sm py-1.5 font-mono text-mono-md" })] })] }), _jsxs("label", { className: "flex flex-col gap-1", children: [_jsx("span", { className: "font-body text-label-lg text-light-on-surface", children: "Topic / Round" }), _jsx("input", { required: true, value: topic, onChange: (e) => setTopic(e.target.value), placeholder: "e.g. Low-Level Design / Round 2", className: "rounded border border-light-outline-variant px-gutter-sm py-1.5 font-body text-body-md" })] }), _jsxs("label", { className: "flex flex-col gap-1", children: [_jsx("span", { className: "font-body text-label-lg text-light-on-surface", children: "Question or Feedback Title" }), _jsx("input", { required: true, value: title, onChange: (e) => setTitle(e.target.value), placeholder: "Enter concise question or interview takeaway...", className: "rounded border border-light-outline-variant px-gutter-sm py-1.5 font-body text-body-md" })] }), _jsxs("label", { className: "flex flex-col gap-1", children: [_jsx("span", { className: "font-body text-label-lg text-light-on-surface", children: "Approach, Solution Notes & Tips" }), _jsx("textarea", { rows: 3, required: true, value: hint, onChange: (e) => setHint(e.target.value), placeholder: "Share solution strategy, interviewer expectations, or feedback...", className: "rounded border border-light-outline-variant px-gutter-sm py-1.5 font-body text-body-md" })] }), _jsxs("div", { className: "flex justify-end gap-gutter-sm pt-gutter-xs", children: [_jsx("button", { type: "button", onClick: () => setModalOpen(false), className: "px-gutter-md py-gutter-xs rounded border border-light-outline-variant text-light-on-surface font-body text-label-lg cursor-pointer", children: "Cancel" }), _jsx("button", { type: "submit", className: "px-gutter-md py-gutter-xs rounded bg-light-primary text-light-on-primary font-body text-label-lg cursor-pointer", children: editingItem ? 'Save Update' : 'Publish Entry' })] })] })] }) }))] }));
}
