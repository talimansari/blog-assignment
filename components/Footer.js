export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400 p-4 mt-8">
      <div className="max-w-6xl mx-auto text-center text-sm">
        © {new Date().getFullYear()} Blog Assignment. All rights reserved.
      </div>
    </footer>
  );
}
