import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, router, useForm, usePage } from '@inertiajs/react';

const STATUS_COLORS = {
    open: 'bg-blue-100 text-blue-800',
    in_progress: 'bg-yellow-100 text-yellow-800',
    resolved: 'bg-green-100 text-green-800',
    closed: 'bg-gray-100 text-gray-800',
};

const PRIORITY_COLORS = {
    low: 'bg-gray-100 text-gray-800',
    medium: 'bg-blue-100 text-blue-800',
    high: 'bg-orange-100 text-orange-800',
    critical: 'bg-red-100 text-red-800',
};

const STATUS_LABELS = {
    open: 'Open',
    in_progress: 'In Progress',
    resolved: 'Resolved',
    closed: 'Closed',
};

const PRIORITY_LABELS = {
    low: 'Low',
    medium: 'Medium',
    high: 'High',
    critical: 'Critical',
};

const CATEGORY_LABELS = {
    bug: 'Bug',
    feature: 'Feature',
    enhancement: 'Enhancement',
};

export default function Show({ issue }) {
    const auth = usePage().props.auth;
    const commentForm = useForm({ content: '' });

    function handleStatusChange(e) {
        router.put(
            route('issues.update', issue.id),
            {
                title: issue.title,
                description: issue.description || '',
                status: e.target.value,
                priority: issue.priority,
                category: issue.category,
                assigned_to: issue.assigned_to?.id || '',
            },
            { preserveScroll: true },
        );
    }

    function handleDelete() {
        if (confirm('Are you sure you want to delete this issue?')) {
            router.delete(route('issues.destroy', issue.id));
        }
    }

    function handleCommentSubmit(e) {
        e.preventDefault();
        commentForm.post(route('comments.store', issue.id), {
            preserveScroll: true,
            onSuccess: () => commentForm.reset('content'),
        });
    }

    function handleCommentDelete(commentId) {
        if (confirm('Delete this comment?')) {
            router.delete(route('comments.destroy', commentId), {
                preserveScroll: true,
            });
        }
    }

    return (
        <AuthenticatedLayout
            header={
                <div className="flex items-center justify-between">
                    <h2 className="text-xl font-semibold leading-tight text-gray-800">
                        Issue #{issue.id}
                    </h2>
                    <div className="flex gap-2">
                        <Link
                            href={route('issues.index')}
                            className="rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 shadow-sm hover:bg-gray-50"
                        >
                            Back to List
                        </Link>
                        <Link
                            href={route('issues.edit', issue.id)}
                            className="inline-flex items-center rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-indigo-700"
                        >
                            Edit
                        </Link>
                        <button
                            onClick={handleDelete}
                            className="inline-flex items-center rounded-md bg-red-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-red-700"
                        >
                            Delete
                        </button>
                    </div>
                </div>
            }
        >
            <Head title={`Issue #${issue.id} - ${issue.title}`} />

            <div className="py-8">
                <div className="mx-auto max-w-4xl sm:px-6 lg:px-8">
                    {/* Issue Detail */}
                    <div className="overflow-hidden bg-white shadow-sm sm:rounded-lg">
                        <div className="p-6">
                            <h3 className="text-2xl font-bold text-gray-900">
                                {issue.title}
                            </h3>

                            {/* Badges & Status Change */}
                            <div className="mt-4 flex flex-wrap items-center gap-3">
                                <div className="flex items-center gap-2">
                                    <span className="text-sm font-medium text-gray-500">
                                        Status:
                                    </span>
                                    <select
                                        value={issue.status}
                                        onChange={handleStatusChange}
                                        className={`rounded-full border-0 py-1 pl-3 pr-8 text-xs font-semibold ${STATUS_COLORS[issue.status]} cursor-pointer focus:ring-2 focus:ring-indigo-500`}
                                    >
                                        {Object.entries(STATUS_LABELS).map(
                                            ([k, v]) => (
                                                <option key={k} value={k}>
                                                    {v}
                                                </option>
                                            ),
                                        )}
                                    </select>
                                </div>
                                <span
                                    className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold ${PRIORITY_COLORS[issue.priority]}`}
                                >
                                    {PRIORITY_LABELS[issue.priority]}
                                </span>
                                <span className="inline-flex rounded-full bg-purple-100 px-2.5 py-0.5 text-xs font-semibold text-purple-800">
                                    {CATEGORY_LABELS[issue.category]}
                                </span>
                            </div>

                            {/* Meta Info */}
                            <div className="mt-6 grid grid-cols-2 gap-4 border-t border-gray-200 pt-4 sm:grid-cols-4">
                                <div>
                                    <dt className="text-sm font-medium text-gray-500">
                                        Created by
                                    </dt>
                                    <dd className="mt-1 text-sm text-gray-900">
                                        {issue.created_by?.name ?? '-'}
                                    </dd>
                                </div>
                                <div>
                                    <dt className="text-sm font-medium text-gray-500">
                                        Assignee
                                    </dt>
                                    <dd className="mt-1 text-sm text-gray-900">
                                        {issue.assigned_to?.name ??
                                            'Unassigned'}
                                    </dd>
                                </div>
                                <div>
                                    <dt className="text-sm font-medium text-gray-500">
                                        Created
                                    </dt>
                                    <dd className="mt-1 text-sm text-gray-900">
                                        {new Date(
                                            issue.created_at,
                                        ).toLocaleString()}
                                    </dd>
                                </div>
                                <div>
                                    <dt className="text-sm font-medium text-gray-500">
                                        Updated
                                    </dt>
                                    <dd className="mt-1 text-sm text-gray-900">
                                        {new Date(
                                            issue.updated_at,
                                        ).toLocaleString()}
                                    </dd>
                                </div>
                            </div>

                            {/* Description */}
                            {issue.description && (
                                <div className="mt-6 border-t border-gray-200 pt-4">
                                    <h4 className="text-sm font-medium text-gray-500">
                                        Description
                                    </h4>
                                    <p className="mt-2 whitespace-pre-wrap text-sm text-gray-900">
                                        {issue.description}
                                    </p>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Comments Section */}
                    <div className="mt-6 overflow-hidden bg-white shadow-sm sm:rounded-lg">
                        <div className="p-6">
                            <h4 className="text-lg font-semibold text-gray-900">
                                Comments ({issue.comments?.length ?? 0})
                            </h4>

                            {/* Comment Form */}
                            <form
                                onSubmit={handleCommentSubmit}
                                className="mt-4"
                            >
                                <textarea
                                    value={commentForm.data.content}
                                    onChange={(e) =>
                                        commentForm.setData(
                                            'content',
                                            e.target.value,
                                        )
                                    }
                                    placeholder="Write a comment..."
                                    rows={3}
                                    className="block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                                />
                                {commentForm.errors.content && (
                                    <p className="mt-1 text-sm text-red-600">
                                        {commentForm.errors.content}
                                    </p>
                                )}
                                <div className="mt-2 flex justify-end">
                                    <button
                                        type="submit"
                                        disabled={commentForm.processing}
                                        className="inline-flex items-center rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 disabled:opacity-50"
                                    >
                                        Add Comment
                                    </button>
                                </div>
                            </form>

                            {/* Comment List */}
                            {issue.comments && issue.comments.length > 0 ? (
                                <div className="mt-6 space-y-4">
                                    {issue.comments.map((comment) => (
                                        <div
                                            key={comment.id}
                                            className="rounded-lg border border-gray-200 p-4"
                                        >
                                            <div className="flex items-center justify-between">
                                                <div className="flex items-center gap-2">
                                                    <span className="text-sm font-medium text-gray-900">
                                                        {comment.user?.name}
                                                    </span>
                                                    <span className="text-xs text-gray-500">
                                                        {new Date(
                                                            comment.created_at,
                                                        ).toLocaleString()}
                                                    </span>
                                                </div>
                                                {auth.user.id ===
                                                    comment.user_id && (
                                                    <button
                                                        onClick={() =>
                                                            handleCommentDelete(
                                                                comment.id,
                                                            )
                                                        }
                                                        className="text-sm text-red-600 hover:text-red-800"
                                                    >
                                                        Delete
                                                    </button>
                                                )}
                                            </div>
                                            <p className="mt-2 whitespace-pre-wrap text-sm text-gray-700">
                                                {comment.content}
                                            </p>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <p className="mt-6 text-sm text-gray-500">
                                    No comments yet.
                                </p>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
