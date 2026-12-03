import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import React, { useMemo, useState } from 'react';
import { SafeImage } from '../components/SafeImage';
import { usePortal } from '../context/PortalContext';
import { AVATAR_1 } from '../data/campusData';
export function PastDataPage() {
    const { placedRecords, canManagePlacement, addPlacedRecord, updatePlacedRecord, deletePlacedRecord, } = usePortal();
    const [filterYear, setFilterYear] = useState('all');
    const [sortBy, setSortBy] = useState('pkg-desc');
    const [modalOpen, setModalOpen] = useState(false);
    const [editingRecord, setEditingRecord] = useState(null);
    const [name, setName] = useState('');
    const [branch, setBranch] = useState('CSE');
    const [company, setCompany] = useState('');
    const [year, setYear] = useState('2026');
    const [pkg, setPkg] = useState('');
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');
    const availableYears = useMemo(() => Array.from(new Set(placedRecords.map((r) => r.year))).sort((a, b) => b - a), [placedRecords]);
    const sortedRecords = useMemo(() => {
        const filtered = placedRecords.filter((r) => filterYear === 'all' || String(r.year) === filterYear);
        return [...filtered].sort((a, b) => {
            if (sortBy === 'pkg-desc')
                return b.pkg - a.pkg;
            if (sortBy === 'pkg-asc')
                return a.pkg - b.pkg;
            if (sortBy === 'year-desc')
                return b.year - a.year;
            return a.company.localeCompare(b.company);
        });
    }, [placedRecords, filterYear, sortBy]);
    const openAddModal = () => {
        setEditingRecord(null);
        setName('');
        setBranch('CSE');
        setCompany('');
        setYear('2026');
        setPkg('');
        setEmail('');
        setPhone('');
        setModalOpen(true);
    };
    const openEditModal = (rec) => {
        setEditingRecord(rec);
        setName(rec.name);
        setBranch(rec.branch);
        setCompany(rec.company);
        setYear(String(rec.year));
        setPkg(String(rec.pkg));
        setEmail(rec.email);
        setPhone(rec.phone);
        setModalOpen(true);
    };
    const handleSaveRecord = (e) => {
        e.preventDefault();
        const numericYear = Number(year) || 2026;
        const numericPkg = Number(pkg) || 12;
        if (editingRecord) {
            updatePlacedRecord(editingRecord.id, {
                name: name.trim(),
                branch: branch.trim(),
                company: company.trim(),
                year: numericYear,
                pkg: numericPkg,
                email: email.trim(),
                phone: phone.trim(),
            });
        }
        else {
            addPlacedRecord({
                name: name.trim(),
                branch: branch.trim(),
                company: company.trim(),
                year: numericYear,
                pkg: numericPkg,
                email: email.trim(),
                phone: phone.trim(),
                img: AVATAR_1,
            });
        }
        setModalOpen(false);
        setEditingRecord(null);
    };
    return (_jsxs(_Fragment, { children: [_jsxs("section", { className: "flex flex-col md:flex-row md:items-end justify-between gap-gutter-md", children: [_jsxs("div", { children: [_jsx("h1", { className: "font-headline text-headline-lg text-light-on-surface", children: "Placed Students Archive" }), _jsx("p", { className: "font-body text-body-md text-light-on-surface-variant", children: "Verified placement records with graduation year, offered package, and alumni contact details." })] }), _jsxs("div", { className: "flex flex-wrap items-center gap-gutter-sm", children: [_jsxs("select", { "aria-label": "Filter by year", value: filterYear, onChange: (e) => setFilterYear(e.target.value), className: "rounded border border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-1.5 font-body text-body-md text-light-on-surface", children: [_jsx("option", { value: "all", children: "All Years" }), availableYears.map((y) => (_jsx("option", { value: String(y), children: y }, y)))] }), _jsxs("select", { "aria-label": "Sort records", value: sortBy, onChange: (e) => setSortBy(e.target.value), className: "rounded border border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-1.5 font-body text-body-md text-light-on-surface", children: [_jsx("option", { value: "pkg-desc", children: "Sort: Package (High to Low)" }), _jsx("option", { value: "pkg-asc", children: "Sort: Package (Low to High)" }), _jsx("option", { value: "year-desc", children: "Sort: Year (Newest)" }), _jsx("option", { value: "company-asc", children: "Sort: Company (A\u2013Z)" })] }), canManagePlacement && (_jsxs("button", { type: "button", onClick: openAddModal, className: "inline-flex items-center gap-gutter-xs px-gutter-md py-1.5 rounded bg-light-primary text-light-on-primary font-body text-label-lg hover:opacity-95 cursor-pointer", children: [_jsx("span", { className: "material-symbols-outlined text-[18px]", children: "add" }), _jsx("span", { children: "Add Record" })] }))] })] }), _jsx("section", { className: "bg-light-surface-container-lowest border border-light-outline-variant rounded overflow-x-auto", children: _jsxs("table", { className: "w-full text-left border-collapse", children: [_jsx("thead", { children: _jsxs("tr", { className: "border-b border-light-outline-variant bg-light-surface-container-low", children: [_jsx("th", { className: "p-gutter-md font-body text-label-lg text-light-on-surface", children: "Student" }), _jsx("th", { className: "p-gutter-md font-body text-label-lg text-light-on-surface", children: "Company" }), _jsx("th", { className: "p-gutter-md font-body text-label-lg text-light-on-surface", children: "Year" }), _jsx("th", { className: "p-gutter-md font-body text-label-lg text-light-on-surface", children: "Package" }), _jsx("th", { className: "p-gutter-md font-body text-label-lg text-light-on-surface", children: "Contact Details" }), canManagePlacement && (_jsx("th", { className: "p-gutter-md font-body text-label-lg text-light-on-surface text-right", children: "Actions" }))] }) }), _jsx("tbody", { className: "divide-y divide-light-outline-variant/60", children: sortedRecords.map((r) => (_jsxs("tr", { className: "hover:bg-light-surface-container-low transition-colors", children: [_jsx("td", { className: "p-gutter-md", children: _jsxs("div", { className: "flex items-center gap-gutter-sm", children: [_jsx(SafeImage, { src: r.img, alt: r.name, className: "w-10 h-10 rounded-full object-cover shrink-0" }), _jsxs("div", { children: [_jsx("p", { className: "font-body text-label-lg text-light-on-surface", children: r.name }), _jsxs("p", { className: "font-body text-label-sm text-light-on-surface-variant", children: ["B.Tech ", r.branch] })] })] }) }), _jsx("td", { className: "p-gutter-md font-body text-body-md text-light-on-surface", children: r.company }), _jsx("td", { className: "p-gutter-md font-mono text-mono-md text-light-on-surface-variant tabular-nums", children: r.year }), _jsxs("td", { className: "p-gutter-md font-mono text-mono-md text-light-primary tabular-nums", children: [r.pkg, " LPA"] }), _jsxs("td", { className: "p-gutter-md", children: [_jsx("p", { className: "font-mono text-label-sm text-light-on-surface", children: r.email }), _jsx("p", { className: "font-mono text-label-sm text-light-on-surface-variant", children: r.phone })] }), canManagePlacement && (_jsx("td", { className: "p-gutter-md text-right whitespace-nowrap", children: _jsxs("div", { className: "inline-flex items-center gap-gutter-xs", children: [_jsx("button", { type: "button", onClick: () => openEditModal(r), className: "px-gutter-sm py-1 rounded border border-light-outline-variant text-light-primary font-body text-label-sm hover:bg-light-surface-container cursor-pointer", children: "Edit Contact" }), _jsx("button", { type: "button", onClick: () => deletePlacedRecord(r.id), className: "px-gutter-sm py-1 rounded bg-light-error-container text-light-on-error-container font-body text-label-sm hover:opacity-90 cursor-pointer", children: "Remove" })] }) }))] }, r.id))) })] }) }), modalOpen && (_jsx("div", { className: "fixed inset-0 z-50 bg-light-on-surface/50 flex items-center justify-center p-gutter-lg", onClick: (e) => {
                    if (e.target === e.currentTarget)
                        setModalOpen(false);
                }, children: _jsxs("div", { className: "bg-light-surface-container-lowest border border-light-outline-variant rounded-lg max-w-lg w-full overflow-hidden flex flex-col", children: [_jsxs("div", { className: "p-gutter-lg border-b border-light-outline-variant flex items-center justify-between", children: [_jsx("h2", { className: "font-headline text-headline-md text-light-on-surface", children: editingRecord ? 'Edit Alumni & Placement Record' : 'Add Placed Student Record' }), _jsx("button", { type: "button", onClick: () => setModalOpen(false), className: "w-9 h-9 rounded flex items-center justify-center hover:bg-light-surface-container cursor-pointer", children: _jsx("span", { className: "material-symbols-outlined text-[20px]", children: "close" }) })] }), _jsxs("form", { onSubmit: handleSaveRecord, className: "p-gutter-lg flex flex-col gap-gutter-md", children: [_jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-gutter-md", children: [_jsxs("label", { className: "flex flex-col gap-1", children: [_jsx("span", { className: "font-body text-label-lg text-light-on-surface", children: "Student Name" }), _jsx("input", { required: true, value: name, onChange: (e) => setName(e.target.value), className: "rounded border border-light-outline-variant px-gutter-sm py-1.5 font-body text-body-md" })] }), _jsxs("label", { className: "flex flex-col gap-1", children: [_jsx("span", { className: "font-body text-label-lg text-light-on-surface", children: "Branch" }), _jsx("input", { required: true, value: branch, onChange: (e) => setBranch(e.target.value), className: "rounded border border-light-outline-variant px-gutter-sm py-1.5 font-body text-body-md" })] }), _jsxs("label", { className: "flex flex-col gap-1", children: [_jsx("span", { className: "font-body text-label-lg text-light-on-surface", children: "Company" }), _jsx("input", { required: true, value: company, onChange: (e) => setCompany(e.target.value), className: "rounded border border-light-outline-variant px-gutter-sm py-1.5 font-body text-body-md" })] }), _jsxs("label", { className: "flex flex-col gap-1", children: [_jsx("span", { className: "font-body text-label-lg text-light-on-surface", children: "Year" }), _jsx("input", { type: "number", required: true, value: year, onChange: (e) => setYear(e.target.value), className: "rounded border border-light-outline-variant px-gutter-sm py-1.5 font-mono text-mono-md" })] }), _jsxs("label", { className: "flex flex-col gap-1", children: [_jsx("span", { className: "font-body text-label-lg text-light-on-surface", children: "Package (LPA)" }), _jsx("input", { type: "number", step: "0.1", required: true, value: pkg, onChange: (e) => setPkg(e.target.value), className: "rounded border border-light-outline-variant px-gutter-sm py-1.5 font-mono text-mono-md" })] }), _jsxs("label", { className: "flex flex-col gap-1", children: [_jsx("span", { className: "font-body text-label-lg text-light-on-surface", children: "Alumni Email" }), _jsx("input", { type: "email", required: true, value: email, onChange: (e) => setEmail(e.target.value), className: "rounded border border-light-outline-variant px-gutter-sm py-1.5 font-mono text-label-sm" })] })] }), _jsxs("label", { className: "flex flex-col gap-1", children: [_jsx("span", { className: "font-body text-label-lg text-light-on-surface", children: "Alumni Phone" }), _jsx("input", { required: true, value: phone, onChange: (e) => setPhone(e.target.value), placeholder: "+91 98...", className: "rounded border border-light-outline-variant px-gutter-sm py-1.5 font-mono text-mono-md" })] }), _jsxs("div", { className: "flex justify-end gap-gutter-sm pt-gutter-xs", children: [_jsx("button", { type: "button", onClick: () => setModalOpen(false), className: "px-gutter-md py-gutter-xs rounded border border-light-outline-variant text-light-on-surface font-body text-label-lg cursor-pointer", children: "Cancel" }), _jsx("button", { type: "submit", className: "px-gutter-md py-gutter-xs rounded bg-light-primary text-light-on-primary font-body text-label-lg cursor-pointer", children: editingRecord ? 'Save Contact & Record' : 'Add Record' })] })] })] }) }))] }));
}
