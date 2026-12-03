import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import React, { useMemo, useState } from 'react';
import { usePortal } from '../context/PortalContext';
export function CompanyDirectoryPage() {
    const { companies, canManagePlacement, addCompany, updateCompany, deleteCompany } = usePortal();
    const [search, setSearch] = useState('');
    const [selectedCompanyId, setSelectedCompanyId] = useState(null);
    const [editingCompany, setEditingCompany] = useState(null);
    const [showAddModal, setShowAddModal] = useState(false);
    // Form states for add/edit modal
    const [formName, setFormName] = useState('');
    const [formRole, setFormRole] = useState('');
    const [formPkg, setFormPkg] = useState('');
    const [formCgpa, setFormCgpa] = useState('7.0');
    const [formHires, setFormHires] = useState('~10 Students');
    const [formRounds, setFormRounds] = useState('');
    const [formTopics, setFormTopics] = useState('');
    const [formAssessment, setFormAssessment] = useState('');
    const [formShowDashboard, setFormShowDashboard] = useState(false);
    const selectedCompany = useMemo(() => companies.find((c) => c.id === selectedCompanyId) ?? null, [companies, selectedCompanyId]);
    const filteredCompanies = useMemo(() => {
        const q = search.trim().toLowerCase();
        return companies.filter((c) => !q ||
            c.name.toLowerCase().includes(q) ||
            c.role.toLowerCase().includes(q) ||
            c.topics.some((t) => t.toLowerCase().includes(q)));
    }, [companies, search]);
    const openAddForm = () => {
        setEditingCompany(null);
        setFormName('');
        setFormRole('');
        setFormPkg('');
        setFormCgpa('7.0');
        setFormHires('~10 Students');
        setFormRounds('Round 1: Online Assessment\nRound 2: Technical Interview\nRound 3: HR & Fit');
        setFormTopics('DSA, SQL, System Design');
        setFormAssessment('Drive Upcoming · Min CGPA 7.0');
        setFormShowDashboard(true);
        setShowAddModal(true);
    };
    const openEditForm = (comp) => {
        setEditingCompany(comp);
        setFormName(comp.name);
        setFormRole(comp.role);
        setFormPkg(comp.pkg);
        setFormCgpa(comp.cgpa);
        setFormHires(comp.hiresDetail);
        setFormRounds(comp.rounds.join('\n'));
        setFormTopics(comp.topics.join(', '));
        setFormAssessment(comp.assessmentDate ?? '');
        setFormShowDashboard(Boolean(comp.showOnDashboard));
        setSelectedCompanyId(null);
        setShowAddModal(true);
    };
    const handleSaveCompany = (e) => {
        e.preventDefault();
        const rounds = formRounds
            .split('\n')
            .map((s) => s.trim())
            .filter(Boolean);
        const topics = formTopics
            .split(',')
            .map((s) => s.trim())
            .filter(Boolean);
        const logo = formName
            .trim()
            .split(/\s+/)
            .map((w) => w[0])
            .join('')
            .slice(0, 2)
            .toUpperCase() || 'CO';
        if (editingCompany) {
            updateCompany(editingCompany.id, {
                name: formName.trim(),
                role: formRole.trim(),
                pkg: formPkg.trim(),
                cgpa: formCgpa.trim(),
                hiresDetail: formHires.trim(),
                hiresSummary: `${formHires.replace('Students', 'Hires / Year')} · ${rounds.length} Rounds`,
                rounds,
                topics,
                assessmentDate: formAssessment.trim(),
                showOnDashboard: formShowDashboard,
                branchSummary: `${formRole.trim()} · Eligible Branches`,
            });
        }
        else {
            addCompany({
                logo,
                logoBgClass: 'bg-light-primary text-light-on-primary',
                name: formName.trim(),
                role: formRole.trim(),
                pkg: formPkg.trim(),
                hiresSummary: `${formHires.replace('Students', 'Hires / Year')} · ${rounds.length} Rounds`,
                hiresDetail: formHires.trim(),
                cgpa: formCgpa.trim(),
                rounds,
                topics,
                assessmentDate: formAssessment.trim() || `Min CGPA ${formCgpa.trim()}`,
                showOnDashboard: formShowDashboard,
                dashboardBadge: 'Eligible',
                dashboardBadgeStyle: 'success',
                dashboardCta: 'Register Now',
                branchSummary: `${formRole.trim()} · Eligible Branches`,
            });
        }
        setShowAddModal(false);
        setEditingCompany(null);
    };
    return (_jsxs(_Fragment, { children: [_jsxs("section", { className: "flex flex-col md:flex-row md:items-end justify-between gap-gutter-md", children: [_jsxs("div", { children: [_jsx("h1", { className: "font-headline text-headline-lg text-light-on-surface", children: "Visiting Company Directory" }), _jsx("p", { className: "font-body text-body-md text-light-on-surface-variant", children: "Click any recruiter card to inspect hiring rounds, core topics asked, CTC package, role, and annual intake." })] }), _jsxs("div", { className: "flex flex-wrap items-center gap-gutter-sm", children: [_jsxs("div", { className: "relative flex items-center", children: [_jsx("span", { className: "material-symbols-outlined text-[18px] text-light-on-surface-variant absolute left-3 pointer-events-none", "aria-hidden": "true", children: "search" }), _jsx("input", { type: "search", value: search, onChange: (e) => setSearch(e.target.value), placeholder: "Search company or role...", className: "rounded border border-light-outline-variant bg-light-surface-container-lowest pl-9 pr-gutter-md py-1.5 font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none" })] }), canManagePlacement && (_jsxs("button", { type: "button", onClick: openAddForm, className: "inline-flex items-center gap-gutter-xs px-gutter-md py-1.5 rounded bg-light-primary text-light-on-primary font-body text-label-lg hover:opacity-95 cursor-pointer", children: [_jsx("span", { className: "material-symbols-outlined text-[18px]", children: "add" }), _jsx("span", { children: "Add Company" })] }))] })] }), filteredCompanies.length === 0 ? (_jsxs("section", { className: "bg-light-surface-container-lowest border border-light-outline-variant rounded p-gutter-xl text-center flex flex-col items-center gap-gutter-sm", children: [_jsx("span", { className: "material-symbols-outlined text-[32px] text-light-outline", children: "search_off" }), _jsx("p", { className: "font-headline text-title-lg text-light-on-surface", children: "No matching companies found" }), _jsx("button", { type: "button", onClick: () => setSearch(''), className: "px-gutter-md py-gutter-xs rounded bg-light-primary text-light-on-primary font-body text-label-lg cursor-pointer", children: "Show All Companies" })] })) : (_jsx("section", { className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch", children: filteredCompanies.map((comp) => (_jsxs("button", { type: "button", onClick: () => setSelectedCompanyId(comp.id), className: "text-left bg-light-surface-container-lowest border border-light-outline-variant rounded p-gutter-lg hover:border-light-primary flex flex-col justify-between gap-gutter-md h-full transition-colors cursor-pointer", children: [_jsxs("div", { className: "flex items-start justify-between gap-gutter-sm w-full", children: [_jsxs("div", { className: "flex items-center gap-gutter-sm", children: [_jsx("div", { className: `w-11 h-11 rounded ${comp.logoBgClass} flex items-center justify-center font-headline text-title-md shrink-0`, children: comp.logo }), _jsxs("div", { children: [_jsx("h2", { className: "font-headline text-title-lg text-light-on-surface", children: comp.name }), _jsx("p", { className: "font-body text-body-md text-light-on-surface-variant", children: comp.role })] })] }), _jsx("span", { className: "font-mono text-mono-md text-light-primary tabular-nums shrink-0", children: comp.pkg })] }), _jsxs("div", { className: "flex items-center justify-between pt-gutter-sm border-t border-light-outline-variant/60 w-full", children: [_jsx("span", { className: "font-body text-label-sm text-light-on-surface-variant", children: comp.hiresSummary }), _jsx("span", { className: "font-body text-label-lg text-light-primary whitespace-nowrap", children: "View Details \u2192" })] })] }, comp.id))) })), selectedCompany && (_jsx("div", { className: "fixed inset-0 z-50 bg-light-on-surface/50 flex items-center justify-center p-gutter-lg", onClick: (e) => {
                    if (e.target === e.currentTarget)
                        setSelectedCompanyId(null);
                }, children: _jsxs("div", { className: "bg-light-surface-container-lowest border border-light-outline-variant rounded-lg max-w-3xl w-full max-h-[90vh] overflow-y-auto flex flex-col", children: [_jsxs("div", { className: "p-gutter-lg border-b border-light-outline-variant flex items-center justify-between sticky top-0 bg-light-surface-container-lowest gap-gutter-md", children: [_jsxs("div", { children: [_jsx("h2", { className: "font-headline text-headline-md text-light-on-surface", children: selectedCompany.name }), _jsx("p", { className: "font-body text-body-md text-light-on-surface-variant", children: selectedCompany.role })] }), _jsxs("div", { className: "flex items-center gap-gutter-sm shrink-0", children: [canManagePlacement && (_jsxs(_Fragment, { children: [_jsx("button", { type: "button", onClick: () => openEditForm(selectedCompany), className: "px-gutter-sm py-1 rounded border border-light-outline-variant text-light-primary font-body text-label-lg hover:bg-light-surface-container-low cursor-pointer", children: "Edit Info" }), _jsx("button", { type: "button", onClick: () => {
                                                        deleteCompany(selectedCompany.id);
                                                        setSelectedCompanyId(null);
                                                    }, className: "px-gutter-sm py-1 rounded bg-light-error-container text-light-on-error-container font-body text-label-lg hover:opacity-90 cursor-pointer", children: "Remove" })] })), _jsx("button", { type: "button", "aria-label": "Close company details", onClick: () => setSelectedCompanyId(null), className: "w-9 h-9 rounded flex items-center justify-center hover:bg-light-surface-container cursor-pointer", children: _jsx("span", { className: "material-symbols-outlined text-[20px]", children: "close" }) })] })] }), _jsxs("div", { className: "p-gutter-lg flex flex-col gap-gutter-lg", children: [_jsxs("div", { className: "grid grid-cols-3 gap-gutter-md", children: [_jsxs("div", { className: "p-gutter-md rounded bg-light-surface-container-low", children: [_jsx("p", { className: "font-body text-label-sm text-light-on-surface-variant", children: "Package Offered" }), _jsx("p", { className: "font-mono text-title-lg text-light-primary tabular-nums", children: selectedCompany.pkg })] }), _jsxs("div", { className: "p-gutter-md rounded bg-light-surface-container-low", children: [_jsx("p", { className: "font-body text-label-sm text-light-on-surface-variant", children: "Annual Intake" }), _jsx("p", { className: "font-mono text-title-lg text-light-on-surface tabular-nums", children: selectedCompany.hiresDetail })] }), _jsxs("div", { className: "p-gutter-md rounded bg-light-surface-container-low", children: [_jsx("p", { className: "font-body text-label-sm text-light-on-surface-variant", children: "Min CGPA" }), _jsx("p", { className: "font-mono text-title-lg text-light-on-surface tabular-nums", children: selectedCompany.cgpa })] })] }), _jsxs("div", { children: [_jsx("h3", { className: "font-headline text-title-lg text-light-on-surface mb-gutter-sm", children: "Selection Rounds" }), _jsx("ol", { className: "flex flex-col gap-gutter-sm", children: selectedCompany.rounds.map((r) => (_jsx("li", { className: "p-gutter-sm rounded bg-light-surface-container-low font-body text-body-md text-light-on-surface", children: r }, r))) })] }), _jsxs("div", { children: [_jsx("h3", { className: "font-headline text-title-lg text-light-on-surface mb-gutter-sm", children: "Frequently Asked Topics" }), _jsx("div", { className: "flex flex-wrap gap-gutter-sm", children: selectedCompany.topics.map((t) => (_jsx("span", { className: "px-gutter-sm py-1 rounded-full bg-light-primary-container text-light-on-primary-container font-body text-label-sm", children: t }, t))) })] })] })] }) })), showAddModal && (_jsx("div", { className: "fixed inset-0 z-50 bg-light-on-surface/50 flex items-center justify-center p-gutter-lg", onClick: (e) => {
                    if (e.target === e.currentTarget)
                        setShowAddModal(false);
                }, children: _jsxs("div", { className: "bg-light-surface-container-lowest border border-light-outline-variant rounded-lg max-w-xl w-full max-h-[90vh] overflow-y-auto flex flex-col", children: [_jsxs("div", { className: "p-gutter-lg border-b border-light-outline-variant flex items-center justify-between", children: [_jsx("h2", { className: "font-headline text-headline-md text-light-on-surface", children: editingCompany ? `Edit ${editingCompany.name}` : 'Add Visiting Company' }), _jsx("button", { type: "button", onClick: () => setShowAddModal(false), className: "w-9 h-9 rounded flex items-center justify-center hover:bg-light-surface-container cursor-pointer", children: _jsx("span", { className: "material-symbols-outlined text-[20px]", children: "close" }) })] }), _jsxs("form", { onSubmit: handleSaveCompany, className: "p-gutter-lg flex flex-col gap-gutter-md", children: [_jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-gutter-md", children: [_jsxs("label", { className: "flex flex-col gap-1", children: [_jsx("span", { className: "font-body text-label-lg text-light-on-surface", children: "Company Name" }), _jsx("input", { required: true, value: formName, onChange: (e) => setFormName(e.target.value), placeholder: "e.g. Stripe", className: "rounded border border-light-outline-variant px-gutter-sm py-1.5 font-body text-body-md" })] }), _jsxs("label", { className: "flex flex-col gap-1", children: [_jsx("span", { className: "font-body text-label-lg text-light-on-surface", children: "Role Title" }), _jsx("input", { required: true, value: formRole, onChange: (e) => setFormRole(e.target.value), placeholder: "e.g. Software Engineer", className: "rounded border border-light-outline-variant px-gutter-sm py-1.5 font-body text-body-md" })] }), _jsxs("label", { className: "flex flex-col gap-1", children: [_jsx("span", { className: "font-body text-label-lg text-light-on-surface", children: "CTC Package" }), _jsx("input", { required: true, value: formPkg, onChange: (e) => setFormPkg(e.target.value), placeholder: "e.g. 48 LPA", className: "rounded border border-light-outline-variant px-gutter-sm py-1.5 font-mono text-mono-md" })] }), _jsxs("label", { className: "flex flex-col gap-1", children: [_jsx("span", { className: "font-body text-label-lg text-light-on-surface", children: "Min CGPA" }), _jsx("input", { required: true, value: formCgpa, onChange: (e) => setFormCgpa(e.target.value), placeholder: "7.0", className: "rounded border border-light-outline-variant px-gutter-sm py-1.5 font-mono text-mono-md" })] })] }), _jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-gutter-md", children: [_jsxs("label", { className: "flex flex-col gap-1", children: [_jsx("span", { className: "font-body text-label-lg text-light-on-surface", children: "Annual Intake" }), _jsx("input", { value: formHires, onChange: (e) => setFormHires(e.target.value), placeholder: "~10 Students", className: "rounded border border-light-outline-variant px-gutter-sm py-1.5 font-body text-body-md" })] }), _jsxs("label", { className: "flex flex-col gap-1", children: [_jsx("span", { className: "font-body text-label-lg text-light-on-surface", children: "Assessment Schedule Note" }), _jsx("input", { value: formAssessment, onChange: (e) => setFormAssessment(e.target.value), placeholder: "Assessment on 18 Dec \u00B7 Min CGPA 7.0", className: "rounded border border-light-outline-variant px-gutter-sm py-1.5 font-body text-body-md" })] })] }), _jsxs("label", { className: "flex flex-col gap-1", children: [_jsx("span", { className: "font-body text-label-lg text-light-on-surface", children: "Selection Rounds (one per line)" }), _jsx("textarea", { rows: 3, value: formRounds, onChange: (e) => setFormRounds(e.target.value), className: "rounded border border-light-outline-variant px-gutter-sm py-1.5 font-body text-body-md" })] }), _jsxs("label", { className: "flex flex-col gap-1", children: [_jsx("span", { className: "font-body text-label-lg text-light-on-surface", children: "Topics (comma-separated)" }), _jsx("input", { value: formTopics, onChange: (e) => setFormTopics(e.target.value), className: "rounded border border-light-outline-variant px-gutter-sm py-1.5 font-body text-body-md" })] }), _jsxs("label", { className: "inline-flex items-center gap-gutter-sm cursor-pointer", children: [_jsx("input", { type: "checkbox", checked: formShowDashboard, onChange: (e) => setFormShowDashboard(e.target.checked) }), _jsx("span", { className: "font-body text-body-md text-light-on-surface", children: "Feature this company drive on Dashboard" })] }), _jsxs("div", { className: "flex justify-end gap-gutter-sm pt-gutter-xs", children: [_jsx("button", { type: "button", onClick: () => setShowAddModal(false), className: "px-gutter-md py-gutter-xs rounded border border-light-outline-variant text-light-on-surface font-body text-label-lg cursor-pointer", children: "Cancel" }), _jsx("button", { type: "submit", className: "px-gutter-md py-gutter-xs rounded bg-light-primary text-light-on-primary font-body text-label-lg cursor-pointer", children: editingCompany ? 'Save Changes' : 'Add Company' })] })] })] }) }))] }));
}
