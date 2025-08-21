// app/(shop)/layout.jsx

export default function ShopLayout({ children }) {
  // This layout component can be used to wrap all pages in the (shop) group
  // with a shared UI, like a secondary navigation or a promotional banner.

  // For now, it will just render the page content directly.
  return <div>{children}</div>;
}
