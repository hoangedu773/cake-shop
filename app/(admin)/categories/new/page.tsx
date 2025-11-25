import CategoryForm from "../category-form";

export default function NewCategoryPage() {
    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-bold font-heading text-gray-900 dark:text-white">Thêm Danh Mục Mới</h1>
            <div className="bg-white dark:bg-card-dark p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-800">
                <CategoryForm />
            </div>
        </div>
    );
}
