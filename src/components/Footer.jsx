import React from "react";
export default function Footer() {
  return (
    <footer className="mt-12 border-t border-gray-200 dark:border-gray-700 py-6">
      <div className="max-w-4xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-gray-600 dark:text-gray-400">
        <div>
          Built with ❤️ using React & Tailwind by{" "}
          <span className="font-medium">Aritra</span>
        </div>
        <div className="flex gap-4">
          <a
            href="https://github.com/yourusername/devfinder"
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-blue-600"
          >
            Source
          </a>
          <span>•</span>
          <div>© {new Date().getFullYear()}</div>
        </div>
      </div>
    </footer>
  );
}
