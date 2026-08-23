export default function ErrorMessage({
  message = "Something went wrong. Please try again.",
}) {
  return (
    <div className="flex flex-col items-center justify-center gap-2 py-20 text-center">
      <p className="font-body text-red-600">{message}</p>
    </div>
  );
}
