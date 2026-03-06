export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-64px)] p-8 text-center">
      <h2 className="text-4xl font-bold mb-4">Your AI-Powered PR Reviewer</h2>
      <p className="text-gray-600 max-w-md mb-8">
        PRism analyzes your pull requests for bugs, security flaws, and performance issues using Google Gemini.
      </p>
      <div className="p-6 bg-blue-50 border border-blue-200 rounded-lg">
        <p className="text-blue-700 font-medium">
          Ready to start? Sign in at the top right to connect your GitHub.
        </p>
      </div>
    </div>
  );
}