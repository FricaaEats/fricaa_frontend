export default function LoadingSpinner({ message = 'Loading...' }) {
  return (
    <div className="flex flex-col items-center justify-center py-20 gap-3">
      <div className="w-10 h-10 border-4 border-forest/20 border-t-forest rounded-full animate-spin" />
      <p className="text-midnight/60 font-body text-sm">{message}</p>
    </div>
  )
}