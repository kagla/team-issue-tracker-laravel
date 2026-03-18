import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link } from '@inertiajs/react';

const STATUS_COLORS = {
    open: { bg: 'bg-blue-500', light: 'bg-blue-100 text-blue-800' },
    in_progress: { bg: 'bg-yellow-500', light: 'bg-yellow-100 text-yellow-800' },
    resolved: { bg: 'bg-green-500', light: 'bg-green-100 text-green-800' },
    closed: { bg: 'bg-gray-400', light: 'bg-gray-100 text-gray-800' },
};

const STATUS_LABELS = {
    open: 'Open',
    in_progress: 'In Progress',
    resolved: 'Resolved',
    closed: 'Closed',
};

const PRIORITY_COLORS = {
    low: 'bg-gray-400',
    medium: 'bg-blue-500',
    high: 'bg-orange-500',
    critical: 'bg-red-500',
};

const PRIORITY_LABELS = {
    low: 'Low',
    medium: 'Medium',
    high: 'High',
    critical: 'Critical',
};

const CATEGORY_COLORS = {
    bug: 'bg-red-500',
    feature: 'bg-indigo-500',
    enhancement: 'bg-teal-500',
};

const CATEGORY_LABELS = {
    bug: 'Bug',
    feature: 'Feature',
    enhancement: 'Enhancement',
};

function StatCard({ title, value, subtitle, color }) {
    return (
        <div className="overflow-hidden rounded-lg bg-white shadow-sm">
            <div className="p-5">
                <div className="flex items-center">
                    <div className={`flex-shrink-0 rounded-md ${color} p-3`}>
                        <span className="text-lg font-bold text-white">
                            {value}
                        </span>
                    </div>
                    <div className="ml-4">
                        <p className="text-sm font-medium text-gray-500">
                            {title}
                        </p>
                        {subtitle && (
                            <p className="text-xs text-gray-400">{subtitle}</p>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}

function BarChart({ title, data, labels, colors, total }) {
    const keys = Object.keys(labels);
    return (
        <div className="rounded-lg bg-white p-6 shadow-sm">
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-gray-500">
                {title}
            </h3>
            <div className="space-y-3">
                {keys.map((key) => {
                    const count = data[key] || 0;
                    const pct = total > 0 ? (count / total) * 100 : 0;
                    return (
                        <div key={key}>
                            <div className="mb-1 flex items-center justify-between text-sm">
                                <span className="font-medium text-gray-700">
                                    {labels[key]}
                                </span>
                                <span className="text-gray-500">
                                    {count}{' '}
                                    <span className="text-xs text-gray-400">
                                        ({Math.round(pct)}%)
                                    </span>
                                </span>
                            </div>
                            <div className="h-2.5 w-full rounded-full bg-gray-100">
                                <div
                                    className={`h-2.5 rounded-full ${colors[key]} transition-all duration-500`}
                                    style={{ width: `${pct}%` }}
                                />
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}

export default function Dashboard({ stats, recentIssues }) {
    const { total, byStatus, byPriority, byCategory } = stats;

    return (
        <AuthenticatedLayout
            header={
                <div className="flex items-center justify-between">
                    <h2 className="text-xl font-semibold leading-tight text-gray-800">
                        Dashboard
                    </h2>
                    <Link
                        href={route('issues.create')}
                        className="inline-flex items-center rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-indigo-700"
                    >
                        + New Issue
                    </Link>
                </div>
            }
        >
            <Head title="Dashboard" />

            <div className="py-8">
                <div className="mx-auto max-w-7xl sm:px-6 lg:px-8">
                    {/* Stat Cards */}
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                        <StatCard
                            title="Total Issues"
                            value={total}
                            color="bg-indigo-600"
                        />
                        <StatCard
                            title="Open"
                            value={byStatus.open || 0}
                            color="bg-blue-500"
                        />
                        <StatCard
                            title="In Progress"
                            value={byStatus.in_progress || 0}
                            color="bg-yellow-500"
                        />
                        <StatCard
                            title="Resolved"
                            value={byStatus.resolved || 0}
                            color="bg-green-500"
                        />
                    </div>

                    {/* Charts */}
                    <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
                        <BarChart
                            title="By Status"
                            data={byStatus}
                            labels={STATUS_LABELS}
                            colors={{
                                open: 'bg-blue-500',
                                in_progress: 'bg-yellow-500',
                                resolved: 'bg-green-500',
                                closed: 'bg-gray-400',
                            }}
                            total={total}
                        />
                        <BarChart
                            title="By Priority"
                            data={byPriority}
                            labels={PRIORITY_LABELS}
                            colors={PRIORITY_COLORS}
                            total={total}
                        />
                        <BarChart
                            title="By Category"
                            data={byCategory}
                            labels={CATEGORY_LABELS}
                            colors={CATEGORY_COLORS}
                            total={total}
                        />
                    </div>

                    {/* Recent Issues */}
                    <div className="mt-6 overflow-hidden rounded-lg bg-white shadow-sm">
                        <div className="flex items-center justify-between border-b border-gray-200 px-6 py-4">
                            <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-500">
                                Recent Issues
                            </h3>
                            <Link
                                href={route('issues.index')}
                                className="text-sm font-medium text-indigo-600 hover:text-indigo-500"
                            >
                                View all
                            </Link>
                        </div>
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">
                                        Title
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">
                                        Status
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">
                                        Priority
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">
                                        Assignee
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">
                                        Created
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-200 bg-white">
                                {recentIssues.length === 0 ? (
                                    <tr>
                                        <td
                                            colSpan="5"
                                            className="px-6 py-8 text-center text-sm text-gray-500"
                                        >
                                            No issues yet.{' '}
                                            <Link
                                                href={route('issues.create')}
                                                className="text-indigo-600 hover:text-indigo-500"
                                            >
                                                Create your first issue
                                            </Link>
                                        </td>
                                    </tr>
                                ) : (
                                    recentIssues.map((issue) => (
                                        <tr
                                            key={issue.id}
                                            onClick={() =>
                                                (window.location.href = route(
                                                    'issues.show',
                                                    issue.id,
                                                ))
                                            }
                                            className="cursor-pointer hover:bg-gray-50"
                                        >
                                            <td className="whitespace-nowrap px-6 py-4 text-sm font-medium text-gray-900">
                                                {issue.title}
                                            </td>
                                            <td className="whitespace-nowrap px-6 py-4 text-sm">
                                                <span
                                                    className={`inline-flex rounded-full px-2 text-xs font-semibold leading-5 ${STATUS_COLORS[issue.status]?.light}`}
                                                >
                                                    {STATUS_LABELS[
                                                        issue.status
                                                    ]}
                                                </span>
                                            </td>
                                            <td className="whitespace-nowrap px-6 py-4 text-sm">
                                                <span
                                                    className={`inline-h inline-flex rounded-full px-2 text-xs font-semibold leading-5 ${
                                                        issue.priority ===
                                                        'critical'
                                                            ? 'bg-red-100 text-red-800'
                                                            : issue.priority ===
                                                                'high'
                                                              ? 'bg-orange-100 text-orange-800'
                                                              : issue.priority ===
                                                                  'medium'
                                                                ? 'bg-blue-100 text-blue-800'
                                                                : 'bg-gray-100 text-gray-800'
                                                    }`}
                                                >
                                                    {PRIORITY_LABELS[
                                                        issue.priority
                                                    ]}
                                                </span>
                                            </td>
                                            <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-500">
                                                {issue.assigned_to?.name ??
                                                    '-'}
                                            </td>
                                            <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-500">
                                                {new Date(
                                                    issue.created_at,
                                                ).toLocaleDateString()}
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
