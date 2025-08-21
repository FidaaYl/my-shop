// app/(auth)/layout.jsx
export default function AuthLayout({ children }) {
  return (
    <div className="flex min-h-screen flex-col justify-center bg-gray-50 dark:bg-gray-900 py-12 sm:px-6 lg:px-8">
      {children}
    </div>
  );
}
