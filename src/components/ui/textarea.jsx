export function Textarea(props) {
  return (
    <textarea
      {...props}
      className="border rounded p-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
    />
  );
}
