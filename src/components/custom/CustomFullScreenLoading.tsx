
export const CustomFullScreenLoading = () => {
    return (
        <div className="flex flex-col items-center justify-center fixed inset-0 bg-white bg-opacity-90 z-50">
            <div className="animate-spin rounded-full h-12 w-12 border-4 border-gray-300 border-t-blue-600 mb-4"></div>
            <h2 className="text-center text-gray-700 text-xl font-semibold">Espere un momento...</h2>
        </div>
    )
}
