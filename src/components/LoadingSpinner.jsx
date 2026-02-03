export default function LoadingSpinner() {
  return (
    <div className="flex items-center justify-center p-12">
      <div className="animate-spin rounded-full h-12 w-12 border-2 border-primary-200 border-t-primary-600" />
    </div>
  )
}
